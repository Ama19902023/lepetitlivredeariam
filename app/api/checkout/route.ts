import { getShopifyProducts } from "@/lib/shopify";
import { savings, protectShipping } from "@/lib/duos";
import { supplement, validName, personalizedBooks } from "@/lib/prenom";
import { NextResponse } from "next/server";

const shop = process.env.SHOPIFY_STORE_DOMAIN;
const clientId = process.env.SHOPIFY_CLIENT_ID;
const clientSecret = process.env.SHOPIFY_CLIENT_SECRET;

async function getAdminAccessToken() {
  if (!shop || !clientId || !clientSecret) {
    throw new Error("Variables Shopify manquantes");
  }

  const response = await fetch(
    `https://${shop}/admin/oauth/access_token`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: clientId,
        client_secret: clientSecret,
      }),
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `Erreur token Shopify ${response.status}: ${JSON.stringify(
        data
      )}`
    );
  }

  if (!data.access_token) {
    throw new Error(
      "Shopify n'a pas renvoyé de token d'accès"
    );
  }

  return data.access_token as string;
}

type CheckoutItem = {
  firstName?: string;
  dedication?: string;
  variantId: number | string;
  quantity: number;
};

function toGraphqlVariantId(
  variantId: number | string
) {
  const value = String(variantId);

  if (
    value.startsWith(
      "gid://shopify/ProductVariant/"
    )
  ) {
    return value;
  }

  return `gid://shopify/ProductVariant/${value}`;
}

export async function POST(request: Request) {
  if (process.env.VERCEL_ENV === "preview") {
    return NextResponse.json({ ok: false, error: "Paiement désactivé en prévisualisation" }, { status: 403 });
  }
  try {
    if (!shop) {
      throw new Error(
        "SHOPIFY_STORE_DOMAIN manquant"
      );
    }

    const body = await request.json();

    let items: CheckoutItem[] = [];

    /*
      Support du nouveau panier multi-produits
    */
    if (
      Array.isArray(body.items) &&
      body.items.length > 0
    ) {
      items = body.items;
    }

    /*
      Compatibilité avec l'ancien bouton
      variantId + quantity
    */
    else if (body.variantId) {
      items = [
        {
          variantId: body.variantId,
          quantity: body.quantity ?? 1,
        },
      ];
    }

    if (items.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Panier vide",
        },
        {
          status: 400,
        }
      );
    }

    const lineItems = [];
    for (const item of items) {
      const quantity = Number(item.quantity);
      const variantId = toGraphqlVariantId(item.variantId);
      const raw = item.firstName;
      const name = typeof raw === "string" ? raw.normalize("NFC").trim() : "";
      if (!Number.isSafeInteger(quantity) || quantity < 1 ||
          (raw !== undefined && (!validName(name) || variantId.endsWith("/55395545743702")))) {
        return NextResponse.json({ok:false,error:"Quantité ou prénom incorrect"},{status:400});
      }
      const book = personalizedBooks.find(entry => variantId === toGraphqlVariantId(entry.id));
      const note = item.dedication;
      if (note !== undefined && (!book || !name || typeof note !== "string" ||
          note.length > 80 || /[\u0000-\u001f\u007f]/u.test(note))) {
        return NextResponse.json({ok:false,error:"Dédicace incorrecte"},{status:400});
      }
      const dedication = note?.normalize("NFC").trim();
      const customAttributes = [{key:"Prénom",value:name}];
      if (book && name) customAttributes.push({key:"Personnalisation",value:"Couverture, lettre d’Ariam et diplôme"});
      if (dedication) customAttributes.push({key:"Dédicace",value:dedication});
      lineItems.push({variantId, quantity, ...(name ? {customAttributes} : {})});
      if (name) lineItems.push({
        title:book ? "Personnalisation " + book.title : "Personnalisation prénom", quantity, requiresShipping:false,
        originalUnitPriceWithCurrency:{amount:supplement.toFixed(2),currencyCode:"EUR"}
      });
    }
    const accessToken =
      await getAdminAccessToken();

    const query = `
      mutation DraftOrderCreate(
        $input: DraftOrderInput!
      ) {
        draftOrderCreate(input: $input) {
          draftOrder {
            id
            name
            invoiceUrl

            lineItems(first: 50) {
              nodes {
                title
                quantity
                variant {
                  id
                }
              }
            }

            subtotalPriceSet {
              shopMoney {
                amount
                currencyCode
              }
            }

            totalPriceSet {
              shopMoney {
                amount
                currencyCode
              }
            }
          }

          userErrors {
            field
            message
          }
        }
      }
    `;

    let discount = savings(items);
    if (discount > 0) {
      const products = await getShopifyProducts();
      let gross = 0;
      for (const item of items) {
        const product = products.find(p=>p.status==="active" && p.variantId && toGraphqlVariantId(p.variantId)===toGraphqlVariantId(item.variantId));
        const price = Number(product?.price);
        if (!Number.isFinite(price) || price<=0) return NextResponse.json({ok:false,error:"Tarif indisponible"},{status:409});
        gross += (price+(item.firstName?supplement:0))*Number(item.quantity);
      }
      discount = protectShipping(gross,discount);
    }
    const variables = {
      input: {
        lineItems,
        ...(discount>0 ? {appliedDiscount:{title:"Offres duo",value:discount,valueType:"FIXED_AMOUNT"}} : {}),
      },
    };

    const response = await fetch(
      `https://${shop}/admin/api/2026-07/graphql.json`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
          "X-Shopify-Access-Token":
            accessToken,
        },
        body: JSON.stringify({
          query,
          variables,
        }),
        cache: "no-store",
      }
    );

    const data = await response.json();



    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            `Erreur HTTP Shopify ${response.status}`,
          raw: data,
        },
        {
          status: response.status,
        }
      );
    }

    if (data.errors) {
      return NextResponse.json(
        {
          ok: false,
          graphqlErrors:
            data.errors,
        },
        {
          status: 400,
        }
      );
    }

    const result =
      data.data?.draftOrderCreate;

    if (!result) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Shopify n'a pas retourné draftOrderCreate",
        },
        {
          status: 400,
        }
      );
    }

    if (
      result.userErrors &&
      result.userErrors.length > 0
    ) {
      return NextResponse.json(
        {
          ok: false,
          userErrors:
            result.userErrors,
        },
        {
          status: 400,
        }
      );
    }

    const draftOrder =
      result.draftOrder;

    if (!draftOrder) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "La commande Shopify n'a pas été créée",
        },
        {
          status: 400,
        }
      );
    }

    if (!draftOrder.invoiceUrl) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Aucune URL de paiement Shopify générée",
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json({
      ok: true,

      checkoutUrl:
        draftOrder.invoiceUrl,

      draftOrderId:
        draftOrder.id,

      draftOrderName:
        draftOrder.name,

      lineItems:
        draftOrder.lineItems
          ?.nodes ?? [],

      subtotal:
        draftOrder
          .subtotalPriceSet
          ?.shopMoney ?? null,

      total:
        draftOrder
          .totalPriceSet
          ?.shopMoney ?? null,
    });
  } catch (error) {


    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Erreur inconnue",
      },
      {
        status: 500,
      }
    );
  }
}
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { checkBotId } from "botid/server";

const MAX_BODY_BYTES = 32_768;
const LINK_PATTERN = /(?:\b(?:https?|ftp)\s*:|\bwww\.|\b(?:je-partage|dropshare)\s*\.\s*online\b)/i;
const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9-]{2,63}$/i;
const SINGLE_LINE_CONTROL = /[\u0000-\u001f\u007f]/;

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

function success() {
  return NextResponse.json({
    success: true,
    message: "Votre message a bien été envoyé.",
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanField(value: unknown, maxLength: number, multiline = false): string | null {
  if (typeof value !== "string" || value.length > maxLength) return null;
  if (multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)
                : SINGLE_LINE_CONTROL.test(value)) return null;
  return value.trim();
}

export async function POST(request: Request) {
  // Cap the actual body size, even if Content-Length is missing or inaccurate.
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return fail("Format de message invalide.", 415);
  }
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return fail("Votre message est trop long.", 413);
  }

  let body: Record<string, unknown>;
  try {
    if (!request.body) return fail("Format de message invalide.");
    const reader = request.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let raw = "";
    let size = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BODY_BYTES) {
          await reader.cancel();
          return fail("Votre message est trop long.", 413);
        }
        raw += decoder.decode(value, { stream: true });
      }
      raw += decoder.decode();
    } finally {
      reader.releaseLock();
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return fail("Format de message invalide.");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("Format de message invalide.");
  }

  // This field is hidden from legitimate visitors. Never send mail if filled.
  if (body.website !== undefined && body.website !== null && body.website !== "") {
    return success();
  }

  const name = cleanField(body.name, 120);
  const email = cleanField(body.email, 254);
  const subject = cleanField(body.subject, 180);
  const orderNumber = cleanField(body.orderNumber ?? "", 100);
  const message = cleanField(body.message, 4000, true);

  if (!name || !email || !subject || !message || orderNumber === null) {
    return fail("Veuillez remplir tous les champs obligatoires et respecter les longueurs indiquées.");
  }
  if (!EMAIL_PATTERN.test(email)) {
    return fail("Veuillez indiquer une adresse e-mail valide.");
  }
  if ([name, subject, orderNumber, message].some((value) => LINK_PATTERN.test(value.normalize("NFKC")))) {
    return fail("Pour votre sécurité, veuillez retirer les liens externes de votre message. Si nécessaire, écrivez-nous directement par e-mail.");
  }

  // Basic BotID is scoped to the contact form and runs before sending mail.
  try {
    const verification = await checkBotId({ advancedOptions: { checkLevel: "basic" } });
    if (verification.isBot) {
      console.info("contact_botid", "blocked");
      return fail("La vérification de sécurité a échoué. Rechargez la page pour réessayer ou contactez-nous directement par e-mail.", 403);
    }
    console.info("contact_botid", "human");
  } catch {
    console.warn("contact_botid", "unavailable");
    return fail("La vérification de sécurité est temporairement indisponible. Réessayez dans quelques instants ou contactez-nous directement par e-mail.", 503);
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.CONTACT_EMAIL,
        pass: process.env.CONTACT_EMAIL_PASSWORD,
      },
    });

    const displayedOrder = orderNumber || "Non renseigné";
    await transporter.sendMail({
      from: '"Les Cahiers de Ariam" <' + process.env.CONTACT_EMAIL + '>',
      to: process.env.CONTACT_EMAIL,
      replyTo: { address: email, name: "" },
      subject: "[Site] " + subject,
      text: [
        "Nouveau message depuis le site Les Cahiers de Ariam",
        "",
        "Nom : " + name,
        "Email : " + email,
        "Numéro de commande : " + displayedOrder,
        "",
        "Objet : " + subject,
        "",
        "Message :",
        message,
      ].join("\n"),
      html: [
        "<h2>Nouveau message depuis le site</h2>",
        "<p><strong>Nom :</strong> " + escapeHtml(name) + "</p>",
        "<p><strong>Email :</strong> " + escapeHtml(email) + "</p>",
        "<p><strong>Numéro de commande :</strong> " + escapeHtml(displayedOrder) + "</p>",
        "<p><strong>Objet :</strong> " + escapeHtml(subject) + "</p>",
        "<hr />",
        "<p><strong>Message :</strong></p>",
        "<p>" + escapeHtml(message).replace(/\r\n|\r|\n/g, "<br />") + "</p>",
      ].join(""),
    });

    return success();
  } catch (error) {
    console.error("Erreur formulaire contact :", error instanceof Error ? error.name : "UnknownError");
    return fail("Une erreur est survenue lors de l’envoi du message.", 500);
  }
}

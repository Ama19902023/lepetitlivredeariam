"use client";

import { useState, useEffect } from "react";
import Script from "next/script";

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState("loading");
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    try { setChoice(localStorage.getItem("ariam-measurement") || ""); }
    catch { setChoice("no"); }
  }, []);
  function choose(answer: "yes" | "no") {
    try { localStorage.setItem("ariam-measurement", answer); }
    catch { setChoice("no"); setEditing(false); return; }
    if (choice === "yes" && answer === "no") {
      Object.assign(window, { "ga-disable-G-PFB9DEQXLG": true });
      window.location.reload();
      return;
    }
    setChoice(answer);
    setEditing(false);
  }
  if (choice === "loading") return null;
  return <>
    {choice === "yes" && <>
      <Script id="ariam-ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        window.gtag = function(){ window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', 'G-PFB9DEQXLG', {allow_google_signals:false,allow_ad_personalization_signals:false});
        window.dispatchEvent(new Event("ariam:measurement-ready"));
      `}</Script>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-PFB9DEQXLG" strategy="afterInteractive" />
    </>}
    {(!choice || editing) ? <aside className="ariamConsent" aria-label="Mesure d’audience">
      <p>Avec ton accord, Google Analytics utilise des cookies pour mesurer les visites, les ajouts au panier et les départs vers le paiement. Tu peux modifier ce choix en bas de page.</p>
      <button onClick={() => choose("no")}>Refuser</button>
      <button onClick={() => choose("yes")}>Accepter</button>
    </aside> : <button className="ariamPreferences" onClick={() => setEditing(true)}>Gérer mes cookies</button>}
  </>;
}

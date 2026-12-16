"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { startMeasurement, revoke } from "./analytics";

export default function AnalyticsConsent() {
  const path = usePathname();
  const [saved, setSaved] = useState<{stats:boolean; ads:boolean} | null>(null);
  const [editing, setEditing] = useState(false);
  const [stats, setStats] = useState(false);
  const [ads, setAds] = useState(false);
  useEffect(() => {
    try {
      const old = localStorage.getItem("ariam-measurement");
      const meta = localStorage.getItem("ariam-meta");
      setStats(old === "yes");
      setAds(meta === "yes");
      setSaved({stats: old === "yes", ads: meta === "yes"});
      setEditing(!old || (!meta && old === "yes"));
    } catch { setSaved({stats:false, ads:false}); }
  }, []);
  useEffect(() => {
    if (saved && path) startMeasurement(saved.stats, saved.ads, path);
  }, [saved, path]);
  function save(a:boolean, b:boolean) {
    try {
      localStorage.setItem("ariam-measurement", a ? "yes" : "no");
      localStorage.setItem("ariam-meta", b ? "yes" : "no");
    } catch { a = b = false; }
    setStats(a);
    setAds(b);
    setSaved({stats:a, ads:b});
    setEditing(false);
    if ((saved?.stats && !a) || (saved?.ads && !b)) {
      try { revoke(!a, !b); } finally { window.location.reload(); }
    } else startMeasurement(a, b, path || location.pathname);
  }
  if (!saved) return null;
  if (!editing) return <button className="ariamPreferences" onClick={() => setEditing(true)}>Gérer mes cookies</button>;
  return <aside className="ariamConsent" aria-label="Choix des cookies" style={{maxHeight:"85vh",overflowY:"auto"}}>
    <strong>Vos choix de cookies</strong>
    <p>La boutique fonctionne sans ces cookies. Vous pouvez modifier vos choix à tout moment via « Gérer mes cookies ».</p>
    <label style={{display:"block",marginBottom:8}}><input type="checkbox" checked={stats} onChange={e=>setStats(e.target.checked)} /> Google Analytics — mesurer les visites, consultations de produits et du panier, ajouts, retraits et départs vers le paiement.</label>
    <label style={{display:"block"}}><input type="checkbox" checked={ads} onChange={e=>setAds(e.target.checked)} /> Meta Pixel — partager avec Meta les pages vues, ajouts au panier et départs vers le paiement pour mesurer et personnaliser les publicités Facebook et Instagram.</label>
    <button onClick={()=>save(false,false)}>Tout refuser</button>
    <button onClick={()=>save(true,true)}>Tout accepter</button>
    <button onClick={()=>save(stats,ads)}>Enregistrer mes choix</button>
  </aside>;
}

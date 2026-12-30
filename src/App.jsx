import { useState, useEffect, useRef } from "react";
import { MapPin, Clock, Phone, ArrowRight, Menu, X, Mail } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://xscdqxfvrmjlxeilrxnb.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhzY2RxeGZ2cm1qbHhlaWxyeG5iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgwMDQ5NDksImV4cCI6MjEwMzU4MDk0OX0.YHwFtZAJEK7MjOxYJTPrItQmV9IQfWQNS443V-uQ1F4"
);

function Instagram({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

// ── TOKENS CHARTE OFFICIELLE V2 ───────────────────────────────────────────────
const G      = "#181e14";  // Vert de Rangoon
const G2     = "#2e3d22";  // Vert Tropical
const B      = "#811332";  // Lie de Vin
const B2     = "#9b163a";  // Bordeaux
const CR     = "#f0ead8";  // Crème
const CR2    = "#e2d9c0";  // Crème chaude
const MU     = "#6b6a5e";  // Muted
const BORDER = "#d4cfc0";  // Bordure

// ── THÈME DYNAMIQUE — seul endroit où midi/soir divergent ─────────────────────
const buildTheme = (isNight) => ({
  // Page & Navbar
  bg:           isNight ? G      : CR2,
  bgNav:        isNight ? `rgba(24,30,20,0.97)` : `rgba(245,240,228,0.97)`,
  bgNavBase:    isNight ? G      : CR2,
  borderNav:    isNight ? `rgba(240,234,216,0.1)` : BORDER,
  // Textes
  text:         isNight ? CR     : G,
  textMuted:    isNight ? `rgba(240,234,216,0.6)` : MU,
  textMutedHov: isNight ? CR     : G,
  // Prix & accents
  price:        isNight ? "#c8a882" : B,
  accent:       isNight ? "#c8a882" : B,
  // Boutons primaires
  btnBg:        isNight ? B      : G,
  btnText:      CR,
  // Bordures & séparateurs
  border:       isNight ? `rgba(240,234,216,0.12)` : BORDER,
  divider:      isNight ? `rgba(240,234,216,0.12)` : `rgba(24,30,20,0.1)`,
  // Badges
  noteBg:       isNight ? `rgba(200,168,130,0.12)` : `rgba(24,30,20,0.07)`,
  noteBd:       isNight ? `rgba(200,168,130,0.25)` : `rgba(24,30,20,0.18)`,
  noteText:     isNight ? "#c8a882" : G,
  // Callout
  calloutBg:    isNight ? `rgba(240,234,216,0.05)` : `rgba(24,30,20,0.04)`,
  calloutBd:    isNight ? `rgba(240,234,216,0.1)` : `rgba(24,30,20,0.12)`,
  // Toggle
  toggleAct:    isNight ? "#0d1109" : G,
  // Logo
  logoFilter:   isNight ? "brightness(0) invert(1)" : "none",
});

// ── IMAGES ────────────────────────────────────────────────────────────────────
const IMG = {
  hero:         "/photos/huitres.webp",
  food:         "https://primary.jwwb.nl/pexels/28/28446155.jpeg?enable-io=true&crop=1.0538%3A1%2Coffset-y0&width=1920",
  drinks:       "https://primary.jwwb.nl/pexels/89/8942305.jpeg?enable-io=true&width=1920",
  manon:        "https://primary.jwwb.nl/public/l/n/c/temp-fqqsrlzrteuhifpkxoiw/c615bc5a-99e9-48f6-b85f-2104e21b25d5-high.jpg?enable-io=true&crop=0.9487%3A1%2Coffset-y0&width=1920",
  matt:         "https://primary.jwwb.nl/public/l/n/c/temp-fqqsrlzrteuhifpkxoiw/c54f5e3d-bc47-4718-8d7e-4d722d85d9e3-high.jpg?enable-io=true&crop=0.9569%3A1%2Coffset-y26&width=1920",
  moke:         "https://primary.jwwb.nl/public/l/n/c/temp-fqqsrlzrteuhifpkxoiw/24497393-3dc7-4bd4-9905-11fd339daede-high.jpg?enable-io=true&crop=0.9552%3A1%2Coffset-y17&width=1920",
  devanture:    "https://primary.jwwb.nl/public/l/n/c/temp-fqqsrlzrteuhifpkxoiw/10devanture-mamamok.svg",
  logoOfficial: "/logo-mamamok.png",
};

const CAROUSEL_SLIDES = [
  { img: "/photos/elixir-oeuf.webp",      label: "Élixir versé sur un œuf coulant en croûte" },
  { img: "/photos/tartare-terrasse.webp", label: "Tartare et son élixir en terrasse" },
  { img: "/photos/courge.webp",           label: "Petite courge farcie et champignons" },
  { img: "/photos/viande-carottes.webp",  label: "Viande, purée et carottes rôties" },
  { img: "/photos/assiette-fleurie.webp", label: "Assiette fleurie du chef" },
  { img: "/photos/oeuf.webp",             label: "Œuf coulant en croûte dans son élixir" },
  { img: "/photos/dome-dore.webp",        label: "Assiette du chef et son élixir" },
  { img: "/photos/dessert-chocolat.webp", label: "Dessert au chocolat et sa tuile" },
  { img: "/photos/chocolat-orange.webp",  label: "Zeste d'orange râpé sur un dessert au chocolat" },
];

const MENU_IMG_URL_DEFAULT = { midi: null, soir: null };

const HOURS = [
  { service: "Déjeuner", days: "Mar – Sam", time: "12h00 – 14h00" },
  { service: "Dîner",    days: "Mar – Sam", time: "19h30 – 22h30" },
  { service: "Fermé",    days: "Dim – Lun", time: "—" },
];
const TEAM = [
  { name: "Manon", role: "", img: IMG.manon, quote: "L'ambiance, c'est ma signature." },
  { name: "Matt",  role: "", img: IMG.matt,  quote: "Chaque assiette est une décision." },
  { name: "Moké",  role: "", img: IMG.moke,  quote: "L'élixir, c'est le geste qui révèle." },
];
const FAQ = [
  { q: "Le restaurant est-il accessible PMR ?",   a: "Oui, salle de plain-pied. Contactez-nous pour tout besoin spécifique." },
  { q: "Comment réserver ?",                      a: "Via le bouton Réserver (Zenchef) ou par téléphone. Pour les groupes de plus de 8 personnes, contactez-nous directement par téléphone." },
  { q: "Y a-t-il des options végétariennes ?",    a: "Oui, chaque entrée et chaque plat dispose d'une option végétarienne, identifiée sur la carte." },
  { q: "Quels modes de paiement acceptez-vous ?", a: "CB, Visa, Mastercard, American Express, espèces et carte ticket restaurant (carte uniquement, pas le ticket papier)." },
];


// ── SOUS-COMPOSANTS ───────────────────────────────────────────────────────────

function DroppingElixir({ size = 80, color = CR }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 60 78" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
      <style>{`
        @keyframes dropFall { 0%{transform:translateY(-8px);opacity:0} 15%{opacity:1} 80%{transform:translateY(0);opacity:1} 100%{transform:translateY(0);opacity:0} }
        @keyframes dropletFall { 0%{transform:translateY(-4px) scaleY(1.2);opacity:0} 10%{opacity:1} 60%{transform:translateY(12px) scaleY(0.9);opacity:1} 100%{transform:translateY(24px) scaleY(0.7);opacity:0} }
        @keyframes ripple { 0%{r:2;opacity:0.6} 100%{r:10;opacity:0} }
        .drop-body{animation:dropFall 2.8s ease-in-out infinite}
        .drop-let{animation:dropletFall 2.8s ease-in-out infinite;animation-delay:0.6s}
        .ripple{animation:ripple 2.8s ease-out infinite;animation-delay:1.4s}
      `}</style>
      <g className="drop-body" style={{ transformOrigin: "30px 36px" }}>
        <path d="M30 6 C30 6 14 22 14 36 C14 45.4 21.2 53 30 53 C38.8 53 46 45.4 46 36 C46 22 30 6 30 6Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.5" />
        <path d="M30 6 C30 6 14 22 14 36 C14 45.4 21.2 53 30 53" stroke={color} strokeWidth="1" strokeOpacity="0.4" fill="none" />
      </g>
      <ellipse className="drop-let" cx="30" cy="60" rx="2.5" ry="3.5" fill={color} fillOpacity="0.7" style={{ transformOrigin: "30px 60px" }} />
      <ellipse className="ripple" cx="30" cy="73" rx="2" ry="1.2" stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.5" />
    </svg>
  );
}

// Bande de photos qui défile en continu, en boucle. On peut aussi la faire glisser au doigt ou à la souris.
function PhotoCarousel() {
  const boxRef   = useRef(null);
  const trackRef = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "900px 0px" });
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const box = boxRef.current, track = trackRef.current;
    const SECONDS_PER_PHOTO = 8;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pos = 0, push = 0, last = 0, raf = 0, dragX = null, dragT = 0;

    const frame = (now) => {
      const dt = Math.min(now - last, 50); last = now;
      const loop = track.children[CAROUSEL_SLIDES.length].offsetLeft - track.children[0].offsetLeft;
      if (dragX === null) {
        // « Réduire les animations » activé sur l'appareil : on garde le défilement, deux fois plus lent
        const cruise = (still.matches ? 0.5 : 1) * loop / CAROUSEL_SLIDES.length / (SECONDS_PER_PHOTO * 1000);
        pos += (cruise + push) * dt;
        push *= Math.exp(-dt / 350);
      }
      pos = ((pos % loop) + loop) % loop;
      track.style.transform = `translate3d(${-pos}px,0,0)`;
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver((entries) => {
      cancelAnimationFrame(raf);
      if (entries[entries.length - 1].isIntersecting) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(box);

    const down = (e) => { dragX = e.clientX; dragT = e.timeStamp; push = 0; box.setPointerCapture(e.pointerId); };
    const move = (e) => {
      if (dragX === null) return;
      const dx = dragX - e.clientX, dt = Math.max(e.timeStamp - dragT, 1);
      pos += dx; push = Math.max(-2, Math.min(2, dx / dt)); dragX = e.clientX; dragT = e.timeStamp;
    };
    const up = (e) => { if (dragX !== null && e.timeStamp - dragT > 80) push = 0; dragX = null; };
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={boxRef} className="photo-box">
      <div ref={trackRef} className="photo-track">
        {[...CAROUSEL_SLIDES, ...CAROUSEL_SLIDES].map((s, i) => {
          const copy = i >= CAROUSEL_SLIDES.length;
          return (
            <div key={i} className="photo-slide" aria-hidden={copy || undefined}>
              {near && <img src={s.img} alt={copy ? "" : s.label} draggable={false} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${BORDER}` }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: "16px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, textAlign: "left" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: G, lineHeight: 1.3 }}>{item.q}</span>
        <span style={{ flexShrink: 0, width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${open ? B : BORDER}`, borderRadius: "50%", color: open ? B : MU, fontSize: 15, transition: "color 0.2s, border-color 0.2s" }}>
          {open ? "−" : "+"}
        </span>
      </button>
      {open && <p style={{ margin: "0 0 16px", color: MU, fontSize: 14, lineHeight: 1.75, paddingRight: 32 }}>{item.a}</p>}
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [mob, setMob]           = useState(false);
  const [scrolled, setSc]       = useState(false);
  const [fab, setFab]           = useState(false);
  const [service, setService]   = useState("midi");
  const [menuImgUrl, setImgUrl] = useState(MENU_IMG_URL_DEFAULT);

  const isNight = service === "soir";
  const T = buildTheme(isNight);

  const heroRef    = useRef(null);
  const ctaRef     = useRef(null);
  const menuRef    = useRef(null);
  const conceptRef = useRef(null);
  const infosRef   = useRef(null);
  const NAV_H = 66;

  useEffect(() => {
    const small = window.matchMedia("(max-width:800px),(max-aspect-ratio:5/4)");
    const fn = () => {
      setSc(window.scrollY > 40);
      // Sur téléphone, le bouton flottant attend que les boutons de l'accueil ne soient plus dessous
      const cta = ctaRef.current;
      setFab(!small.matches || !cta || cta.getBoundingClientRect().bottom < window.innerHeight - 70);
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("resize", fn);
    return () => { window.removeEventListener("scroll", fn); window.removeEventListener("resize", fn); };
  }, []);

  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = `
      @font-face { font-family:'Kumbh Sans'; src:url('/fonts/kumbh-sans-Regular.ttf') format('truetype'); font-weight:400; font-display:swap; }
      @font-face { font-family:'Kumbh Sans'; src:url('/fonts/kumbh-sans-Bold.ttf') format('truetype'); font-weight:700; font-display:swap; }
    `;
    document.head.appendChild(s);
  }, []);

  // Charge les URLs depuis les manifests Supabase — no-cache garanti
  useEffect(() => {
    const SUPA_URL = "https://xscdqxfvrmjlxeilrxnb.supabase.co";
    const loadUrls = async () => {
      const imgs = { midi: null, soir: null };
      for (const svc of ["midi", "soir"]) {
        try {
          const manifestUrl = `${SUPA_URL}/storage/v1/object/public/cartes/manifest-${svc}.json?t=${Date.now()}`;
          const res = await fetch(manifestUrl, { cache: "no-store" });
          if (res.ok) {
            const data = await res.json();
            if (data[svc]) imgs[svc] = data[svc];
          }
        } catch {}
      }
      setImgUrl(imgs);
    };
    loadUrls();
  }, []);

  const go = (ref) => { setMob(false); setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80); };

  // Zenchef — chargé uniquement au clic, jamais au montage
  const openZenchef = () => {
    if (document.getElementById("zenchef-sdk")) {
      if (window.ZenchefSDK) window.ZenchefSDK.open();
      else setTimeout(() => { if (window.ZenchefSDK) window.ZenchefSDK.open(); }, 600);
      return;
    }
    if (!document.getElementById("zc-config")) {
      const div = document.createElement("div");
      div.id = "zc-config";
      div.className = "zc-widget-config";
      div.setAttribute("data-restaurant", "387411");
      div.setAttribute("data-open", "0");
      document.body.appendChild(div);
    }
    const script = document.createElement("script");
    script.id = "zenchef-sdk";
    script.src = "https://sdk.zenchef.com/v1/sdk.min.js";
    script.onload = () => setTimeout(() => { if (window.ZenchefSDK) window.ZenchefSDK.open(); }, 500);
    document.head.appendChild(script);
  };

  const NAV = [
    { label: "La Carte",    ref: menuRef },
    { label: "Le Concept",  ref: conceptRef },
    { label: "Accès",       ref: infosRef },
  ];

  const btn = (extra = {}) => ({
    background: T.btnBg, color: T.btnText, border: "none", borderRadius: 2,
    padding: "11px 24px", fontWeight: 700, fontSize: 11, cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 8,
    letterSpacing: "0.1em", textTransform: "uppercase",
    fontFamily: "inherit", transition: "background 0.3s", ...extra,
  });

  return (
    <div style={{ fontFamily: "'Kumbh Sans', sans-serif", background: T.bg, color: T.text, minHeight: "100vh", transition: "background 0.45s ease, color 0.45s ease" }}>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, #root { width: 100%; overflow-x: hidden; }
        body { width: 100%; margin: 0; padding: 0; overflow-x: hidden; }
        img { display: block; }
        .hero-split { --h:calc(100svh - ${NAV_H}px); display:flex; height:var(--h); min-height:560px; }
        /* texte aligné sur le logo du menu */
        .hero-copy { padding:32px 40px 32px max(20px,calc((100% - 1160px) / 2 + 20px)); }
        .hero-photo { flex:1; min-width:0; overflow:hidden; background:#151a1a; }
        .hero-photo img { width:min(100%,calc(var(--h) * .93)); height:100%; margin-left:auto; object-fit:cover; object-position:center 20%; -webkit-mask-image:linear-gradient(to right,transparent,#000 12%); mask-image:linear-gradient(to right,transparent,#000 12%); }
        /* Téléphone et tablette : texte en haut, photo en bandeau dessous */
        @media(max-width:800px),(max-aspect-ratio:5/4){
          .hero-split { flex-direction:column; height:auto; min-height:0; }
          /* ordre : titre, phrase et boutons, photo, puis Instagram */
          .hero-copy, .hero-copy > div { display:contents !important; }
          .hero-copy > div > * { order:1; margin:0 20px 24px !important; }
          .hero-copy > div > :first-child { margin-top:36px !important; }
          .hero-copy > div > div { margin-bottom:30px !important; }
          .hero-copy > div > :last-child { order:3; padding:0 !important; margin-bottom:20px !important; }
          .hero-photo { order:2; flex:none; height:56vw; min-height:210px; margin-bottom:20px; }
          .hero-photo img { width:100%; object-position:center 70%; -webkit-mask-image:none; mask-image:none; }
        }
        .elixir { background:${G2}; padding:44px 20px; color:${CR}; }
        .elixir-in { max-width:900px; margin:0 auto; display:flex; flex-direction:column; align-items:center; text-align:center; gap:22px; }
        .elixir-head { display:flex; flex-direction:column; align-items:center; gap:18px; }
        .elixir-kicker { font-size:9px; letter-spacing:.28em; text-transform:uppercase; font-weight:700; opacity:.6; }
        .elixir h2 { font-family:Georgia,serif; font-size:clamp(28px,4vw,42px); font-weight:700; margin:6px 0 0; line-height:1.1; letter-spacing:-.01em; }
        .elixir-text { font-size:15px; line-height:1.7; opacity:.78; }
        .elixir-kw { display:flex; justify-content:center; align-items:center; gap:14px 36px; }
        .elixir-kw span { font-family:Georgia,serif; font-size:clamp(15px,2.2vw,24px); font-weight:700; }
        .elixir-kw i { width:4px; height:4px; border-radius:50%; background:${B2}; }
        .elixir-btn { background:transparent; color:inherit; border:1.5px solid rgba(240,234,216,.4); border-radius:2px; padding:12px 28px; font:700 11px 'Kumbh Sans',sans-serif; letter-spacing:.1em; text-transform:uppercase; cursor:pointer; transition:opacity .2s; }
        .elixir-btn:hover { opacity:.7; }
        @media(max-width:800px){
          /* téléphone : bloc court, texte sur toute la largeur (La Carte est déjà juste au-dessus) */
          .elixir { padding:20px 14px 24px; }
          .elixir-in { gap:12px; }
          .elixir-head { flex-direction:row; gap:12px; text-align:left; }
          .elixir-head svg { width:36px; height:47px; }
          .elixir h2 { margin-top:3px; }
          .elixir-text { font-size:13.5px; line-height:1.5; text-wrap:balance; }
          .elixir-btn { display:none; }
          .elixir-kw { gap:12px; }
        }
        .photo-box { overflow:hidden; background:#151a1a; cursor:grab; touch-action:pan-y; user-select:none; -webkit-user-select:none; }
        .photo-box:active { cursor:grabbing; }
        .photo-track { display:flex; will-change:transform; }
        .photo-slide { flex:0 0 25%; min-width:0; margin-right:-1px; aspect-ratio:4/5; overflow:hidden; }
        .photo-slide img { width:100%; height:100%; object-fit:cover; transition:transform 1.2s cubic-bezier(.2,.7,.2,1); }
        @media(hover:hover){ .photo-slide:hover img { transform:scale(1.05); } }
        input:focus, select:focus { outline: none; border-color: ${G} !important; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none} }
        @keyframes fabIn  { from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none} }
        .mm-fadein { animation: fadeUp .5s ease both; }
        .mm-fab-in { animation: fabIn .26s ease both; }
        @media(max-width:800px){
          #desk-nav{display:none !important} #mob-btn{display:flex !important}
          .photo-slide{flex-basis:46% !important}
          .menu-cols{grid-template-columns:1fr !important}
          .team-grid{grid-template-columns:1fr !important;gap:32px !important}
          .team-intro{grid-template-columns:1fr !important;gap:28px !important}
          .blockquote{border-left:none !important;padding-left:0 !important;padding-top:24px;border-top:1px solid rgba(240,234,216,0.2)}
          .info-cols{grid-template-columns:1fr !important;gap:32px !important}
          .portrait{height:260px !important}
          .sp{padding:56px 20px !important}
          .pdf-embed{display:none !important}
        }
        @media(min-width:801px){ #mob-btn{display:none !important} #desk-nav{display:flex !important} }
        /* Masque le bouton natif Zenchef — on utilise notre propre FAB */
        .zc-widget-button { display: none !important; }
      `}</style>



      {/* ── NAVBAR ── */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, background: scrolled ? T.bgNav : T.bgNavBase, backdropFilter: scrolled ? "blur(10px)" : "none", borderBottom: `1px solid ${T.borderNav}`, transition: "background 0.45s ease, border-color 0.45s ease" }}>
        <nav style={{ maxWidth: 1160, margin: "0 auto", padding: "0 20px", height: NAV_H, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => go(heroRef)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <img src={IMG.logoOfficial} alt="Logo Mama Mok" style={{ height: 34, objectFit: "contain", filter: T.logoFilter, transition: "filter 0.45s ease" }} />
          </button>
          <div id="desk-nav" style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {NAV.map(({ label, ref }) => (
              <button key={label} onClick={() => go(ref)}
                style={{ background: "none", border: "none", cursor: "pointer", color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "4px 0", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = T.textMutedHov}
                onMouseLeave={e => e.target.style.color = T.textMuted}>
                {label}
              </button>
            ))}
            <button onClick={openZenchef} style={btn()}>Réserver</button>
          </div>
          <button id="mob-btn" onClick={() => setMob(!mob)} style={{ background: "none", border: "none", cursor: "pointer", color: T.text, padding: 4, display: "none" }}>
            {mob ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        {mob && (
          <div style={{ background: T.bg, borderTop: `1px solid ${T.border}`, padding: "14px 20px 24px", display: "flex", flexDirection: "column", gap: 4, transition: "background 0.45s ease" }}>
            {NAV.map(({ label, ref }) => (
              <button key={label} onClick={() => go(ref)} style={{ background: "none", border: "none", cursor: "pointer", color: T.text, fontSize: 16, fontWeight: 700, textTransform: "uppercase", textAlign: "left", padding: "10px 0", borderBottom: `1px solid ${T.border}`, letterSpacing: "0.07em" }}>{label}</button>
            ))}
            <button onClick={openZenchef} style={{ ...btn(), marginTop: 14, justifyContent: "center" }}>Réserver une table</button>
          </div>
        )}
      </header>

      <main>

      {/* ── HERO ── */}
      <section ref={heroRef} style={{ paddingTop: NAV_H }}>
        <div className="hero-split">
          <div className="hero-copy" style={{ flex: "0 0 50%", display: "flex", flexDirection: "column", justifyContent: "center", background: T.bg, transition: "background 0.45s ease" }}>
            <div className="mm-fadein" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <span style={{ color: isNight ? "#c8a882" : B, fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 700, transition: "color 0.45s ease" }}>Restaurant Bistronomique · Rennes</span>
              <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(38px, 5vw, 62px)", fontWeight: 700, color: T.text, lineHeight: 1.07, margin: 0, letterSpacing: "-0.02em", transition: "color 0.45s ease" }}>
                Le goût,<br />
                <em style={{ color: isNight ? "#c8a882" : B, fontStyle: "italic", fontWeight: 400, transition: "color 0.45s ease" }}>dans sa</em><br />
                globalité.
              </h1>
              <p style={{ color: T.textMuted, fontSize: 15, lineHeight: 1.75, maxWidth: 390, margin: 0, transition: "color 0.45s ease" }}>
                Une cuisine bistronomique où chaque assiette est associée à un élixir. Précision, fluidité, singularité, un geste signature qui révèle le plat.
              </p>
              <div ref={ctaRef} style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <button onClick={() => go(menuRef)} style={btn()}>La Carte <ArrowRight size={13} /></button>
                <button onClick={openZenchef} style={{ background: "transparent", color: T.text, border: `1.5px solid ${T.text}`, borderRadius: 2, padding: "10px 22px", fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", cursor: "pointer", fontFamily: "inherit", transition: "color 0.45s ease, border-color 0.45s ease" }}>
                  Réserver
                </button>
              </div>
              <div style={{ display: "flex", gap: 20, paddingTop: 4 }}>
                <a href="https://www.instagram.com/mamamok.restaurant" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, color: T.textMuted, fontSize: 11, textDecoration: "none", fontWeight: 600, letterSpacing: "0.07em", transition: "color 0.45s" }}>
                  <Instagram size={14} color={T.text} /> @mamamok.restaurant
                </a>
              </div>
            </div>
          </div>
          <div className="hero-photo">
            <img src={IMG.hero} alt="Huîtres et leur élixir, restaurant Mama Mok à Rennes" fetchPriority="high" />
          </div>
        </div>
      </section>

      {/* ── SECTION ÉLIXIR ── */}
      <section className="elixir">
        <div className="elixir-in">
          <div className="elixir-head">
            <DroppingElixir size={64} color="currentColor" />
            <div>
              <span className="elixir-kicker">Le Geste Signature</span>
              <h2>L'Élixir.</h2>
            </div>
          </div>
          <p className="elixir-text">
            Un plat. Un élixir. Une même réflexion. L'élixir reprend un élément du plat et le transforme en liquide pour créer un nouveau dialogue avec celui-ci. Saveurs, textures et sensations se répondent pour composer une expérience pensée dans son ensemble, entre précision, cohérence et surprise.
          </p>
          <div className="elixir-kw">
            <span>Prolongement</span><i /><span>Expérience</span><i /><span>Découverte</span>
          </div>
          <button onClick={() => go(menuRef)} className="elixir-btn">Découvrir la carte</button>
        </div>
      </section>

      {/* ── CAROUSEL ── */}
      <section style={{ background: G }}><PhotoCarousel /></section>

      {/* ── MENU ── */}
      <section ref={menuRef} style={{ background: T.bg, transition: "background 0.45s ease" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "80px 28px 0", textAlign: "center" }}>
          <p style={{ color: B, fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 700, margin: "0 0 10px" }}>Cuisine & Saison</p>
          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: T.text, margin: 0, transition: "color 0.45s ease" }}>Notre Carte</h2>
          </div>
          <div style={{ height: 1, background: T.divider, marginBottom: 32, transition: "background 0.45s ease" }} />
          {/* Toggle */}
          <div style={{ display: "flex", gap: 0, margin: "0 auto 44px", border: `1.5px solid ${T.border}`, borderRadius: 2, overflow: "hidden", width: "fit-content", transition: "border-color 0.45s ease" }}>
            {["midi", "soir"].map(s => (
              <button key={s} onClick={() => setService(s)}
                style={{ padding: "10px 32px", fontWeight: 700, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", border: "none", background: service === s ? (s === "soir" ? "#0d1109" : G) : "transparent", color: service === s ? CR : T.textMuted, fontFamily: "inherit", transition: "all 0.3s" }}>
                {s === "midi" ? "La Formule du Midi" : "Le soir"}
              </button>
            ))}
          </div>
        </div>

        {menuImgUrl[service] ? (
          <div style={{ background: T.bg, padding: "0 28px 48px", transition: "background 0.45s ease" }}>
            <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
              {menuImgUrl[service].includes(".pdf") ? (
                <embed
                  src={`${menuImgUrl[service]}#toolbar=0&navpanes=0&scrollbar=0`}
                  type="application/pdf"
                  style={{ width: "100%", height: "80vh", borderRadius: 4, display: "block", border: "none" }}
                />
              ) : (
                <img
                  src={menuImgUrl[service]}
                  alt={`Carte ${service} Mama Mok`}
                  style={{ width: "100%", height: "auto", display: "block", borderRadius: 4 }}
                />
              )}
              <a href={menuImgUrl[service]} target="_blank" rel="noopener noreferrer"
                style={{ color: T.textMuted, fontSize: 11, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderBottom: `1px solid ${T.border}`, paddingBottom: 2, transition: "color 0.45s" }}>
                Ouvrir en plein écran <ArrowRight size={11} />
              </a>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 28px 80px", textAlign: "center" }}>
            <p style={{ color: T.textMuted, fontSize: 14, lineHeight: 1.7 }}>
              La carte sera disponible très prochainement.<br />
              Contactez-nous au <a href="tel:+33223203564" style={{ color: T.text, fontWeight: 700 }}>02 23 20 35 64</a> pour toute question.
            </p>
          </div>
        )}

        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 28px 80px", textAlign: "center" }}>
          <button onClick={openZenchef} style={btn()}>Réserver une table</button>
        </div>
      </section>

      {/* ── ÉQUIPE — fond vert fixe, toujours lisible ── */}
      <section ref={conceptRef} style={{ background: G }}>
        <div className="sp" style={{ padding: "80px 28px", maxWidth: 1160, margin: "0 auto" }}>
          <div className="team-intro" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center", marginBottom: 72 }}>
            <div>
              <p style={{ color: "rgba(240,234,216,0.45)", fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 700, margin: "0 0 14px" }}>L'Esprit MAMAMOK</p>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, color: CR, lineHeight: 1.12, margin: "0 0 20px" }}>
                Créatif, structuré,<br /><em style={{ fontWeight: 400, fontStyle: "italic" }}>jamais rigide.</em>
              </h2>
              <p style={{ color: "rgba(240,234,216,0.68)", fontSize: 15, lineHeight: 1.82, margin: 0 }}>
                Une fusion entre trois associés, avec une direction commune. Une cuisine libre, des accords assumés, une expérience pensée dans son ensemble, portée par une volonté de créativité.
              </p>
            </div>
            <div className="blockquote" style={{ borderLeft: "1px solid rgba(240,234,216,0.15)", paddingLeft: 36 }}>
              <blockquote style={{ margin: 0 }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "clamp(16px, 2.5vw, 22px)", fontStyle: "italic", color: CR, lineHeight: 1.55, margin: "0 0 14px" }}>
                  "L'élixir n'est pas un plus. C'est un activateur sensoriel. Un rituel. Un élément de surprise maîtrisée."
                </p>
                <cite style={{ color: "rgba(240,234,216,0.4)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", fontStyle: "normal" }}>— Direction Artistique, Mamamok</cite>
              </blockquote>
            </div>
          </div>
          <p style={{ color: "rgba(240,234,216,0.4)", fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 700, margin: "0 0 24px" }}>Les Fondateurs</p>
          <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
            {TEAM.map(p => (
              <div key={p.name}>
                <div className="portrait" style={{ height: 360, borderRadius: 2, overflow: "hidden", marginBottom: 18 }}>
                  <img src={p.img} alt={`${p.name} — ${p.role} du restaurant Mama Mok à Rennes`} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
                </div>
                <h3 style={{ fontFamily: "Georgia, serif", fontSize: 19, fontWeight: 700, color: CR, margin: "0 0 3px" }}>{p.name}</h3>
                <p style={{ color: "rgba(240,234,216,0.4)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, margin: "0 0 10px" }}>{p.role}</p>
                <p style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "rgba(240,234,216,0.6)", fontSize: 14, margin: 0 }}>"{p.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEVANTURE ── */}
      <section style={{ width: "100%", minHeight: 520, position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", backgroundImage: `url(${IMG.devanture})`, backgroundSize: "cover", backgroundPosition: "center 10%", borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(24,30,20,0.62)" }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "0 24px 52px", maxWidth: 600, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <span style={{ color: "rgba(240,234,216,0.55)", fontSize: 9, fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase" }}>Le Lieu · Rennes Centre</span>
          <p style={{ fontFamily: "Georgia, serif", fontSize: "clamp(24px, 4vw, 44px)", fontWeight: 700, color: CR, lineHeight: 1.12, margin: 0 }}>
            Poussez la porte du<br />36 Rue Saint-Georges.
          </p>
          <p style={{ color: "rgba(240,234,216,0.65)", fontSize: 15, lineHeight: 1.72, margin: 0 }}>Au cœur du quartier historique de Rennes.</p>
        </div>
      </section>

      {/* ── INFOS — fond crème fixe, toujours lisible ── */}
      <section ref={infosRef} className="sp" style={{ padding: "80px 28px 48px", background: CR2 }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <p style={{ color: B, fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 700, margin: "0 0 10px" }}>Rennes Centre-Ville</p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: G, margin: "0 0 40px" }}>Infos & Accès</h2>
          <div style={{ height: 1, background: BORDER, marginBottom: 48 }} />
          <div className="info-cols" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 40, marginBottom: 56 }}>
            <div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 700, color: G, margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}><MapPin size={17} color={B} /> Adresse</h3>
              <p style={{ color: MU, fontSize: 14, lineHeight: 1.78, margin: "0 0 16px" }}>36 Rue Saint-Georges<br />35000 Rennes<br />Quartier Centre-Ville</p>
              <a href="https://maps.app.goo.gl/8GRtWUaZVgaEjuWAA" target="_blank" rel="noopener noreferrer" style={{ color: G, fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", textDecoration: "none", borderBottom: `1px solid ${G}`, paddingBottom: 2, display: "inline-flex", alignItems: "center", gap: 4 }}>
                Google Maps <ArrowRight size={11} />
              </a>
            </div>
            <div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 700, color: G, margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}><Clock size={17} color={B} /> Horaires</h3>
              {HOURS.map(h => (
                <div key={h.service} style={{ padding: "8px 0", borderBottom: `1px solid ${BORDER}` }}>
                  <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.06em", color: G }}>{h.service} - {h.days}</div>
                  <div style={{ color: MU, fontSize: 13, marginTop: 2 }}>{h.time}</div>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 700, color: G, margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}><Phone size={17} color={B} /> Contact</h3>
              <p style={{ color: MU, fontSize: 14, lineHeight: 1.78, margin: "0 0 20px" }}>
                <a href="tel:+33223203564" style={{ color: MU, textDecoration: "none" }}>02 23 20 35 64</a>
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                <a href="https://www.instagram.com/mamamok.restaurant" target="_blank" rel="noopener noreferrer" style={{ background: G, color: CR, border: "none", borderRadius: 2, padding: "9px 16px", fontWeight: 700, fontSize: 10, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, letterSpacing: "0.09em", textTransform: "uppercase" }}>
                  <Instagram size={12} color={CR} /> Instagram
                </a>
                <a href="tel:+33223203564" style={{ background: "transparent", color: G, border: `1.5px solid ${G}`, borderRadius: 2, padding: "9px 16px", fontWeight: 700, fontSize: 10, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, letterSpacing: "0.09em", textTransform: "uppercase" }}>
                  <Phone size={12} /> Appeler
                </a>
              </div>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: 48, marginBottom: 48 }}>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(18px, 3vw, 26px)", fontWeight: 700, color: G, margin: "0 0 6px" }}>Questions fréquentes</h2>
            <p style={{ color: MU, fontSize: 13, margin: "0 0 24px" }}>Tout ce qu'il faut savoir avant de venir.</p>
            <div style={{ maxWidth: 660 }}>{FAQ.map(item => <FaqItem key={item.q} item={item} />)}</div>
          </div>
          <div style={{ borderRadius: 2, overflow: "hidden", border: `1px solid ${BORDER}`, height: 350 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2663.9193143973207!2d-1.6781965235783605!3d48.11179217124069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x480edf46702b9e63%3A0x36a2add86651def4!2sMamamok!5e0!3m2!1sfr!2sfr!4v1788726641212!5m2!1sfr!2sfr"
              width="100%" height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Localisation Mama Mok Rennes"
            />
          </div>
        </div>
      </section>

      </main>

      {/* ── FOOTER — fond vert fixe ── */}
      <footer style={{ background: G, color: CR, padding: "40px 28px 28px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <img src={IMG.logoOfficial} alt="Logo Mama Mok" style={{ height: 40, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
            <span style={{ color: "rgba(240,234,216,0.4)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase" }}>Restaurant Bistronomique · Rennes</span>
          </div>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <a href="https://www.instagram.com/mamamok.restaurant" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(240,234,216,0.4)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.08em" }}>
              <Instagram size={15} /> Instagram
            </a>
            <a href="tel:+33223203564" style={{ color: "rgba(240,234,216,0.4)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.08em" }}>
              <Phone size={15} /> 02 23 20 35 64
            </a>
          </div>
        </div>
        {/* Barre basse — mentions légales + admin */}
        <div style={{ maxWidth: 1160, margin: "20px auto 0", paddingTop: 16, borderTop: "1px solid rgba(240,234,216,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        {/* Barre basse - mentions légales */}
        <div style={{ maxWidth: 1160, margin: "16px auto 0", paddingTop: 16, borderTop: "1px solid rgba(240,234,216,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ color: "rgba(240,234,216,0.22)", fontSize: 11 }}>© {new Date().getFullYear()} SAS MAMAMOK · Tous droits réservés</span>
            <a href="/mentions-legales" style={{ color: "rgba(240,234,216,0.35)", fontSize: 11, textDecoration: "none" }}>Mentions légales</a>
            <a href="/cgv" style={{ color: "rgba(240,234,216,0.35)", fontSize: 11, textDecoration: "none" }}>CGV</a>
          </div>
        </div>
        </div>
      </footer>

      {/* ── FAB ZENCHEF — toujours visible, rectangle, style Z ── */}
      <button onClick={openZenchef} aria-label="Réserver une table"
        onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        style={{ position: "fixed", bottom: 20, right: 20, zIndex: 150, background: B, color: CR, border: "none", borderRadius: 6, padding: "11px 18px", display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", cursor: "pointer", boxShadow: "0 4px 18px rgba(129,19,50,0.35)", fontFamily: "inherit", transition: "opacity 0.2s", visibility: fab ? "visible" : "hidden" }}>
        <span style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 700, lineHeight: 1 }}>Z</span>
        Réserver une table
      </button>

    </div>
  );
}
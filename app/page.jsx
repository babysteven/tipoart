"use client";
import { useState, useEffect, useRef, useCallback } from "react";

// ---- BRAND COLORS ----
const C = {
  ivory: "#F5F0E8",
  ivoryDark: "#EBE5D9",
  ivoryLight: "#FAF8F4",
  red: "#CC2936",
  redDark: "#A8212C",
  redGlow: "rgba(204,41,54,0.08)",
  black: "#1a1a1a",
  blackLight: "#2d2d2d",
  gray600: "#5c5652",
  gray400: "#8a837c",
  gray300: "#b0a99f",
  white: "#ffffff",
  // CMYK tagline
  cyan: "#0057B8",
  magenta: "#EC008C",
  yellow: "#F5D000",
};

// ---- HOOKS ----
function useInView() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

// ---- PRIMITIVES ----
function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.8s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.8s cubic-bezier(.16,1,.3,1) ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

function Label({ children }) {
  return <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 14, color: C.red, fontWeight: 600, letterSpacing: "3px", textTransform: "uppercase" }}>{children}</span>;
}

function Title({ children, style = {} }) {
  return <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(32px, 4.5vw, 54px)", fontWeight: 700, color: C.black, margin: "12px 0 0 0", letterSpacing: "-0.5px", lineHeight: 1.15, ...style }}>{children}</h2>;
}

function Btn({ children, primary, onClick, style = {} }) {
  const base = {
    fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
    borderRadius: 6, padding: "14px 28px", cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 10,
    transition: "all 0.3s ease", border: "none", letterSpacing: "0.5px", ...style,
  };
  return primary ? (
    <button onClick={onClick} style={{ ...base, color: C.ivory, background: C.red, boxShadow: "0 4px 20px rgba(204,41,54,0.2)" }}
      onMouseEnter={e => { e.currentTarget.style.background = C.redDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.background = C.red; e.currentTarget.style.transform = "translateY(0)"; }}
    >{children}</button>
  ) : (
    <button onClick={onClick} style={{ ...base, color: C.black, background: "transparent", border: `1.5px solid ${C.black}` }}
      onMouseEnter={e => { e.currentTarget.style.background = C.black; e.currentTarget.style.color = C.ivory; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.black; }}
    >{children}</button>
  );
}

// ---- ICONS ----
const Arrow = () => <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>;
const Check = () => <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke={C.red} strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>;
const PhoneIcon = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/></svg>;
const MailIcon = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>;
const WhatsApp = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>;
const Facebook = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
const Instagram = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>;
const LocationIcon = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg>;
const ClockIcon = () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;

// ---- LOGO ----
function Logo({ size = "normal" }) {
  const s = size === "small" ? 0.7 : 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: size === "small" ? "flex-start" : "center", gap: 2 * s }}>
      <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 28 * s, fontWeight: 700, letterSpacing: "-0.5px", lineHeight: 1 }}>
        <span style={{ color: C.red }}>Tipo</span><span style={{ color: C.black }}>ART</span>
      </span>
      {size !== "small" && (
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 8, letterSpacing: "2px", lineHeight: 1 }}>
          <span style={{ color: C.cyan }}>DREAM</span>
          <span style={{ color: C.gray300, margin: "0 4px" }}>·</span>
          <span style={{ color: C.magenta }}>DESIGN</span>
          <span style={{ color: C.gray300, margin: "0 4px" }}>·</span>
          <span style={{ color: C.yellow }}>CREATE</span>
          <span style={{ color: C.gray300, margin: "0 4px" }}>·</span>
          <span style={{ color: C.black }}>PRINT</span>
        </span>
      )}
    </div>
  );
}

// ---- CARD ----
function Card({ children, style = {}, hover = true }) {
  return (
    <div style={{
      background: C.white, borderRadius: 10, padding: 36,
      border: `1px solid rgba(26,26,26,0.06)`,
      transition: "all 0.35s ease",
      cursor: hover ? "pointer" : "default", ...style,
    }}
      onMouseEnter={hover ? e => { e.currentTarget.style.boxShadow = "0 16px 48px rgba(26,26,26,0.08)"; e.currentTarget.style.transform = "translateY(-4px)"; } : undefined}
      onMouseLeave={hover ? e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; } : undefined}
    >{children}</div>
  );
}

// =====================================================================
// NAVBAR
// =====================================================================
function Navbar({ page, go }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pages = [{key:"Home",label:"Acasă"},{key:"About",label:"Despre"},{key:"Services",label:"Servicii"},{key:"Portfolio",label:"Portofoliu"},{key:"Contact",label:"Contact"}];

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(245,240,232,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(26,26,26,0.06)" : "1px solid transparent",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ cursor: "pointer" }} onClick={() => go("Home")}>
          <Logo size="small" />
        </div>
        <div className="desktop-nav" style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {pages.map(p => (
            <button key={p.key} onClick={() => go(p.key)} style={{
              background: page === p.key ? C.redGlow : "transparent",
              color: page === p.key ? C.red : C.gray600,
              border: "none", borderRadius: 6, padding: "8px 18px",
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
              cursor: "pointer", transition: "all 0.25s ease",
            }}
              onMouseEnter={e => { if (page !== p.key) e.target.style.color = C.black; }}
              onMouseLeave={e => { if (page !== p.key) e.target.style.color = C.gray600; }}
            >{p.label}</button>
          ))}
        </div>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: C.black, cursor: "pointer", padding: 8 }}>
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-menu" style={{ background: C.ivory, padding: "16px 24px", borderTop: "1px solid rgba(26,26,26,0.06)", display: "flex", flexDirection: "column", gap: 4 }}>
          {pages.map(p => (
            <button key={p.key} onClick={() => { go(p.key); setMenuOpen(false); }} style={{
              background: page === p.key ? C.redGlow : "transparent",
              color: page === p.key ? C.red : C.gray600,
              border: "none", borderRadius: 6, padding: "12px 16px", textAlign: "left",
              fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500, cursor: "pointer",
            }}>{p.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

// =====================================================================
// HOME PAGE
// =====================================================================
function HomePage({ go }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  const a = (d) => ({ opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(36px)", transition: `all 0.9s cubic-bezier(.16,1,.3,1) ${d}s` });

  return (
    <>
      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", background: C.ivory }}>
        {/* Subtle texture */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.025, backgroundImage: `radial-gradient(${C.black} 1px, transparent 1px)`, backgroundSize: "24px 24px", pointerEvents: "none" }} />
        {/* Red accent shape */}
        <div style={{ position: "absolute", top: -120, right: -80, width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${C.redGlow}, transparent 70%)`, filter: "blur(60px)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "140px 24px 100px", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={a(0)}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: C.redGlow, borderRadius: 50, padding: "6px 18px", border: `1px solid rgba(204,41,54,0.12)`, marginBottom: 32 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.red, animation: "pulse 2s infinite" }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.red, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase" }}>TIPOGRAFIE DE EXCEPȚIE</span>
            </div>
          </div>

          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(44px, 6.5vw, 82px)", fontWeight: 700, color: C.black, lineHeight: 1.05, letterSpacing: "-1.5px", maxWidth: 750, margin: "0 0 28px 0", ...a(0.15) }}>
            Fiecare <span style={{ color: C.red }}>Tipar</span><br />Spune o Poveste
          </h1>

          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(16px, 2vw, 19px)", color: C.gray600, lineHeight: 1.75, maxWidth: 500, margin: "0 0 44px 0", ...a(0.3) }}>
            Tipărire premium cu suflet. De la cărți de vizită la bannere de mari dimensiuni — realizate cu precizie, livrate cu mândrie.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", ...a(0.45) }}>
            <Btn primary onClick={() => go("Contact")}>Cere o Ofertă <Arrow /></Btn>
            <Btn onClick={() => go("Portfolio")}>Vezi Lucrările Noastre</Btn>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 56, marginTop: 90, flexWrap: "wrap", ...a(0.6) }}>
            {[{ n: "15+", l: "Ani de Experiență" }, { n: "10K+", l: "Proiecte Livrate" }, { n: "500+", l: "Clienți Mulțumiți" }, { n: "24h", l: "Livrare Rapidă" }].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 36, fontWeight: 700, color: C.red, letterSpacing: "-1px" }}>{s.n}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.gray400, marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section style={{ background: C.white, padding: "120px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn><Label>Ce Facem</Label><Title style={{ marginBottom: 56 }}>Serviciile Noastre</Title></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { t: "Cărți de Vizită", d: "Finisaje premium, lăcuire UV selectivă, embosare și tăieturi personalizate.", ic: "◆" },
              { t: "Format Mare", d: "Bannere, postere și semnalistică — culori vii pe materiale durabile.", ic: "▲" },
              { t: "Ambalaje", d: "Ambalaje personalizate create să ridice brandul tău.", ic: "●" },
              { t: "Marketing", d: "Broșuri, flyere, cataloage — povestea brandului tău, tipărită frumos.", ic: "■" },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card>
                  <div style={{ width: 44, height: 44, borderRadius: 8, background: C.redGlow, display: "flex", alignItems: "center", justifyContent: "center", color: C.red, fontSize: 16, marginBottom: 20 }}>{s.ic}</div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 22, fontWeight: 700, color: C.black, margin: "0 0 10px 0" }}>{s.t}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray600, lineHeight: 1.7, margin: 0 }}>{s.d}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3} style={{ textAlign: "center", marginTop: 48 }}>
            <Btn onClick={() => go("Services")}>Toate Serviciile <Arrow /></Btn>
          </FadeIn>
        </div>
      </section>

      {/* Why Us */}
      <section style={{ background: C.ivory, padding: "120px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 80, alignItems: "center" }}>
          <FadeIn>
            <Label>De Ce TipoART</Label>
            <Title>Calitate Care<br />Vorbește de la Sine</Title>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: C.gray600, lineHeight: 1.8, maxWidth: 420, marginTop: 20 }}>
              Cu peste 25 ani în industrie, am construit o reputație pentru tipărituri excepționale care ajută afacerile să iasă în evidență.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {["Echipamente de ultimă generație pentru rezultate impecabile", "Majoritatea comenzilor gata în 24 de ore", "Cerneluri eco-friendly și hârtie din surse sustenabile", "Consultanță gratuită de design pentru fiecare proiect", "Prețuri transparente, fără costuri ascunse", "Manager de cont dedicat pentru clienții business"].map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 6, background: C.redGlow, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}><Check /></div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.gray600, lineHeight: 1.6 }}>{p}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: C.black, padding: "100px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at center, rgba(204,41,54,0.08), transparent 70%)`, pointerEvents: "none" }} />
        <FadeIn style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <Title style={{ color: C.ivory }}>Pregătit pentru Următorul Proiect?</Title>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: C.gray400, lineHeight: 1.7, margin: "20px 0 36px 0" }}>
            Hai să dăm viață viziunii tale — contactează-ne astăzi.
          </p>
          <Btn primary onClick={() => go("Contact")}>Contactează-ne <Arrow /></Btn>
        </FadeIn>
      </section>
    </>
  );
}

// =====================================================================
// ABOUT PAGE
// =====================================================================
function AboutPage() {
  const timeline = [
    { year: "2000", text: "Înființată ca o mică tipografie locală, cu pasiune pentru calitate." },
    { year: "2013", text: "Extindere în tipărirea de format mare și mutarea într-un atelier mai spațios." },
    { year: "2017", text: "Investiție în tehnologie digitală și offset de ultimă generație." },
    { year: "2020", text: "Lansarea liniei eco-friendly cu cerneluri și materiale sustenabile." },
    { year: "2024", text: "Peste 500 de clienți business activi din toată regiunea." },
  ];

  const values = [
    { title: "Calitate Întâi", desc: "Fiecare tipar este verificat conform standardelor noastre riguroase." },
    { title: "Precizie", desc: "Suntem obsedați de acuratețea culorilor, aliniere și finisaj." },
    { title: "Grijă pentru Client", desc: "Suport dedicat de la ofertă până la livrare." },
    { title: "Inovație", desc: "Investim constant în cele mai noi tehnologii de tipărire." },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.ivory, padding: "100px 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <Label>Despre Noi</Label>
            <Title style={{ marginBottom: 20 }}>Construiți din Dragoste pentru Tipar</Title>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: C.gray600, lineHeight: 1.8, maxWidth: 580, margin: "0 auto" }}>
              Din 2000, TipoART ajută afacerile să comunice prin tipărituri excepționale. Ce a început ca o mică tipografie a crescut într-un partener de încredere pentru servicii complete de print.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Timeline */}
      <div style={{ background: C.white, padding: "100px 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <FadeIn><Label>Parcursul Nostru</Label><Title style={{ marginBottom: 48 }}>25 Ani de Meșteșug</Title></FadeIn>
          <div style={{ position: "relative", paddingLeft: 32 }}>
            <div style={{ position: "absolute", left: 7, top: 8, bottom: 8, width: 2, background: `linear-gradient(to bottom, ${C.red}, ${C.ivoryDark})` }} />
            {timeline.map((t, i) => (
              <FadeIn key={i} delay={i * 0.1} style={{ marginBottom: 36, display: "flex", gap: 20 }}>
                <div style={{ position: "relative" }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", background: C.red, position: "absolute", left: -32, top: 4, border: `3px solid ${C.white}`, boxShadow: `0 0 0 3px ${C.redGlow}` }} />
                </div>
                <div>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 15, fontWeight: 700, color: C.red }}>{t.year}</span>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.gray600, lineHeight: 1.7, margin: "4px 0 0 0" }}>{t.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div style={{ background: C.ivory, padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn style={{ textAlign: "center", marginBottom: 56 }}><Label>Valorile Noastre</Label><Title>Ce Ne Motivează</Title></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {values.map((v, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card style={{ textAlign: "center", padding: "40px 28px" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: C.redGlow, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", color: C.red, fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 22, fontWeight: 700 }}>{i + 1}</div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 20, fontWeight: 700, color: C.black, margin: "0 0 10px 0" }}>{v.title}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray600, lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div style={{ background: C.white, padding: "100px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeIn style={{ textAlign: "center" }}><Label>Echipa Noastră</Label><Title style={{ marginBottom: 56 }}>Oamenii din Spatele Presei</Title></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 28 }}>
            {[
              { name: "Marius Mihai", role: "Fondator & CEO" },
              { name: "Alexandra Mihai", role: "Director Vânzări" },
              { name: "Pufulete", role: "Controlul Calității" },
              { name: "Cristi", role: "Nu face nimic" },
            ].map((m, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ textAlign: "center" }}>
                  <div style={{
                    width: 110, height: 110, borderRadius: "50%", margin: "0 auto 16px",
                    background: C.ivory, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 32, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, color: C.red,
                    border: `2px solid rgba(204,41,54,0.15)`,
                  }}>{m.name.split(" ").map(n => n[0]).join("")}</div>
                  <h4 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 17, fontWeight: 700, color: C.black, margin: "0 0 4px 0" }}>{m.name}</h4>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.gray400 }}>{m.role}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// SERVICES PAGE
// =====================================================================
function ServicesPage({ go }) {
  const services = [
    { title: "Cărți de Vizită", desc: "Impresionează de la prima întâlnire. Lăcuire UV selectivă, folio la cald, embosare, letterpress și hârtii premium.", features: ["Lăcuire UV & Folio la Cald", "Carton Premium 300gsm+", "Disponibil în Regim de Urgență"] },
    { title: "Tipărire Format Mare", desc: "Bannere, postere și semnalistică vibrante pe materiale durabile, rezistente la intemperii.", features: ["Tipărire până la 5m Lățime", "Cerneluri Rezistente UV", "Ocheți & Montare"] },
    { title: "Broșuri & Flyere", desc: "Broșuri și pliante tipărite profesional, în multiple stiluri de pliere și finisaje.", features: ["Pliere în 2, 3 sau Z", "Finisaj Mat & Lucios", "Reduceri pentru Cantități Mari"] },
    { title: "Ambalaje Personalizate", desc: "Ambalaje la comandă, de la cutii de produs la pungi cadou — create să impresioneze.", features: ["Tăieturi Personalizate", "Carton Rigid & Ondulat", "Potrivire Exactă de Culoare"] },
    { title: "Stickere & Etichete", desc: "Stickere și etichete durabile în orice formă, dimensiune sau finisaj.", features: ["Tăiere la Orice Formă", "Opțiuni Waterproof", "Format Rolă sau Coală"] },
    { title: "Cărți & Cataloage", desc: "Tipărire profesională de broșuri și cataloage cu legare perfectă sau capsare.", features: ["Capsare & Legare Perfectă", "Full Color pe Tot Parcursul", "Tiraje Mici Disponibile"] },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.ivory, padding: "100px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <Label>Serviciile Noastre</Label>
            <Title style={{ marginBottom: 20 }}>Tot Ce Ai Nevoie, Tipărit Impecabil</Title>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: C.gray600, lineHeight: 1.8, maxWidth: 540, margin: "0 auto" }}>
              Fie că e o singură carte de vizită sau un întreg lansament de produs — avem meșteșugul și grija să livrăm.
            </p>
          </FadeIn>
        </div>
      </div>

      <div style={{ background: C.white, padding: "80px 24px 120px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 22 }}>
          {services.map((s, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <Card style={{ display: "flex", flexDirection: "column", height: "100%", background: C.ivoryLight }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 24, fontWeight: 700, color: C.black, margin: "0 0 12px 0" }}>{s.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray600, lineHeight: 1.7, margin: "0 0 20px 0", flex: 1 }}>{s.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Check />
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.gray600 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        {/* Process */}
        <div style={{ maxWidth: 1200, margin: "100px auto 0" }}>
          <FadeIn style={{ textAlign: "center", marginBottom: 56 }}><Label>Cum Funcționează</Label><Title>Proces Simplu în 4 Pași</Title></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {[
              { step: "01", t: "Cere o Ofertă", d: "Spune-ne ce ai nevoie — răspundem în câteva ore." },
              { step: "02", t: "Revizuire Design", d: "Trimite fișierele sau colaborează cu echipa noastră." },
              { step: "03", t: "Tipărire", d: "Tipărim cu tehnologie de ultimă generație pentru rezultate vii." },
              { step: "04", t: "Livrare", d: "Ridici de la noi sau ți le aducem la ușă." },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ textAlign: "center", padding: "20px 16px" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 44, fontWeight: 700, color: "rgba(204,41,54,0.15)", lineHeight: 1, marginBottom: 14 }}>{s.step}</div>
                  <h4 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 19, fontWeight: 700, color: C.black, margin: "0 0 8px 0" }}>{s.t}</h4>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray600, lineHeight: 1.7, margin: 0 }}>{s.d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <FadeIn delay={0.2} style={{ textAlign: "center", marginTop: 56 }}>
          <Btn primary onClick={() => go("Contact")}>Cere o Ofertă <Arrow /></Btn>
        </FadeIn>
      </div>
    </section>
  );
}

// =====================================================================
// PORTFOLIO PAGE
// =====================================================================
function PortfolioPage() {
  const [filter, setFilter] = useState("Toate");
  const categories = ["Toate", "Cărți de Vizită", "Format Mare", "Ambalaje", "Broșuri"];
  const projects = [
    { title: "Carduri Hotel de Lux", cat: "Cărți de Vizită", color: "#8B4513" },
    { title: "Ambalaj Cafea Artizanală", cat: "Ambalaje", color: "#3E2723" },
    { title: "Banner Summit Tehnologic", cat: "Format Mare", color: "#37474F" },
    { title: "Meniu Restaurant", cat: "Broșuri", color: "#4E342E" },
    { title: "Cărți Vizită Startup", cat: "Cărți de Vizită", color: "#B71C1C" },
    { title: "Colecție Etichete Vin", cat: "Ambalaje", color: "#4A148C" },
    { title: "Semnalistică Imobiliară", cat: "Format Mare", color: "#1B5E20" },
    { title: "Lookbook Modă", cat: "Broșuri", color: "#880E4F" },
    { title: "Ambalaj Brand Eco", cat: "Ambalaje", color: "#33691E" },
  ];
  const filtered = filter === "Toate" ? projects : projects.filter(p => p.cat === filter);

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.ivory, padding: "100px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <FadeIn><Label>Portofoliu</Label><Title style={{ marginBottom: 20 }}>Lucrările Noastre Recente</Title>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: C.gray600, lineHeight: 1.8, maxWidth: 540, margin: "0 auto" }}>Proiecte de care suntem mândri — fiecare realizat cu grijă și precizie.</p>
          </FadeIn>
        </div>
      </div>

      <div style={{ background: C.white, padding: "60px 24px 120px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
                padding: "8px 20px", borderRadius: 50, border: "none", cursor: "pointer",
                background: filter === c ? C.red : C.ivory,
                color: filter === c ? C.white : C.gray600,
                transition: "all 0.3s ease",
              }}>{c}</button>
            ))}
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {filtered.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.06}>
                <div style={{ borderRadius: 10, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(26,26,26,0.06)", transition: "all 0.35s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(26,26,26,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ height: 220, background: `linear-gradient(135deg, ${p.color}, ${p.color}dd)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 52, fontWeight: 700, color: "rgba(255,255,255,0.1)" }}>
                      {p.title.split(" ").map(w => w[0]).join("")}
                    </span>
                  </div>
                  <div style={{ padding: "18px 22px", background: C.white }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: C.red, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase" }}>{p.cat}</span>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 18, fontWeight: 700, color: C.black, margin: "4px 0 0 0" }}>{p.title}</h3>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// CONTACT PAGE
// =====================================================================
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const handleSubmit = () => { setSent(true); setTimeout(() => setSent(false), 3000); };

  const inputStyle = {
    width: "100%", padding: "14px 18px", background: C.ivoryLight,
    border: `1px solid rgba(26,26,26,0.08)`, borderRadius: 8,
    color: C.black, fontFamily: "'DM Sans', sans-serif", fontSize: 14,
    outline: "none", transition: "border-color 0.3s ease", boxSizing: "border-box",
  };

  const contactInfo = [
    { icon: <PhoneIcon />, label: "+40740123456", href: "tel:+40740123456" },
    { icon: <MailIcon />, label: "hello@tipoart.com", href: "mailto:hello@tipoart.com" },
    { icon: <WhatsApp />, label: "Scrie-ne pe WhatsApp", href: "https://wa.me/40740123456" },
    { icon: <LocationIcon />, label: "Str. Tipografiei 123, Suceava", href: "#" },
    { icon: <ClockIcon />, label: "Lun–Vin: 8:00–18:00 | Sâm: 9:00–14:00", href: "#" },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.ivory, padding: "100px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <FadeIn><Label>Contactează-ne</Label><Title style={{ marginBottom: 20 }}>Hai Să Începem Ceva Grozav</Title>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: C.gray600, lineHeight: 1.8, maxWidth: 540, margin: "0 auto" }}>Contactează-ne prin orice canal — ne-ar plăcea să auzim despre proiectul tău.</p>
          </FadeIn>
        </div>
      </div>

      <div style={{ background: C.white, padding: "80px 24px 120px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 60 }}>
          <FadeIn>
            <Card hover={false} style={{ padding: 40, background: C.ivoryLight }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 24, fontWeight: 700, color: C.black, margin: "0 0 24px 0" }}>Trimite-ne un Mesaj</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <input type="text" placeholder="Numele tău" style={inputStyle} value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  onFocus={e => e.target.style.borderColor = C.red}
                  onBlur={e => e.target.style.borderColor = "rgba(26,26,26,0.08)"}
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <input type="email" placeholder="Email" style={inputStyle} value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onFocus={e => e.target.style.borderColor = C.red}
                    onBlur={e => e.target.style.borderColor = "rgba(26,26,26,0.08)"}
                  />
                  <input type="tel" placeholder="Telefon" style={inputStyle} value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    onFocus={e => e.target.style.borderColor = C.red}
                    onBlur={e => e.target.style.borderColor = "rgba(26,26,26,0.08)"}
                  />
                </div>
                <textarea placeholder="Spune-ne despre proiectul tău..." rows={5} style={{ ...inputStyle, resize: "vertical" }} value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  onFocus={e => e.target.style.borderColor = C.red}
                  onBlur={e => e.target.style.borderColor = "rgba(26,26,26,0.08)"}
                />
                <button onClick={handleSubmit} style={{
                  background: C.red, color: C.ivory, border: "none", borderRadius: 8, padding: "16px 32px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  boxShadow: "0 4px 20px rgba(204,41,54,0.2)", transition: "all 0.3s ease", width: "100%",
                }}>{sent ? "Mesaj Trimis! ✓" : "Trimite Mesajul"}</button>
              </div>
            </Card>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 24, fontWeight: 700, color: C.black, margin: 0 }}>Ia Legătura cu Noi</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.gray600, lineHeight: 1.8, margin: 0 }}>
                Pregătit să dai viață viziunii tale? Contactează-ne prin oricare canal de mai jos.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {contactInfo.map((c, i) => (
                  <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{
                    display: "flex", alignItems: "center", gap: 14, padding: "14px 18px",
                    background: C.ivoryLight, borderRadius: 10, border: "1px solid rgba(26,26,26,0.06)",
                    textDecoration: "none", color: C.gray600, fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                    transition: "all 0.3s ease",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(204,41,54,0.2)"; e.currentTarget.style.color = C.red; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(26,26,26,0.06)"; e.currentTarget.style.color = C.gray600; }}
                  ><span style={{ color: C.red, flexShrink: 0 }}>{c.icon}</span>{c.label}</a>
                ))}
              </div>
              <div>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: C.gray400, marginBottom: 10, display: "block" }}>Urmărește-ne</span>
                <div style={{ display: "flex", gap: 10 }}>
                  {[{ icon: <Facebook />, href: "#" }, { icon: <Instagram />, href: "#" }].map((s, i) => (
                    <a key={i} href={s.href} style={{
                      width: 42, height: 42, borderRadius: 8, background: C.ivoryLight,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: C.gray400, border: "1px solid rgba(26,26,26,0.06)",
                      transition: "all 0.3s ease", textDecoration: "none",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.color = C.red; e.currentTarget.style.borderColor = "rgba(204,41,54,0.2)"; }}
                      onMouseLeave={e => { e.currentTarget.style.color = C.gray400; e.currentTarget.style.borderColor = "rgba(26,26,26,0.06)"; }}
                    >{s.icon}</a>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// FOOTER
// =====================================================================
function Footer({ go }) {
  return (
    <footer style={{ background: C.black, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 24, fontWeight: 700 }}>
                <span style={{ color: C.red }}>Tipo</span><span style={{ color: C.ivory }}>ART</span>
              </span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray400, lineHeight: 1.7 }}>Tipărire premium pentru afaceri care cer excelență.</p>
            {/* CMYK tagline */}
            <div style={{ marginTop: 12, fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "1.5px" }}>
              <span style={{ color: C.cyan }}>DREAM</span>
              <span style={{ color: C.gray400, margin: "0 5px" }}>·</span>
              <span style={{ color: C.magenta }}>DESIGN</span>
              <span style={{ color: C.gray400, margin: "0 5px" }}>·</span>
              <span style={{ color: C.yellow }}>CREATE</span>
              <span style={{ color: C.gray400, margin: "0 5px" }}>·</span>
              <span style={{ color: C.ivory }}>PRINT</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 16, fontWeight: 700, color: C.ivory, marginBottom: 16 }}>Linkuri Rapide</h4>
            {[{label:"Acasă",p:"Home"},{label:"Despre",p:"About"},{label:"Servicii",p:"Services"},{label:"Portofoliu",p:"Portfolio"},{label:"Contact",p:"Contact"}].map(item => (
              <div key={item.p} style={{ marginBottom: 8 }}>
                <span onClick={() => go(item.p)} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray400, cursor: "pointer", transition: "color 0.2s ease" }}
                  onMouseEnter={e => e.target.style.color = C.red}
                  onMouseLeave={e => e.target.style.color = C.gray400}
                >{item.label}</span>
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 16, fontWeight: 700, color: C.ivory, marginBottom: 16 }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray400 }}>+40740123456</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray400 }}>hello@tipoart.com</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.gray400 }}>Str. Tipografiei 123, Suceava</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 16, fontWeight: 700, color: C.ivory, marginBottom: 16 }}>Urmărește-ne</h4>
            <div style={{ display: "flex", gap: 10 }}>
              {[<Facebook />, <Instagram />, <WhatsApp />].map((ic, i) => (
                <a key={i} href="#" style={{
                  width: 38, height: 38, borderRadius: 8, background: "rgba(255,255,255,0.05)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: C.gray400, textDecoration: "none", transition: "all 0.3s ease",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
                  onMouseEnter={e => { e.currentTarget.style.color = C.red; e.currentTarget.style.borderColor = "rgba(204,41,54,0.3)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = C.gray400; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; }}
                >{ic}</a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, textAlign: "center" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.gray400 }}>© 2026 TipoART. Toate drepturile rezervate.</span>
        </div>
      </div>
    </footer>
  );
}

// =====================================================================
// MAIN APP
// =====================================================================
export default function TipoART() {
  const [page, setPage] = useState("Home");
  const go = useCallback((p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

  const renderPage = () => {
    switch (page) {
      case "Home": return <HomePage go={go} />;
      case "About": return <AboutPage />;
      case "Services": return <ServicesPage go={go} />;
      case "Portfolio": return <PortfolioPage />;
      case "Contact": return <ContactPage />;
      default: return <HomePage go={go} />;
    }
  };

  return (
    <div style={{ background: C.ivory, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { -webkit-font-smoothing: antialiased; }
        ::selection { background: ${C.red}; color: ${C.ivory}; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu { display: none !important; }
        }
        input::placeholder, textarea::placeholder { color: ${C.gray400}; }
      `}</style>
      <Navbar page={page} go={go} />
      <div key={page} style={{ animation: "fadeIn 0.4s ease" }}>{renderPage()}</div>
      <Footer go={go} />
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}

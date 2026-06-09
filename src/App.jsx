import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Elements", "Modulars", "References", "Contact"];

const STATS = [
  { value: "1988", label: "Founded" },
  { value: "100+", label: "Employees" },
  { value: "7 000", label: "Homes built" },
  { value: "65%", label: "Return clients" },
];

const TESTIMONIALS = [
  {
    quote:
      "Cooperation with AS MATEK has involved different projects from double houses to apartment buildings. Our long term partnership has been very smooth and with minimum reclamations.",
    author: "Per-Øivind Wold",
    company: "Villa Utvikling A.S",
  },
  {
    quote:
      "Flexibility and innovativeness make AS MATEK an easy partner to work with. Their buildings are sustainable and reflect high technical competence.",
    author: "Roar Fuglerud",
    company: "RF Prosjekt AS",
  },
];

const PRODUCTS = [
  {
    title: "Elements",
    desc: "Wall, floor and roof panels made to spec. Fast to assemble on site, tight tolerances.",
    tag: "Panel system",
  },
  {
    title: "Modulars",
    desc: "Fully finished volumetric modules, ready to connect on site. Build time drops significantly.",
    tag: "Volume system",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function MatekRedesign() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#F7F4EE", color: "#1C1A17", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F7F4EE; }
        .matek-nav a { text-decoration: none; color: inherit; }
        .matek-nav a:hover { opacity: 0.6; }
        .grain-overlay {
          position: fixed; inset: 0; pointer-events: none; z-index: 999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: 0.35;
        }
        .wood-line {
          width: 48px; height: 3px;
          background: linear-gradient(90deg, #A0743A, #C49A5A);
          border-radius: 2px;
        }
        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          color: #1C1A17;
          line-height: 1;
        }
        .product-card {
          border: 1px solid #DDD8CE;
          padding: 2.5rem;
          background: #FDFAF5;
          transition: border-color 0.3s, transform 0.3s;
          cursor: default;
        }
        .product-card:hover {
          border-color: #A0743A;
          transform: translateY(-4px);
        }
        .btn-primary {
          display: inline-block;
          padding: 0.85rem 2.2rem;
          background: #A0743A;
          color: #fff;
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
          border: none;
          transition: background 0.25s;
        }
        .btn-primary:hover { background: #8A6030; }
        .btn-ghost {
          display: inline-block;
          padding: 0.85rem 2.2rem;
          border: 1px solid rgba(255,255,255,0.5);
          color: #fff;
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.25s, border-color 0.25s;
          background: transparent;
        }
        .btn-ghost:hover { background: rgba(255,255,255,0.1); border-color: #fff; }
        .section-eyebrow {
          font-family: 'Inter', sans-serif;
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #A0743A;
          margin-bottom: 1rem;
        }
        .display-heading {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          line-height: 1.1;
          color: #1C1A17;
        }
        .body-text {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          color: #5A5650;
          line-height: 1.75;
        }
        .testimonial-text {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-size: clamp(1.1rem, 2vw, 1.4rem);
          line-height: 1.65;
          color: #1C1A17;
        }
        .footer-link { color: #C49A5A; text-decoration: none; }
        .footer-link:hover { text-decoration: underline; }
        @media (max-width: 768px) {
          .products-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .hero-inner { padding: 7rem 1.5rem 5rem !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div className="grain-overlay" />

      {/* NAV */}
      <nav
        className="matek-nav"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          background: "rgba(28,26,23,0.95)",
          backdropFilter: "blur(12px)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 3rem", height: "64px",
          borderBottom: "1px solid rgba(160,116,58,0.2)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Outer L-shaped thick stroke: left side + bottom side */}
            <path
              d="M6 4 L6 30 L32 30"
              stroke="#C49A5A"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Inner square outline */}
            <rect x="13" y="4" width="19" height="19" rx="1.5"
              stroke="#A0743A"
              strokeWidth="3.5"
              fill="none"
            />
            {/* Center small filled square */}
            <rect x="18.5" y="9.5" width="8" height="8" rx="1"
              fill="#7A5228"
            />
          </svg>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.15rem", fontWeight: 700,
            color: "#fff", letterSpacing: "0.06em"
          }}>
            MATEK
          </span>
        </div>
        <div style={{ display: "flex", gap: "2.5rem", marginLeft: "3rem" }}>
          {NAV_LINKS.map(l => (
            <a key={l} href="#" style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.72rem", letterSpacing: "0.14em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.75)",
              transition: "color 0.2s"
            }}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {["EST", "NOR", "GER"].map(lang => (
            <span key={lang} style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.65rem", color: "rgba(255,255,255,0.4)",
              cursor: "pointer", letterSpacing: "0.1em",
              padding: "2px 6px"
            }}>{lang}</span>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", background: "#1C1A17", display: "flex", alignItems: "flex-end" }}>
        {/* Wood texture SVG background */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.08 }} preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="wood">
              <feTurbulence type="turbulence" baseFrequency="0.015 0.35" numOctaves="4" seed="5" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#wood)" />
        </svg>

        {/* Warm gradient */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(160,116,58,0.12) 0%, transparent 70%)"
        }} />

        <div className="hero-inner" style={{
          position: "relative", zIndex: 1,
          padding: "10rem 3rem 6rem", maxWidth: 960, width: "100%"
        }}>
          <div className="section-eyebrow" style={{ color: "#C49A5A" }}>Timber Frame Construction · Estonia · Since 1988</div>
          <h1 className="display-heading" style={{
            fontSize: "clamp(3rem, 7vw, 6rem)",
            color: "#F7F4EE", marginBottom: "1.5rem", maxWidth: 700
          }}>
            Built from<br />
            <span style={{ color: "#C49A5A" }}>living wood.</span>
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300, fontSize: "1.05rem",
            color: "rgba(247,244,238,0.6)",
            maxWidth: 480, lineHeight: 1.75, marginBottom: "2.5rem"
          }}>
            The oldest prefabricated timber frame house producer in Estonia. Single-family homes, apartment buildings, public projects. Built to last.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button className="btn-primary">Our Projects</button>
            <button className="btn-ghost">What We Build</button>
          </div>
        </div>

        {/* Scrolldown indicator */}
        <div style={{
          position: "absolute", bottom: "2rem", right: "3rem",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem"
        }}>
          <div style={{ width: 1, height: 48, background: "rgba(196,154,90,0.4)" }} />
          <span style={{ fontFamily: "Inter", fontSize: "0.6rem", color: "rgba(196,154,90,0.6)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "#1C1A17", borderTop: "1px solid rgba(160,116,58,0.2)", padding: "4rem 3rem" }}>
        <div className="stats-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          maxWidth: 960, margin: "0 auto", gap: "2rem"
        }}>
          {STATS.map((s, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div>
                <div className="stat-num" style={{ color: "#F7F4EE" }}>{s.value}</div>
                <div style={{ fontFamily: "Inter", fontSize: "0.7rem", color: "rgba(247,244,238,0.4)", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "0.4rem" }}>{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section style={{ padding: "8rem 3rem", background: "#F7F4EE" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <FadeIn>
            <div className="section-eyebrow">What we build</div>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1rem" }}>
              Two systems,<br />one factory.
            </h2>
            <p className="body-text" style={{ maxWidth: 480, marginBottom: "4rem" }}>
              Both options use the same Estonian spruce. The difference is how much assembly happens here before the truck leaves.
            </p>
          </FadeIn>

          <div className="products-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {PRODUCTS.map((p, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="product-card">
                  <div style={{
                    fontFamily: "Inter", fontSize: "0.65rem",
                    letterSpacing: "0.18em", textTransform: "uppercase",
                    color: "#A0743A", marginBottom: "1.2rem"
                  }}>{p.tag}</div>
                  <h3 className="display-heading" style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>{p.title}</h3>
                  <p className="body-text" style={{ fontSize: "0.95rem", marginBottom: "2rem" }}>{p.desc}</p>
                  <button className="btn-primary">Learn more</button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "8rem 3rem", background: "#EDE9E0" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <div className="section-eyebrow">Clients speak</div>
            <div className="wood-line" style={{ margin: "0 auto 3rem" }} />
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="testimonial-text" style={{ marginBottom: "2rem" }}>
              "{TESTIMONIALS[activeTestimonial].quote}"
            </p>
            <div style={{ fontFamily: "Inter", fontSize: "0.8rem", letterSpacing: "0.08em", color: "#5A5650" }}>
              <strong style={{ color: "#1C1A17" }}>{TESTIMONIALS[activeTestimonial].author}</strong>
              {", "}
              {TESTIMONIALS[activeTestimonial].company}
            </div>
          </FadeIn>
          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "2.5rem" }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                style={{
                  width: i === activeTestimonial ? 28 : 8, height: 8,
                  borderRadius: 4,
                  background: i === activeTestimonial ? "#A0743A" : "#C4B89E",
                  border: "none", cursor: "pointer",
                  transition: "width 0.3s, background 0.3s"
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section style={{
        padding: "8rem 3rem",
        background: "#1C1A17",
        position: "relative", overflow: "hidden"
      }}>
        <svg style={{ position: "absolute", right: 0, top: 0, height: "100%", opacity: 0.04 }} viewBox="0 0 400 600" width="400">
          <defs>
            <filter id="wood2">
              <feTurbulence type="turbulence" baseFrequency="0.015 0.35" numOctaves="4" seed="12" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <rect width="400" height="600" filter="url(#wood2)" />
        </svg>

        <div style={{ maxWidth: 960, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <FadeIn>
            <div className="section-eyebrow" style={{ color: "#C49A5A" }}>About MATEK</div>
            <h2 className="display-heading" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#F7F4EE", marginBottom: "1.5rem" }}>
              36 years building across Europe
            </h2>
            <p style={{ fontFamily: "Inter", fontWeight: 300, color: "rgba(247,244,238,0.55)", lineHeight: 1.75, fontSize: "0.95rem", marginBottom: "2rem" }}>
              Started in Pärnu in 1988. Residential districts, apartment blocks, public buildings. Our timber systems have shipped to Scandinavia and across Europe for over 30 years.
            </p>
            <button className="btn-primary">Our history</button>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{ borderLeft: "1px solid rgba(160,116,58,0.3)", paddingLeft: "3rem" }}>
              {[
                "Certified prefabricated timber building producer",
                "In-house technical drawing and engineering",
                "65% of clients return for the next project",
                "Minimal reclamations across 7 000 homes",
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: "1rem", alignItems: "flex-start",
                  marginBottom: "1.5rem"
                }}>
                  <div style={{ width: 6, height: 6, background: "#A0743A", borderRadius: "50%", marginTop: "0.45rem", flexShrink: 0 }} />
                  <span style={{ fontFamily: "Inter", fontWeight: 300, color: "rgba(247,244,238,0.65)", fontSize: "0.9rem", lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT */}
      <section style={{ padding: "8rem 3rem", background: "#F7F4EE" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <FadeIn>
            <div className="section-eyebrow">Get in touch</div>
            <h2 className="display-heading" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", marginBottom: "4rem" }}>
              Start a conversation
            </h2>
          </FadeIn>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem" }}>
            <FadeIn>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {[
                  { label: "Address", val: "Turba 27, 80043 Pärnu, Estonia" },
                  { label: "Email", val: "matek@matek.ee" },
                  { label: "Phone", val: "+372 622 0077" },
                  { label: "Registry", val: "10377272 / VAT EE100345801" },
                ].map(({ label, val }) => (
                  <div key={label} style={{ borderBottom: "1px solid #DDD8CE", paddingBottom: "1.2rem" }}>
                    <div style={{ fontFamily: "Inter", fontSize: "0.65rem", color: "#A0743A", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.3rem" }}>{label}</div>
                    <div style={{ fontFamily: "Inter", fontWeight: 400, fontSize: "0.95rem", color: "#1C1A17" }}>{val}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div>
                <p className="body-text" style={{ marginBottom: "2rem" }}>
                  Got a project taking shape? Or just curious if prefab timber makes sense for what you're planning? Drop us a line.
                </p>
                <button className="btn-primary" style={{ marginBottom: "1rem" }}>Send a message</button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#1C1A17",
        padding: "2.5rem 3rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderTop: "1px solid rgba(160,116,58,0.2)",
        flexWrap: "wrap", gap: "1rem"
      }}>
        <span style={{ fontFamily: "'Playfair Display', serif", color: "rgba(247,244,238,0.5)", fontSize: "0.85rem" }}>
          © 2024 AS MATEK
        </span>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["Privacy", "Certificates", "Facebook"].map(l => (
            <a key={l} href="#" className="footer-link" style={{ fontFamily: "Inter", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}

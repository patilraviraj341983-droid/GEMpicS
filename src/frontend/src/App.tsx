import {
  Award,
  Camera,
  Clock,
  Diamond,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  Star,
  Watch,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/* ============================================================
   TYPES
   ============================================================ */
interface GalleryItem {
  src: string;
  caption: string;
  alt: string;
}

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

/* ============================================================
   HOOKS
   ============================================================ */
function useScrollReveal() {
  const observe = useCallback(() => {
    const targets = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    for (const el of targets) observer.observe(el);
    return observer;
  }, []);

  useEffect(() => {
    const observer = observe();
    return () => observer.disconnect();
  }, [observe]);
}

function useNavScroll() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrolled;
}

/* ============================================================
   NAV LINKS DATA
   ============================================================ */
const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "PORTFOLIO", href: "#portfolio" },
  { label: "CONTACT", href: "#contact" },
];

/* ============================================================
   GALLERY DATA
   ============================================================ */
const GALLERY: GalleryItem[] = [
  {
    src: "/assets/generated/gallery-ring1.dim_600x600.jpg",
    caption: "DIAMOND RINGS",
    alt: "Luxury diamond ring close-up",
  },
  {
    src: "/assets/generated/gallery-watch.dim_600x600.jpg",
    caption: "LUXURY WATCHES",
    alt: "Premium watch product shot",
  },
  {
    src: "/assets/generated/gallery-necklace.dim_600x600.jpg",
    caption: "FINE NECKLACES",
    alt: "Elegant gold necklace",
  },
  {
    src: "/assets/generated/gallery-earrings.dim_600x600.jpg",
    caption: "EARRINGS",
    alt: "Diamond earring pair",
  },
  {
    src: "/assets/generated/gallery-bracelet.dim_600x600.jpg",
    caption: "BRACELETS",
    alt: "Luxury bracelet studio shot",
  },
];

/* ============================================================
   SERVICES DATA
   ============================================================ */
const SERVICES = [
  {
    icon: Diamond,
    number: "01",
    title: "HIGH-END JEWELLERY",
    desc: "Exquisite close-up photography that reveals every facet, reflection, and the true brilliance of fine jewellery pieces.",
  },
  {
    icon: Watch,
    number: "02",
    title: "LUXURY WATCHES",
    desc: "Precision timepiece photography with expert lighting to showcase intricate dials, guilloché patterns, and craftsmanship.",
  },
  {
    icon: ShoppingBag,
    number: "03",
    title: "E-COMMERCE IMAGERY",
    desc: "Clean, consistent product imagery optimised for online retail — white backgrounds, multiple angles, and lifestyle shots.",
  },
  {
    icon: Camera,
    number: "04",
    title: "PRODUCT EDITORIAL",
    desc: "Narrative-driven editorial photography for catalogues, lookbooks, and brand campaigns that tell your product's story.",
  },
];

/* ============================================================
   WHY CHOOSE US DATA
   ============================================================ */
const FEATURES = [
  {
    icon: Star,
    title: "Studio Excellence",
    desc: "State-of-the-art equipment and a purpose-built studio designed for perfect light.",
  },
  {
    icon: Zap,
    title: "Expert Editing",
    desc: "Flawless post-processing with colour-calibrated retouching for every image.",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    desc: "48-hour turnaround guaranteed — without any compromise on quality.",
  },
  {
    icon: Award,
    title: "Luxury Standards",
    desc: "Cartier-level quality control. Every image is reviewed against the highest benchmark.",
  },
];

/* ============================================================
   SECTION LABEL COMPONENT
   ============================================================ */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span className="section-label">{children}</span>;
}

/* ============================================================
   HEADER / NAV
   ============================================================ */
function Header() {
  const scrolled = useNavScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={`gem-nav ${scrolled ? "scrolled" : ""}`}>
        {/* Logo */}
        <div className="flex-shrink-0">
          <a
            href="#home"
            className="font-serif text-xl tracking-widest text-white hover:text-[#C9A646] transition-colors"
            style={{ textDecoration: "none", fontWeight: 600 }}
            data-ocid="nav.link"
          >
            GEM Pics
          </a>
        </div>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-8 mx-auto"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-[10px] tracking-[0.2em] font-medium transition-colors"
              style={{
                color: "rgba(201,166,70,0.75)",
                textDecoration: "none",
                fontFamily: "Inter, sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#C9A646";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "rgba(201,166,70,0.75)";
              }}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block ml-auto">
          <button
            type="button"
            className="btn-gold text-[10px]"
            style={{ padding: "11px 24px" }}
            onClick={() => handleNavClick("#contact")}
            data-ocid="nav.primary_button"
          >
            REQUEST A QUOTE
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden ml-auto text-white p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          data-ocid="nav.toggle"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileOpen && (
        <div className="mobile-nav" data-ocid="nav.modal">
          <button
            type="button"
            className="absolute top-6 right-6 text-white p-2"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            data-ocid="nav.close_button"
          >
            <X size={26} />
          </button>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="btn-gold mt-4"
            onClick={() => {
              setMobileOpen(false);
              handleNavClick("#contact");
            }}
            data-ocid="nav.primary_button"
          >
            REQUEST A QUOTE
          </button>
        </div>
      )}
    </>
  );
}

/* ============================================================
   HERO SECTION
   ============================================================ */
function HeroSection() {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      imgRef.current?.classList.add("loaded");
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="hero-section" aria-label="Hero">
      <div
        ref={imgRef}
        className="hero-image"
        aria-label="Luxury jewellery photography"
      />
      <div className="hero-overlay" />
      <div className="hero-glow" />

      <div
        className="relative z-10 px-10 md:px-16 lg:px-24 max-w-2xl"
        style={{ paddingTop: "100px" }}
      >
        {/* Gold decorative line */}
        <div
          className="reveal"
          style={{
            width: "48px",
            height: "1px",
            background: "linear-gradient(90deg, #9B7D33, #C9A646)",
            marginBottom: "20px",
          }}
        />

        {/* Label */}
        <p
          className="reveal reveal-delay-1 text-[10px] tracking-[0.25em] font-semibold mb-5"
          style={{
            color: "#C9A646",
            fontFamily: "Inter, sans-serif",
            textTransform: "uppercase",
          }}
        >
          Jewellery &amp; Product Photography
        </p>

        {/* H1 */}
        <h1
          className="reveal reveal-delay-2 font-serif uppercase text-white mb-4"
          style={{
            fontSize: "clamp(52px, 7vw, 88px)",
            lineHeight: 1.0,
            fontWeight: 700,
            letterSpacing: "0.06em",
          }}
        >
          GEM PICS
        </h1>

        {/* Subheading */}
        <p
          className="reveal reveal-delay-3 font-serif italic mb-6"
          style={{
            fontSize: "clamp(18px, 2.5vw, 26px)",
            color: "#D4B35A",
            fontWeight: 400,
          }}
        >
          Capturing Luxury. Defining Brilliance.
        </p>

        {/* Tagline */}
        <p
          className="reveal reveal-delay-4 mb-10"
          style={{
            fontSize: "15px",
            color: "#B8B8B8",
            lineHeight: 1.7,
            maxWidth: "420px",
          }}
        >
          Premium product and jewellery photography for discerning brands who
          refuse to compromise on quality.
        </p>

        {/* CTAs */}
        <div className="reveal reveal-delay-5 flex flex-wrap gap-4">
          <button
            type="button"
            className="btn-gold"
            onClick={() =>
              document
                .querySelector("#portfolio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="hero.primary_button"
          >
            VIEW OUR PORTFOLIO
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="hero.secondary_button"
          >
            CONTACT US
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT SECTION
   ============================================================ */
function AboutSection() {
  return (
    <section
      id="about"
      className="section"
      style={{
        background:
          "linear-gradient(135deg, #0D0D0D 0%, #111 50%, #0A0A0A 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <div className="reveal mb-8">
              <SectionLabel>About Us</SectionLabel>
            </div>
            <h2
              className="reveal reveal-delay-1 font-serif mb-6"
              style={{
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 700,
                color: "#F3F3F3",
                lineHeight: 1.15,
              }}
            >
              The Art of
              <br />
              <span style={{ color: "#C9A646" }}>Radiance</span>
            </h2>
            <p
              className="reveal reveal-delay-2 mb-6"
              style={{ color: "#B8B8B8", lineHeight: 1.75, fontSize: "15px" }}
            >
              At GEM Pics, we bring a singular obsession to every frame — the
              relentless pursuit of perfection. Based in Kolhapur, our studio
              specialises in high-fidelity jewellery and product photography
              that captures not just an object, but its soul.
            </p>
            <p
              className="reveal reveal-delay-3"
              style={{ color: "#B8B8B8", lineHeight: 1.75, fontSize: "15px" }}
            >
              Every diamond's fire, every watch's guilloché, every product's
              tactile story — rendered with the precision of a Swiss watchmaker
              and the eye of a fine-art photographer. Trusted by luxury brands
              that demand Cartier-level visual quality.
            </p>

            {/* Stats row */}
            <div
              className="reveal reveal-delay-4 grid grid-cols-3 gap-6 mt-10 pt-10"
              style={{ borderTop: "1px solid #2A2A2A" }}
            >
              {[
                { num: "500+", label: "Shoots Completed" },
                { num: "98%", label: "Client Satisfaction" },
                { num: "8+", label: "Years of Excellence" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="font-serif text-3xl font-bold"
                    style={{ color: "#C9A646" }}
                  >
                    {stat.num}
                  </div>
                  <div
                    className="text-[11px] tracking-widest mt-1"
                    style={{ color: "#B8B8B8", textTransform: "uppercase" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div className="reveal reveal-delay-2">
            <div className="about-image-wrap">
              <img
                src="/assets/generated/about-photographer.dim_800x600.jpg"
                alt="GEM Pics photographer at work in studio"
                className="w-full block"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SERVICES SECTION
   ============================================================ */
function ServicesSection() {
  return (
    <section
      id="services"
      className="section"
      style={{ background: "#0B0B0B" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="reveal text-center mb-16">
          <SectionLabel>Our Services</SectionLabel>
          <h2
            className="font-serif mt-6 mb-4"
            style={{
              fontSize: "clamp(30px, 3.5vw, 46px)",
              fontWeight: 700,
              color: "#F3F3F3",
            }}
          >
            What We Offer
          </h2>
          <div className="gold-divider" />
        </div>

        {/* 4-card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className={`service-card reveal reveal-delay-${i + 1}`}
                data-ocid={`services.card.${i + 1}`}
              >
                <div className="service-icon-wrap">
                  <Icon size={24} color="#0B0B0B" strokeWidth={1.5} />
                </div>
                <p
                  className="text-[10px] tracking-[0.2em] font-semibold mb-2"
                  style={{ color: "#9B7D33" }}
                >
                  {svc.number}
                </p>
                <h3
                  className="font-serif mb-3"
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#F3F3F3",
                    letterSpacing: "0.04em",
                    textAlign: "center",
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: "#B8B8B8",
                    lineHeight: 1.65,
                    textAlign: "center",
                  }}
                >
                  {svc.desc}
                </p>
                <Diamond
                  size={12}
                  className="service-divider"
                  style={{ color: "#C9A646" }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PORTFOLIO SECTION
   ============================================================ */
function PortfolioSection() {
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    if (lightbox) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightbox]);

  const closeLightbox = () => setLightbox(null);

  return (
    <>
      <section
        id="portfolio"
        className="section"
        style={{
          background: "linear-gradient(135deg, #0D0D0D, #111 60%, #0D0D0D)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <div className="reveal text-center mb-14">
            <SectionLabel>Portfolio</SectionLabel>
            <h2
              className="font-serif mt-6 mb-4"
              style={{
                fontSize: "clamp(30px, 3.5vw, 46px)",
                fontWeight: 700,
                color: "#F3F3F3",
              }}
            >
              Portfolio Gallery
            </h2>
            <div className="gold-divider" />
            <p
              className="mt-6 text-sm"
              style={{
                color: "#B8B8B8",
                maxWidth: "480px",
                margin: "16px auto 0",
              }}
            >
              A selection of our finest work — each image a testament to light,
              precision, and artistry.
            </p>
          </div>

          {/* Gallery row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {GALLERY.map((item, i) => (
              <div
                key={item.caption}
                className={`reveal reveal-delay-${i + 1}`}
                data-ocid={`portfolio.item.${i + 1}`}
              >
                <button
                  type="button"
                  className="gallery-item w-full"
                  onClick={() => setLightbox(item)}
                  aria-label={`View ${item.caption}`}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    display: "block",
                    width: "100%",
                  }}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </button>
                <p
                  className="text-center mt-3 text-[10px] tracking-[0.18em]"
                  style={{
                    color: "#B8B8B8",
                    fontFamily: "Inter, sans-serif",
                    textTransform: "uppercase",
                  }}
                >
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="lightbox-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeLightbox();
          }}
          aria-modal="true"
          aria-label="Image lightbox"
          data-ocid="portfolio.dialog"
        >
          <div className="lightbox-content">
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              data-ocid="portfolio.close_button"
            >
              <X size={24} />
            </button>
            <img src={lightbox.src} alt={lightbox.alt} />
            <p
              className="text-center mt-4 text-[11px] tracking-[0.2em]"
              style={{ color: "#C9A646", textTransform: "uppercase" }}
            >
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

/* ============================================================
   WHY CHOOSE US + CONTACT SECTION
   ============================================================ */
function WhyChooseAndContact() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="section" style={{ background: "#0B0B0B" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — Why Choose Us */}
          <div>
            <div className="reveal mb-8">
              <SectionLabel>Why Choose Us</SectionLabel>
            </div>
            <h2
              className="reveal reveal-delay-1 font-serif mb-10"
              style={{
                fontSize: "clamp(28px, 3.5vw, 44px)",
                fontWeight: 700,
                color: "#F3F3F3",
                lineHeight: 1.15,
              }}
            >
              UNCOMPROMISING
              <br />
              <span style={{ color: "#C9A646" }}>PRECISION</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-8">
              {FEATURES.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className={`feature-item reveal reveal-delay-${i + 1}`}
                  >
                    <div className="feature-icon">
                      <Icon size={16} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4
                        className="font-serif mb-1"
                        style={{
                          fontSize: "15px",
                          fontWeight: 700,
                          color: "#F3F3F3",
                        }}
                      >
                        {feat.title}
                      </h4>
                      <p
                        className="text-sm"
                        style={{ color: "#B8B8B8", lineHeight: 1.6 }}
                      >
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="reveal reveal-delay-2">
            <div className="contact-card" data-ocid="contact.card">
              <h3
                className="font-serif mb-2"
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#F3F3F3",
                  letterSpacing: "0.06em",
                }}
              >
                GET IN TOUCH
              </h3>
              <div
                style={{
                  width: "40px",
                  height: "1px",
                  background: "linear-gradient(90deg, #9B7D33, #C9A646)",
                  marginBottom: "28px",
                }}
              />

              {submitted ? (
                <div
                  className="text-center py-12"
                  style={{ color: "#C9A646" }}
                  data-ocid="contact.success_state"
                >
                  <Diamond
                    size={32}
                    className="mx-auto mb-4"
                    style={{ color: "#C9A646" }}
                  />
                  <p className="font-serif text-xl mb-2">Thank You</p>
                  <p className="text-sm" style={{ color: "#B8B8B8" }}>
                    Your inquiry has been received. We will be in touch within
                    24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Name + Email row */}
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] tracking-widest mb-2"
                        style={{
                          color: "#B8B8B8",
                          textTransform: "uppercase",
                        }}
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className="gem-input"
                        placeholder="Riya Sharma"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        required
                        data-ocid="contact.input"
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] tracking-widest mb-2"
                        style={{
                          color: "#B8B8B8",
                          textTransform: "uppercase",
                        }}
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className="gem-input"
                        placeholder="you@brand.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        required
                        data-ocid="contact.input"
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] tracking-widest mb-2"
                      style={{
                        color: "#B8B8B8",
                        textTransform: "uppercase",
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      className="gem-input gem-textarea"
                      placeholder="Tell us about your project, timeline, and requirements..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      required
                      data-ocid="contact.textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold w-full"
                    disabled={submitting}
                    data-ocid="contact.submit_button"
                  >
                    {submitting ? "SENDING..." : "SEND INQUIRY"}
                  </button>
                </form>
              )}

              {/* Contact details */}
              <div
                className="mt-8 pt-6"
                style={{ borderTop: "1px solid #2A2A2A" }}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <Phone
                      size={14}
                      style={{ color: "#C9A646", flexShrink: 0 }}
                    />
                    <span className="text-sm" style={{ color: "#B8B8B8" }}>
                      9326450943 &nbsp;/&nbsp; 9421400943
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail
                      size={14}
                      style={{ color: "#C9A646", flexShrink: 0 }}
                    />
                    <a
                      href="mailto:samtomboy1103@gmail.com"
                      className="text-sm transition-colors"
                      style={{ color: "#B8B8B8", textDecoration: "none" }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.color = "#C9A646";
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.color = "#B8B8B8";
                      }}
                    >
                      samtomboy1103@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="gem-footer">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-12 mb-12">
          {/* Logo + tagline */}
          <div>
            <div
              className="font-serif text-2xl font-bold mb-3 tracking-widest"
              style={{ color: "#F3F3F3" }}
            >
              GEM Pics
            </div>
            <p
              className="text-sm mb-6"
              style={{ color: "#B8B8B8", lineHeight: 1.65 }}
            >
              Jewellery &amp; Product Photography &amp; Editing.
              <br />
              Precision. Elegance. Brilliance.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                style={{ color: "#B8B8B8" }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#C9A646";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "#B8B8B8";
                }}
                data-ocid="footer.link"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                style={{ color: "#B8B8B8" }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#C9A646";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "#B8B8B8";
                }}
                data-ocid="footer.link"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h4
              className="text-[10px] tracking-[0.25em] font-semibold mb-5"
              style={{ color: "#C9A646", textTransform: "uppercase" }}
            >
              Navigation
            </h4>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "About", href: "#about" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm transition-colors"
                  style={{ color: "#B8B8B8", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#C9A646";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "#B8B8B8";
                  }}
                  data-ocid="footer.link"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h4
              className="text-[10px] tracking-[0.25em] font-semibold mb-5"
              style={{ color: "#C9A646", textTransform: "uppercase" }}
            >
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <Phone
                  size={14}
                  style={{ color: "#C9A646", flexShrink: 0, marginTop: 2 }}
                />
                <div className="text-sm" style={{ color: "#B8B8B8" }}>
                  9326450943
                  <br />
                  9421400943
                </div>
              </div>
              <div className="flex gap-3">
                <Mail
                  size={14}
                  style={{ color: "#C9A646", flexShrink: 0, marginTop: 2 }}
                />
                <a
                  href="mailto:samtomboy1103@gmail.com"
                  className="text-sm"
                  style={{ color: "#B8B8B8", textDecoration: "none" }}
                >
                  samtomboy1103@gmail.com
                </a>
              </div>
              <div className="flex gap-3">
                <MapPin
                  size={14}
                  style={{ color: "#C9A646", flexShrink: 0, marginTop: 2 }}
                />
                <address
                  className="text-sm not-italic"
                  style={{ color: "#B8B8B8", lineHeight: 1.6 }}
                >
                  Near Ambabai Tempal, Purv Kaman,
                  <br />
                  Ap-Hupari, Pin-416203,
                  <br />
                  Kolhapur, India
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px]"
          style={{ borderTop: "1px solid #1E1E1E", color: "#666" }}
        >
          <p>
            © {year} GEM Pics. All rights reserved. | Near Ambabai Tempal, Purv
            Kaman, Ap-Hupari, Pin-416203, KOLHAPUR, India
          </p>
          <p>
            Built with <span style={{ color: "#C9A646" }}>♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#B8B8B8", textDecoration: "none" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */
export default function App() {
  useScrollReveal();

  return (
    <div style={{ background: "#0B0B0B", minHeight: "100vh" }}>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <WhyChooseAndContact />
      </main>
      <Footer />
    </div>
  );
}

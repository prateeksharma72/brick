"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, Check, Menu, X } from "lucide-react";
import { CustomCursor } from "@/components/CustomCursor";
import { FrameSequenceCanvas } from "@/components/FrameSequenceCanvas";
import { LoadingScreen } from "@/components/LoadingScreen";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RainbowButton } from "@/components/magic/RainbowButton";
import Text3DFlip from "@/components/magic/Text3DFlip";

const navItems = [
  ["Home", "#sequence-stage"],
  ["About", "#about"],
  ["Manufacturing", "#manufacturing"],
  ["Products", "#products"],
  ["Projects", "#projects"],
  ["Infrastructure", "#infrastructure"],
  ["Contact", "#contact"]
];

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function assetPath(src: string) {
  if (!BASE_PATH || !src.startsWith("/")) return src;
  return `${BASE_PATH}${src}`;
}

const products = [
  {
    name: "Clay Bricks",
    image: "/frames/frame_0048.webp",
    copy: "Warm terracotta masonry with natural texture, clean geometry and kiln-fired strength.",
    specs: ["230 x 110 x 75 mm", "10-12 MPa", "Natural terracotta", "Kiln fired"]
  },
  {
    name: "Fly Ash Bricks",
    image: "/frames/frame_0076.webp",
    copy: "A refined grey masonry unit for commercial projects, clean elevations and faster site rhythm.",
    specs: ["230 x 110 x 70 mm", "8-10 MPa", "Smooth ash finish", "Hydraulic pressed"]
  },
  {
    name: "Solid Bricks",
    image: "/frames/frame_0108.webp",
    copy: "Dense load-bearing units for walls that need dependable mass, proportion and consistency.",
    specs: ["Custom batches", "High density", "Low breakage", "Load focused"]
  },
  {
    name: "Hollow Bricks",
    image: "/frames/frame_0140.webp",
    copy: "Lighter units for efficient construction, cleaner handling and improved thermal performance.",
    specs: ["Lightweight body", "Thermal comfort", "Easy handling", "Low mortar use"]
  },
  {
    name: "Paver Blocks",
    image: "/frames/frame_0198.webp",
    copy: "Anti-skid surfaces for landscapes, driveways, campuses and public circulation.",
    specs: ["60 mm / 80 mm", "M35-M50", "Matte surface", "Vibro-compressed"]
  },
  {
    name: "Engineering Bricks",
    image: "/frames/frame_0224.webp",
    copy: "High-strength precision units for demanding structural, civil and infrastructure applications.",
    specs: ["High compressive strength", "Low absorption", "Sharp edges", "Project tested"]
  }
];

const services = [
  {
    label: "Reliable Supply",
    title: "Production planned around live site schedules.",
    copy: "We coordinate batch volume, stacking, loading and dispatch so masonry work keeps moving without costly pauses.",
    image: "/frames/frame_0228.webp"
  },
  {
    label: "Quality Assurance",
    title: "Material confidence, tested before it reaches the wall.",
    copy: "Inspection routines check shape, surface, strength and breakage tolerance across every significant batch.",
    image: "/frames/frame_0168.webp"
  },
  {
    label: "Architectural Finish",
    title: "Textures and proportions selected for refined elevations.",
    copy: "From exposed brickwork to utility masonry, each product is matched to the visual and structural intent.",
    image: "/frames/frame_0128.webp"
  }
];

const stats = [
  ["25+", "Years"],
  ["500+", "Projects"],
  ["250M+", "Bricks Produced"],
  ["100%", "Quality Commitment"]
];

const processSteps = [
  ["Select", "Premium clay is graded for strength, tone and consistency."],
  ["Prepare", "Moisture, texture and mix are balanced before shaping."],
  ["Mould", "Clean edges and dimensions are pressed with repeatable accuracy."],
  ["Dry", "Controlled drying stabilizes the form before kiln firing."],
  ["Fire", "Heat transforms raw clay into lasting structural strength."],
  ["Inspect", "Surface, soundness and tolerance are checked batch by batch."],
  ["Dispatch", "Stacking and loading are planned for safer site delivery."]
];

const infrastructure = [
  ["Factory", "/frames/frame_0064.webp"],
  ["Kiln", "/frames/frame_0136.webp"],
  ["Laboratory", "/frames/frame_0164.webp"],
  ["Warehouse", "/frames/frame_0204.webp"],
  ["Transport Fleet", "/frames/frame_0234.webp"]
];

const gallery = [
  "/frames/frame_0024.webp",
  "/frames/frame_0064.webp",
  "/frames/frame_0104.webp",
  "/frames/frame_0144.webp",
  "/frames/frame_0184.webp",
  "/frames/frame_0234.webp"
];

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
  const [pastHero, setPastHero] = useState(false);
  const finalMode = progress > 0.985 || pastHero;

  useEffect(() => {
    const onScroll = () => {
      const stage = document.getElementById("sequence-stage");
      if (!stage) return;
      setPastHero(window.scrollY > stage.offsetTop + stage.offsetHeight - window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.18, rootMargin: "-7% 0px -12% 0px" }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("loading");
    window.setTimeout(() => setFormState("success"), 850);
  }

  return (
    <main className="editorial-site">
      <LoadingScreen />
      <SmoothScroll />
      <CustomCursor />
      <EditorialNav finalMode={finalMode} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <section id="sequence-stage" className="sequence-stage">
        <FrameSequenceCanvas onProgress={setProgress} />
        <div className={`video-cinema-overlay ${finalMode ? "video-cinema-overlay-final" : ""}`} />

        <div className={`sequence-brand-lockup ${finalMode ? "sequence-brand-lockup-hidden" : ""}`}>
          <h1><span>Legacy</span> Kiln</h1>
        </div>
      </section>

      <section className="post-video-hero">
        <div className="white-transition-glow" />
        <div className="offwhite-rise" />
        <div className="post-hero-panels" data-reveal="up">
          <article className="cutout-panel cutout-panel-large">
            <p>Legacy</p>
            <h2>Building<br />Tomorrow&apos;s<br />Foundations.</h2>
            <a href="#contact" className="pill-link">
              Start a Project <ArrowUpRight size={18} />
            </a>
          </article>
        </div>
      </section>

      <div className="editorial-content">
        <AboutSection />
        <ManufacturingSection />
        <ProductsSection />
        <StrengthSection />
        <ServicesSection />
        <InfrastructureSection />
        <ProjectsSection />
        <CertificationsSection />
        <TestimonialsSection />
        <ContactSection formState={formState} submitForm={submitForm} />
        <Footer />
      </div>
    </main>
  );
}

function EditorialNav({
  finalMode,
  menuOpen,
  setMenuOpen
}: {
  finalMode: boolean;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  return (
    <>
      <header className="editorial-nav-wrap">
        <nav className={`editorial-nav ${finalMode ? "editorial-nav-light" : ""}`}>
          <a href="#sequence-stage" className="editorial-logo">Legacy Kiln</a>
          <div className="editorial-links">
            {navItems.map(([label, href]) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </div>
          <a href="#contact" className="nav-quote">
            Get Quote <ArrowUpRight size={15} />
          </a>
          <button className="nav-menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Menu size={18} />
          </button>
        </nav>
      </header>
      <div className={`editorial-mobile-menu ${menuOpen ? "editorial-mobile-menu-open" : ""}`}>
        <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
          <X size={20} />
        </button>
        {navItems.map(([label, href], index) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)} style={{ transitionDelay: `${index * 45}ms` }}>
            {label}
          </a>
        ))}
      </div>
    </>
  );
}

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: string }) {
  return (
    <div className="section-title" data-reveal="up">
      <p>{eyebrow}</p>
      <h2>
        <Text3DFlip rotateDirection="top" staggerDuration={0.025}>
          {children}
        </Text3DFlip>
      </h2>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="editorial-section about-editorial">
      <SectionTitle eyebrow="About">A quiet standard for stronger architecture.</SectionTitle>
      <div className="about-copy" data-reveal="right">
        <p>
          We manufacture bricks with restraint, precision and patience. The result is a material that disappears into
          walls but remains present in strength, proportion and trust.
        </p>
        <p>
          Our work sits between industrial discipline and architectural feeling: earth selected carefully, shaped
          cleanly, fired completely and delivered responsibly.
        </p>
      </div>
      <div className="about-timeline" data-reveal="left">
        {["Selection", "Moulding", "Firing", "Delivery"].map((item, index) => (
          <span key={item}><i>{String(index + 1).padStart(2, "0")}</i>{item}</span>
        ))}
      </div>
    </section>
  );
}

function ManufacturingSection() {
  return (
    <section id="manufacturing" className="editorial-section manufacturing-editorial">
      <div>
        <SectionTitle eyebrow="Manufacturing Excellence">Earth shaped through a measured process.</SectionTitle>
      </div>
      <div className="process-strip" data-reveal="right">
        {processSteps.map(([step, copy], index) => (
          <article key={step} className="process-card">
            <span className="process-index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p>{step}</p>
              <small>{copy}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProductsSection() {
  return (
    <section id="products" className="editorial-section">
      <SectionTitle eyebrow="Products">Material, proportion and purpose.</SectionTitle>
      <div className="product-editorial-list">
        {products.map((product, index) => (
          <article
            key={product.name}
            className={`product-editorial ${index % 2 ? "product-editorial-reverse" : ""}`}
            data-reveal={index % 2 ? "right" : "left"}
          >
            <div className="product-photo">
              <Image src={assetPath(product.image)} alt={product.name} fill sizes="(min-width: 900px) 46vw, 100vw" />
            </div>
            <div className="product-copy">
              <p>{String(index + 1).padStart(2, "0")}</p>
              <h3>{product.name}</h3>
              <span>{product.copy}</span>
              <ul>
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StrengthSection() {
  return (
    <section className="editorial-section strength-editorial">
      <SectionTitle eyebrow="Our Strength">Numbers with a foundation.</SectionTitle>
      <div className="strength-row" data-reveal="up">
        {stats.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
            <i />
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="editorial-section services-editorial">
      <SectionTitle eyebrow="Why Choose Us">Built around the rhythm of real sites.</SectionTitle>
      {services.map((service, index) => (
        <article
          key={service.label}
          className={`service-row ${index % 2 ? "service-row-reverse" : ""}`}
          data-reveal={index % 2 ? "right" : "left"}
        >
          <div className="service-image">
            <Image src={assetPath(service.image)} alt={service.label} fill sizes="(min-width: 900px) 44vw, 100vw" />
          </div>
          <div className="service-copy">
            <p>{service.label}</p>
            <h3>{service.title}</h3>
            <span>{service.copy}</span>
          </div>
        </article>
      ))}
    </section>
  );
}

function InfrastructureSection() {
  return (
    <section id="infrastructure" className="editorial-section infrastructure-editorial">
      <SectionTitle eyebrow="Infrastructure">A complete production environment, composed with care.</SectionTitle>
      <div className="infrastructure-board" data-reveal="up">
        {infrastructure.map(([label, image], index) => (
          <figure key={label} className={index === 0 ? "wide" : ""}>
            <Image src={assetPath(image)} alt={label} fill sizes="(min-width: 900px) 36vw, 100vw" />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="editorial-section projects-editorial">
      <SectionTitle eyebrow="Projects">Masonry in light, shadow and scale.</SectionTitle>
      <div className="masonry-editorial" data-reveal="up">
        {gallery.map((image, index) => (
          <figure key={image} className={index % 3 === 0 ? "tall" : ""}>
            <Image src={assetPath(image)} alt={`Project ${index + 1}`} fill sizes="(min-width: 900px) 33vw, 100vw" />
          </figure>
        ))}
      </div>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section className="editorial-section certifications-editorial">
      <SectionTitle eyebrow="Certifications">Documented discipline, not decorative claims.</SectionTitle>
      <div className="certificate-row" data-reveal="left">
        {["Compressive Strength", "Water Absorption", "Dimensional Accuracy"].map((item) => (
          <article key={item}>
            <p>Certified</p>
            <h3>{item}</h3>
            <span>Batch verified for architectural and structural confidence.</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="editorial-section testimonials-editorial" data-reveal="right">
      <p>Testimonials</p>
      <blockquote>
        &ldquo;Their brickwork has the rare combination of visual warmth and site reliability. The finish feels designed,
        not merely supplied.&rdquo;
      </blockquote>
      <span>Principal Architect, Studio Northline</span>
    </section>
  );
}

function ContactSection({
  formState,
  submitForm
}: {
  formState: "idle" | "loading" | "success";
  submitForm: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section id="contact" className="editorial-section contact-editorial">
      <div data-reveal="left">
        <p>Contact</p>
        <h2>Let&apos;s build with intention.</h2>
        <span>Office: Industrial Road, Premium Brick Kiln Yard</span>
        <span>Phone: +91 98765 43210</span>
        <span>Email: sales@legacykiln.example</span>
        <span>Map: Visit our manufacturing campus by appointment.</span>
      </div>
      <form onSubmit={submitForm} data-reveal="right" className="contact-form">
        <div className="form-kicker">
          <span>Quote Request</span>
          <i />
        </div>
        {["Full Name", "Phone Number", "Email", "City"].map((field) => (
          <label key={field}>
            <input required placeholder=" " type={field === "Email" ? "email" : "text"} />
            <span>{field}</span>
          </label>
        ))}
        <label>
          <textarea required placeholder=" " />
          <span>Project Requirement</span>
        </label>
        <RainbowButton type="submit">
          {formState === "success" ? (
            <>
              Sent <Check size={16} />
            </>
          ) : formState === "loading" ? (
            "Sending..."
          ) : (
            <>
              Get Quote <ArrowUpRight size={16} />
            </>
          )}
        </RainbowButton>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="editorial-footer">
      <a href="#sequence-stage">Legacy Kiln</a>
      <nav>
        {navItems.slice(1).map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </nav>
      <p>(c) 2026 Legacy Kiln. From Earth to Legacy.</p>
    </footer>
  );
}

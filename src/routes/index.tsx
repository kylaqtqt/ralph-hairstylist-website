import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-salon.jpg";
import portraitImg from "@/assets/about-portrait.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import portfolio7 from "@/assets/portfolio-7.jpg";
import portfolio8 from "@/assets/portfolio-8.jpg";
import portfolio9 from "@/assets/portfolio-9.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

const SERVICES = [
  { title: "Hair Coloring", desc: "Expert color transformations using professional techniques tailored to every client." },
  { title: "Balayage & Highlights", desc: "Natural dimension and premium blended color that grows out beautifully." },
  { title: "Color Correction", desc: "Correct unwanted tones and restore balance while protecting hair health." },
  { title: "Fashion Colors", desc: "Creative vibrant shades and customized looks for the bold and expressive." },
  { title: "Women's Haircut", desc: "Modern layered, bob, butterfly, wolf cut, Korean inspired cuts and more." },
  { title: "Hair Consultation", desc: "Personalized recommendations based on face shape, lifestyle and hair condition." },
];

const TIMELINE = [
  { year: "2013", title: "Started Professional Hairstyling Career", desc: "Began the journey mastering fundamentals of cutting and styling." },
  { year: "2016", title: "Specialized in Hair Coloring Techniques", desc: "Focused on advanced coloring, balayage, and color theory." },
  { year: "2019", title: "Senior Hairstylist", desc: "Promoted to senior role leading transformations and mentoring stylists." },
  { year: "2025", title: "Private Appointments & Collaborations", desc: "Currently creating transformations at Bulls and Beards while expanding through private appointments and personalized home services for clients seeking convenience." },
];

const PORTFOLIO_CATS = ["Before / After", "Hair Coloring", "Balayage", "Highlights", "Fashion Colors", "Haircut Transformations"];

const CERTIFICATES = [
  "Professional Hair Coloring Certification",
  "Advanced Hair Color Techniques",
  "Professional Hair Cutting Certification",
  "Creative Hair Design Workshop",
  "Salon Safety & Sanitation Training",
  "Color Mixing & Formulation",
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useCounter(target: number, start: boolean, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return n;
}

function Loader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1400);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background animate-fade-in-slow">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-24 w-24">
          <div className="absolute inset-0 rounded-full border-[3px] border-[color:var(--gold)]/30" />
          <div className="absolute inset-0 rounded-full border-[3px] border-t-[color:var(--gold)] border-r-transparent border-b-transparent border-l-transparent animate-spin" style={{ animationDuration: "1.4s" }} />
          <div className="absolute inset-0 flex items-center justify-center rounded-full">
            <img
              src="/favicon.ico"
              alt="Ralph Lago logo"
              className="h-16 w-16 rounded-full object-cover"
            />
          </div>
        </div>
        <div className="text-center">
          <div className="font-display text-3xl gold-text tracking-widest">RALPH LAGO</div>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#home" className="group flex items-center gap-3">
          <img
            src="/favicon.ico"
            alt="Ralph Lago logo"
            className="h-9 w-9 shrink-0 rounded-full border border-[color:var(--gold)]/40 object-cover"
          />
          <span className="hidden sm:block">
            <span className="block font-display text-lg tracking-widest text-foreground">RALPH LAGO</span>
            <span className="block text-[9px] uppercase tracking-[0.4em] text-muted-foreground"> Hair Stylist</span>
          </span>
        </a>
        <ul className="hidden lg:flex items-center gap-9 text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="relative transition-colors hover:text-[color:var(--gold)]">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[color:var(--gold)]/50 px-5 py-2.5 text-[11px] uppercase tracking-[0.28em] text-foreground transition-all hover:bg-[color:var(--gold)] hover:text-background"
        >
          Book
        </a>
        <button
          aria-label="Menu"
          className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-[color:var(--gold)]/40 text-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute inset-x-0 top-0 h-px bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>
      {open && (
        <div className="lg:hidden mx-4 mt-3 glass rounded-2xl p-6 animate-fade-in-slow">
          <ul className="flex flex-col gap-4 text-sm uppercase tracking-[0.28em] text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-1 hover:text-[color:var(--gold)]">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury salon interior with warm golden lighting"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,transparent_0%,var(--background)_75%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-32 pb-20">
        <div className="reveal max-w-4xl">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-16 bg-[color:var(--gold)]" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-[color:var(--gold)]">
              Professional Hair Stylist
            </span>
          </div>
          <h1 className="font-display text-5xl leading-[0.95] tracking-tight text-foreground sm:text-7xl lg:text-[8.5rem]">
            Transforming
            <br />
            Hair Into
            <br />
            <span className="gold-text italic">Confidence.</span>
          </h1>
          <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Professional Hair Stylist with over 12 years of experience creating modern color
            transformations, precision haircuts, and personalized beauty experiences.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-3 rounded-full bg-[color:var(--gold)] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-background transition-all hover:bg-[color:var(--gold-soft)]"
            >
              View Portfolio
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-[color:var(--gold)]/50 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-foreground transition-all hover:bg-[color:var(--gold)]/10"
            >
              Book Consultation
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
          <span>Scroll</span>
          <span className="block h-10 w-px bg-gradient-to-b from-[color:var(--gold)] to-transparent" />
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, suffix, label, sub, start }: { value: number; suffix?: string; label: string; sub?: string; start: boolean }) {
  const n = useCounter(value, start);
  return (
    <div className="reveal glass rounded-2xl p-8">
      <div className="font-display text-6xl gold-text">
        {n}
        {suffix}
      </div>
      <div className="mt-3 h-px w-10 bg-[color:var(--gold)]/60" />
      <div className="mt-3 text-sm uppercase tracking-[0.25em] text-foreground">{label}</div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="About" title="Mastering the Art of" italic="Hair Color" />

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="reveal relative">
            <div className="absolute -inset-4 rounded-3xl bg-[color:var(--gold)]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl gold-border">
              <img
                src={portraitImg}
                alt="Ralph Lago portrait"
                loading="lazy"
                width={1024}
                height={1280}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="reveal space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              <span className="gold-text font-display text-2xl">Ralph Lago</span> is a professional
              hairstylist specializing in premium hair coloring, balayage, highlights, color correction,
              fashion colors, and modern hair transformations.
            </p>
            <p>
              With over 12 years of industry experience, she has helped hundreds of clients achieve
              healthy, vibrant, and customized hair colors while maintaining hair integrity.
            </p>
            <p>
              Known for attention to detail, creativity, and personalized consultations, Ralph
              continuously keeps up with modern coloring techniques and beauty trends.
            </p>
            <div className="pt-6">
              <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--gold)]">Signature</div>
              <div className="mt-2 font-display text-3xl italic text-foreground">Ralph Lago</div>
            </div>
          </div>
        </div>

        <div ref={ref} className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard start={inView} value={12} suffix="+" label="Years Experience" />
          <StatCard start={inView} value={500} suffix="+" label="Color Transformations" sub="Hair Coloring Specialist" />
          <StatCard start={inView} value={300} suffix="+" label="Precision Haircuts" />
          <StatCard start={inView} value={100} suffix="%" label="Client Satisfaction" />
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, italic }: { eyebrow: string; title: string; italic?: string }) {
  return (
    <div className="reveal">
      <div className="flex items-center gap-4">
        <span className="h-px w-12 bg-[color:var(--gold)]" />
        <span className="text-[10px] uppercase tracking-[0.5em] text-[color:var(--gold)]">{eyebrow}</span>
      </div>
      <h2 className="mt-6 font-display text-5xl leading-[1] text-foreground sm:text-6xl lg:text-7xl">
        {title}
        {italic && (
          <>
            <br />
            <span className="italic gold-text">{italic}</span>
          </>
        )}
      </h2>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Services" title="Signature" italic="Experiences" />

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl gold-border bg-[color:var(--gold)]/20 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="reveal group relative bg-background/95 p-10 transition-colors hover:bg-card"
            >
              <div className="font-display text-5xl text-[color:var(--gold)]/25 transition-colors group-hover:text-[color:var(--gold)]/70">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-3xl text-foreground">{s.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <div className="mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-[color:var(--gold)] opacity-0 transition-opacity group-hover:opacity-100">
                Inquire
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Experience" title="A Journey Of" italic="Mastery" />

        <div className="relative mt-20 pl-6 md:pl-0">
          <div className="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[color:var(--gold)]/60 to-transparent md:left-1/2 md:-translate-x-1/2" />
          <ol className="space-y-16">
            {TIMELINE.map((t, i) => (
              <li key={t.year} className={`reveal relative md:grid md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:col-start-2" : ""}`}>
                <div className={`${i % 2 ? "md:text-left" : "md:text-right"}`}>
                  <div className="font-display text-6xl gold-text lg:text-7xl">{t.year}</div>
                </div>
                <div className={`mt-3 md:mt-2 ${i % 2 ? "" : "md:col-start-2"}`}>
                  <div className="glass rounded-2xl p-7">
                    <h3 className="font-display text-2xl text-foreground">{t.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                  </div>
                </div>
                <span className="absolute left-2 top-6 -translate-x-1/2 grid h-3 w-3 place-items-center rounded-full bg-[color:var(--gold)] ring-4 ring-background md:left-1/2" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const PORTFOLIO_ITEMS = [
  { img: portfolio3, cat: "Before / After", title: "Balayage Perfection", tall: true },
  { img: portfolio1, cat: "Hair Coloring", title: "Chocolate Elegance" },
  { img: portfolio2, cat: "Balayage", title: "Platinum Blonde" },
  { img: portfolio4, cat: "Fashion Colors", title: "Rose Gold Waves" },
  { img: portfolio5, cat: "Haircut Transformations", title: "Modern Bob" },
  { img: portfolio8, cat: "Before / After", title: "Copper Glow", tall: true },
  { img: portfolio6, cat: "Highlights", title: "Ash Blonde" },
  { img: portfolio7, cat: "Fashion Colors", title: "Burgundy Luxe" },
  { img: portfolio9, cat: "Highlights", title: "Golden Beach Waves" },
];

function Portfolio({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <section id="portfolio" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Portfolio" title="Selected" italic="Transformations" />

        <div className="mt-12 flex flex-wrap gap-3">
          {PORTFOLIO_CATS.map((c) => (
            <span
              key={c}
              className="rounded-full border border-[color:var(--gold)]/30 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {PORTFOLIO_ITEMS.map((it, i) => (
            <button
              key={i}
              onClick={() => onOpen(i)}
              className={`reveal group relative overflow-hidden rounded-2xl gold-border bg-card ${
                it.tall ? "row-span-2 aspect-[3/5]" : "aspect-[4/5]"
              }`}
            >
              <img
                src={it.img}
                alt={`${it.title} — ${it.cat}`}
                loading="lazy"
                width={800}
                height={it.tall ? 1200 : 1008}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 flex items-end p-5">
                <div className="w-full">
                  <div className="text-[9px] uppercase tracking-[0.35em] text-[color:var(--gold)]">
                    {it.cat}
                  </div>
                  <div className="mt-1 font-display text-xl text-foreground">{it.title}</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-[color:var(--gold)]/0 transition-colors group-hover:bg-[color:var(--gold)]/10" />
              <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-background/60 backdrop-blur-md text-[color:var(--gold)] opacity-0 transition-opacity group-hover:opacity-100">
                ⤢
              </div>
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground"></p>
      </div>
    </section>
  );
}

function Lightbox({ index, onClose }: { index: number | null; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (index === null) return null;
  const item = PORTFOLIO_ITEMS[index];
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 backdrop-blur-xl p-6 animate-fade-in-slow" onClick={onClose}>
      <button className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-[color:var(--gold)]/40 text-[color:var(--gold)]" onClick={onClose}>
        ✕
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-2xl overflow-hidden rounded-3xl gold-border bg-card ${
          item.tall ? "aspect-[3/5]" : "aspect-[4/5]"
        }`}
      >
        <img
          src={item.img}
          alt={`${item.title} — ${item.cat}`}
          width={800}
          height={item.tall ? 1200 : 1008}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 flex items-end p-8">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-[color:var(--gold)]">
              {item.cat}
            </div>
            <div className="mt-2 font-display text-4xl text-foreground">{item.title}</div>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">Click anywhere outside to close.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Certificates() {
  return (
    <section id="certificates" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Certificates" title="Trained &" italic="Certified" />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((c, i) => (
            <div key={c} className="reveal group relative overflow-hidden rounded-2xl gold-border bg-card p-8">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[color:var(--gold)]/10 blur-2xl transition-all group-hover:bg-[color:var(--gold)]/25" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-full border border-[color:var(--gold)]/50">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-[color:var(--gold)]" fill="none" strokeWidth="1.4">
                    <circle cx="12" cy="9" r="5.5" />
                    <path d="M8 13.5 6.5 21l5.5-3 5.5 3-1.5-7.5" />
                  </svg>
                </div>
                <div className="mt-8 text-[10px] uppercase tracking-[0.35em] text-[color:var(--gold)]">
                  Certificate No. {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug text-foreground">{c}</h3>
                <div className="mt-6 flex items-center justify-between border-t border-[color:var(--gold)]/20 pt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  <span>Issued</span>
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Contact" title="Let's Create" italic="Something Beautiful." />

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <ContactCard
            label="Instagram"
            value="@ralph_haircuts"
            cta="Open Instagram"
            href="https://instagram.com/ralph_haircuts"
            icon={
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.4" className="h-6 w-6 stroke-[color:var(--gold)]">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            }
          />
          <ContactCard
            label="WhatsApp"
            value="+971 55 182 0349"
            cta="Chat on WhatsApp"
            href="https://wa.me/971551820349"
            icon={
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.4" className="h-6 w-6 stroke-[color:var(--gold)]">
                <path d="M4 20l1.6-4.5A8 8 0 1 1 9 20l-5 0z" />
                <path d="M8.5 9.5c.3 2.5 2.5 4.7 5 5l1.4-1.2 2.1 1a.5.5 0 0 1 .3.5c-.2 1.4-1.5 2.2-3 2-3.5-.5-6.6-3.6-7-7-.2-1.5.6-2.8 2-3a.5.5 0 0 1 .5.3l1 2.1L8.5 9.5z" />
              </svg>
            }
          />
          <ContactCard
            label="Facebook"
            value="Ralph Lago"
            cta="Visit Facebook"
            href="https://www.facebook.com/ralphlago2026"
            icon={
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.4" className="h-6 w-6 stroke-[color:var(--gold)]">
                <path d="M13.5 21v-7h2.3l.3-2.7h-2.6V4.5c0-.8.2-1.3 1.4-1.3H16V1c-.2 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H7.8V14h2.1v7h3.6Z" />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}

function ContactCard({ label, value, cta, href, icon }: { label: string; value: string; cta: string; href: string; icon: React.ReactNode }) {
  return (
    <div className="reveal glass group flex flex-col rounded-2xl p-8">
      <div className="grid h-14 w-14 place-items-center rounded-full border border-[color:var(--gold)]/40">{icon}</div>
      <div className="mt-8 text-[10px] uppercase tracking-[0.35em] text-[color:var(--gold)]">{label}</div>
      <div className="mt-2 font-display text-2xl break-words text-foreground">{value}</div>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--gold)]/50 py-3 text-[10px] uppercase tracking-[0.3em] transition-all hover:bg-[color:var(--gold)] hover:text-background"
      >
        {cta} <span>→</span>
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-[color:var(--gold)]/20 py-16">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="mx-auto max-w-2xl font-display text-2xl italic leading-relaxed text-foreground sm:text-3xl">
          "Every color tells a story. Every transformation builds confidence."
        </p>
        <div className="mx-auto mt-10 hairline w-40" />
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="font-display text-lg tracking-widest gold-text">RALPH LAGO</div>
          <div className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
            © {new Date().getFullYear()} Ralph Lago — All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingBook() {
  return (
    <a
      href="#contact"
      className="fixed bottom-6 right-6 z-40 hidden sm:inline-flex items-center gap-2 rounded-full bg-[color:var(--gold)] px-6 py-4 text-[10px] uppercase tracking-[0.3em] text-background shadow-[0_10px_40px_-10px_rgba(200,160,60,0.6)] transition-all hover:bg-[color:var(--gold-soft)] animate-float-slow"
    >
      <span className="h-2 w-2 rounded-full bg-background/70" />
      Book Appointment
    </a>
  );
}

function Index() {
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<number | null>(null);
  useReveal();

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Portfolio onOpen={setLightbox} />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <FloatingBook />
      <Lightbox index={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}

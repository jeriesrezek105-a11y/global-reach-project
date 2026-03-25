"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type PricingVariant = "starter" | "pro" | "enterprise";

function ArrowIcon({ direction = "right" }: { direction?: "right" | "down" }) {
  const rotate = direction === "down" ? "rotate(90 8 5.5)" : undefined;
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform={rotate}>
        <path
          d="M6.2 4.2L10.2 8.2L6.2 12.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function CheckIcon() {
  return (
    <span className="lp-check" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10.2 3.2L4.9 8.5L1.8 5.4"
          stroke="rgba(219, 234, 254, 0.95)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function SocialIcon({ kind }: { kind: "x" | "github" | "linkedin" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "x") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
        <path {...common} d="M5 13.5L13.2 4.5" />
        <path {...common} d="M4.6 4.7L13.4 13.3" />
      </svg>
    );
  }
  if (kind === "github") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
        <path
          {...common}
          d="M8.9 3.6C6.7 3.6 5 5.4 5 7.6c0 1.7 1 3.2 2.5 3.8.2.1.3 0 .3-.2v-.7c-1 0-1.2-.7-1.2-.7-.2-.4-.4-.5-.4-.5-.3-.2 0-.2 0-.2.3 0 .5.3.5.3.3.5.8.3 1 .3.1-.2.2-.4.3-.5-.8-.1-1.6-.4-1.6-1.8 0-.4.1-.7.3-1-.1-.2-.1-.5 0-1 .2-.1.7 0 .9.3.3-.1.6-.1.9-.1s.6 0 .9.1c.2-.3.7-.4.9-.3.1.5.1.8 0 1 .2.3.3.6.3 1 0 1.4-.8 1.7-1.6 1.8.1.1.2.3.2.6v1c0 .1.1.3.3.2 1.5-.6 2.5-2 2.5-3.8 0-2.2-1.7-4-3.9-4Z"
        />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path {...common} d="M4.8 12.9V7.2" />
      <path {...common} d="M4.8 5.6v0.1" />
      <path {...common} d="M7.3 12.9V7.2" />
      <path {...common} d="M7.3 9.1c0-1.2.8-2 2-2s2 .8 2 2v3.8" />
      <path {...common} d="M11.3 12.9V9.1" />
    </svg>
  );
}

function ServiceIcon({ variant }: { variant: "orbit" | "triangle" | "capsule" | "spark" }) {
  if (variant === "orbit") {
    return (
      <svg width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="10" stroke="rgba(147, 197, 253, 0.9)" strokeWidth="2.2" />
        <path
          d="M10.5 32c0-11.9 9.6-21.5 21.5-21.5S53.5 20.1 53.5 32 43.9 53.5 32 53.5 10.5 43.9 10.5 32Z"
          stroke="rgba(124, 58, 237, 0.85)"
          strokeWidth="2.2"
        />
        <path
          d="M44.5 19.5l8.2-3.6-3.6 8.2"
          stroke="rgba(59, 130, 246, 0.9)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (variant === "triangle") {
    return (
      <svg width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 11.5L56 52H8L32 11.5Z" stroke="rgba(147, 197, 253, 0.95)" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M32 22.2l14 24H18l14-24Z" stroke="rgba(124, 58, 237, 0.9)" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M32 26.4v12.7" stroke="rgba(59, 130, 246, 0.95)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === "capsule") {
    return (
      <svg width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M20 26.5c0-7.5 6.1-13.5 13.5-13.5S47 19 47 26.5c0 5.2-2.9 9.7-7.2 12 4.3 2.3 7.2 6.8 7.2 12 0 7.5-6.1 13.5-13.5 13.5S20 58 20 50.5c0-5.2 2.9-9.7 7.2-12-4.3-2.3-7.2-6.8-7.2-12Z"
          stroke="rgba(147, 197, 253, 0.92)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M32 19.8c3.9 0 7.1 3.2 7.1 7.1s-3.2 7.1-7.1 7.1-7.1-3.2-7.1-7.1 3.2-7.1 7.1-7.1Z"
          stroke="rgba(124, 58, 237, 0.92)"
          strokeWidth="2.2"
        />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 38.5l7.5 7.5L44.5 28" stroke="rgba(147, 197, 253, 0.95)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 22l2-7 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" stroke="rgba(124, 58, 237, 0.92)" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="46.3" cy="18.4" r="3.2" stroke="rgba(168, 85, 247, 0.9)" strokeWidth="2.2" />
    </svg>
  );
}

function LogoMarquee({ logos }: { logos: string[] }) {
  const doubled = useMemo(() => [...logos, ...logos], [logos]);
  return (
    <div className="lp-marquee">
      <div className="lp-marquee-track" aria-hidden="true">
        {doubled.map((name, idx) => (
          <div key={`${name}-${idx}`} className="lp-marquee-logo">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9 1.8C5.2 1.8 2.1 4.9 2.1 8.7c0 3.8 3.1 6.9 6.9 6.9 3.8 0 6.9-3.1 6.9-6.9C15.9 4.9 12.8 1.8 9 1.8Z"
                stroke="rgba(147, 197, 253, 0.9)"
                strokeWidth="1.5"
              />
              <path
                d="M6.4 8.6l1.5 1.6 3.7-4.1"
                stroke="rgba(124, 58, 237, 0.92)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm font-extrabold tracking-wider text-white/90">{name}</span>
          </div>
        ))}
      </div>
      <div className="sr-only" aria-label="Trusted by marquee">
        {logos.join(", ")}
      </div>
    </div>
  );
}

function SectionTitle({
  kicker,
  title,
  description,
}: {
  kicker?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      {kicker ? <div className="text-xs font-bold tracking-[0.24em] text-blue-300/90">{kicker}</div> : null}
      <h2 className="mt-3 text-3xl font-black tracking-tight text-white">{title}</h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-white/65">{description}</p> : null}
    </div>
  );
}

function Reveal({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

function MagneticButton({
  className,
  children,
  ...rest
}: React.ComponentPropsWithoutRef<"button"> & { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const pointerFine = window.matchMedia?.("(pointer: fine)")?.matches;
    if (prefersReduced || !pointerFine) return;

    let raf = 0;
    const maxOffset = 10;
    let magX = 0;
    let magY = 0;

    const apply = () => {
      el.style.setProperty("--magx", `${magX}px`);
      el.style.setProperty("--magy", `${magY}px`);
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);

      const dx = (px - 0.5) * 2; // -1..1
      const dy = (py - 0.5) * 2; // -1..1

      magX = dx * maxOffset;
      magY = dy * maxOffset;

      cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      magX = 0;
      magY = 0;
      cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(apply);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      ref={ref}
      className={`lp-magnetic ${className ?? ""}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

const LOGOS = ["NEXUS", "QUANTUM", "AETHER", "VORTEX LABS", "ORBITAL AI"];

const SERVICES = [
  {
    icon: "orbit" as const,
    title: "Product Strategy Systems",
    lines: ["Signal clarity fast.", "Ship decisions with", "measurable outcomes."],
  },
  {
    icon: "triangle" as const,
    title: "Design That Converts",
    lines: ["Glass UI, metallic", "typography, and motion", "built to retain users."],
  },
  {
    icon: "capsule" as const,
    title: "Engineering at Speed",
    lines: ["Next.js builds that", "stay stable under load", "and feel instant."],
  },
  {
    icon: "spark" as const,
    title: "Launch & Optimization",
    lines: ["Performance tuning", "and iterative growth", "after every release."],
  },
];

const PRICING: ReadonlyArray<{
  name: string;
  price: string;
  label: string;
  variant: PricingVariant;
  badge?: string;
  features: string[];
}> = [
  {
    name: "Starter",
    price: "$2,900",
    label: "For fast launches",
    variant: "starter",
    features: ["Landing page + CTA funnel", "Core sections (hero, services, pricing, footer)", "Basic performance polish"],
  },
  {
    name: "Professional",
    price: "$6,900",
    label: "Best Value for scale",
    variant: "pro",
    badge: "Best Value",
    features: [
      "Premium UI system & glass cards",
      "Pricing tiers + marquee trust",
      "Fade-in reveals + conversion polish",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    label: "Complex products, simplified",
    variant: "enterprise",
    features: ["Multi-page landing frameworks", "Design-to-dev execution support", "SLA-ready delivery cadence"],
  },
];

export default function Page() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const VIDEO_URL = "https://www.youtube.com/embed/aqz-KE-bpKQ?autoplay=1&mute=1";

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactCompany, setContactCompany] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [contactSending, setContactSending] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactSubmitError, setContactSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!videoOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [videoOpen]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validateContact = () => {
    const nextErrors: Record<string, string> = {};

    const name = contactName.trim();
    const email = contactEmail.trim();
    const company = contactCompany.trim();
    const message = contactMessage.trim();

    if (name.length < 2) nextErrors.name = "Please enter your name.";

    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Please enter a valid email address.";

    if (company.length > 0 && company.length < 2) nextErrors.company = "Company name looks too short.";

    if (message.length < 10) nextErrors.message = "Message must be at least 10 characters.";

    setContactErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (contactSending) return;

    setContactSubmitError(null);
    setContactSuccess(false);

    if (!validateContact()) return;

    setContactSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          company: contactCompany,
          message: contactMessage,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Contact submission failed.");
      }

      setContactSuccess(true);
      setContactName("");
      setContactEmail("");
      setContactCompany("");
      setContactMessage("");
      setContactErrors({});
    } catch (err) {
      setContactSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setContactSending(false);
    }
  };

  return (
    <div className="lp-page">
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          navSolid
            ? "bg-black/60 backdrop-blur-xl border-b border-white/10"
            : "bg-black/0 border-b border-transparent"
        }`}
      >
        <div className="lp-container">
          <div className="flex h-16 items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/3">
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
              </div>
              <div className="text-sm font-black tracking-wide text-white/90">Milion Studio</div>
            </div>

            <nav className="hidden items-center gap-6 md:flex">
              {[
                { label: "Services", id: "services" },
                { label: "Pricing", id: "pricing" },
                { label: "Contact", id: "footer" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToId(item.id)}
                  className="text-sm font-bold text-white/70 transition hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <MagneticButton
                type="button"
                onClick={() => scrollToId("pricing")}
                className="hidden lp-btn lp-btn-outline md:inline-flex"
              >
                Explore Pricing
              </MagneticButton>
            </div>
          </div>
        </div>
      </header>

      <div className="lp-mesh" aria-hidden="true">
        <div className="lp-orb lp-orb-1" />
        <div className="lp-orb lp-orb-2" />
        <div className="lp-orb lp-orb-3" />
      </div>

      {/* HERO */}
      <Reveal className="lp-hero relative z-10">
        <div className="lp-hero-overlay" />
        <div className="lp-hero-content">
          <div className="lp-container">
            <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/3 px-4 py-2 text-xs font-bold tracking-widest text-white/80">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-[0_0_30px_rgba(59,130,246,0.45)]" />
                  PREMIUM LAUNCH ENGINE
                </div>

                <h1 className="lp-hero-title mt-6">GLOBAL REACH</h1>

                <p className="lp-hero-desc">
                  Scaling Digital Dreams to Reality—conversion-first landing systems built for stability, speed, and global launches.
                </p>

                <div className="lp-hero-cta">
                  <MagneticButton
                    type="button"
                    onClick={() => scrollToId("pricing")}
                    className="lp-btn lp-btn-primary lp-btn-launch"
                  >
                    <span className="flex items-center gap-2">
                      Launch Project <ArrowIcon />
                    </span>
                  </MagneticButton>
                  <MagneticButton
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="lp-btn lp-btn-ghost"
                  >
                    <span className="flex items-center gap-2">
                      Watch Showreel <ArrowIcon />
                    </span>
                  </MagneticButton>
                </div>
              </div>

              <div className="w-full md:max-w-[380px]">
                <div className="lp-glass-card p-6 lp-float-card">
                  <div className="text-xs font-bold tracking-[0.24em] text-blue-300/90">RESULTS</div>
                  <div className="mt-3 text-2xl font-black text-white">Premium UI. Stable engineering.</div>
                  <div className="mt-2 text-sm leading-relaxed text-white/65">
                    Mesh orbs, glass cards, and 1px glowing borders—fade-in sections designed to feel premium and convert.
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {[
                      { k: "Speed", v: "Fast" },
                      { k: "Clarity", v: "Crisp" },
                      { k: "Motion", v: "Smooth" },
                      { k: "Stability", v: "Reliable" },
                    ].map((item) => (
                      <div key={item.k} className="rounded-2xl border border-white/10 bg-black/10 p-3">
                        <div className="text-xs font-extrabold text-white/75">{item.k}</div>
                        <div className="mt-2 text-sm font-black text-white/95">{item.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* TRUSTED BY */}
      <Reveal className="relative z-10 py-14 md:py-20">
        <div className="lp-container">
          <SectionTitle
            kicker="TRUSTED BY"
            title="Teams that ship at a higher standard"
            description="A premium brand presence is built from reliable engineering and crisp UI decisions—no guesswork."
          />

            <div className="mt-10 lp-glass-card p-5 lp-float-card">
            <LogoMarquee logos={LOGOS} />
          </div>
        </div>
      </Reveal>

      {/* SHOWREEL */}
      <Reveal id="showreel" className="relative z-10 py-14 md:py-20">
        <div className="lp-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <SectionTitle
              kicker="SHOWREEL"
              title="Premium motion and polished engineering"
              description="A lightweight preview so the page stays stable and error-free while showcasing the premium feel."
            />

            <div className="lp-glass-card p-6 lp-float-card">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-bold tracking-[0.24em] text-blue-300/90">METALLIC + GLASS</div>
                  <div className="mt-3 text-2xl font-black text-white">Scaling Digital Dreams</div>
                  <div className="mt-2 text-sm leading-relaxed text-white/65">
                    Slow-moving orbs, glowing borders, and conversion-first layout patterns built with predictable components.
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/20 px-6 py-4">
                  <div className="h-12 w-12 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-[0_0_50px_rgba(124,58,237,0.30)]" />
                  <div className="text-sm font-black text-white/95">Play (Preview)</div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { t: "Crafted UI", d: "Glass cards with glowing 1px borders." },
                  { t: "Reliable build", d: "Every tag closed, every bracket correct." },
                  { t: "Smooth reveals", d: "Fade-in-up via stable CSS transitions." },
                ].map((item) => (
                  <div key={item.t} className="rounded-2xl border border-white/10 bg-white/2 p-4">
                    <div className="text-xs font-extrabold text-blue-300/90">{item.t}</div>
                    <div className="mt-2 text-sm leading-relaxed text-white/65">{item.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* SERVICES GRID */}
      <Reveal id="services" className="relative z-10 py-14 md:py-20">
        <div className="lp-container">
          <SectionTitle
            kicker="SERVICES GRID"
            title="The core capabilities that scale"
            description="Four high-end blocks built for premium landing performance—each one designed to convert and engineered to stay stable."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-2">
            {SERVICES.map((svc) => (
              <div key={svc.title} className="lp-glass-card p-6 lp-float-card">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-blue-500/10 to-purple-600/10 text-blue-200">
                    <ServiceIcon variant={svc.icon} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-black text-white">{svc.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/65">
                      <span className="block">{svc.lines[0]}</span>
                      <span className="block">{svc.lines[1]}</span>
                      <span className="block">{svc.lines[2]}</span>
                    </p>

                    <div className="mt-5">
                      <a
                        href="#pricing"
                        className="inline-flex items-center gap-2 text-sm font-bold text-white/85 transition hover:text-white"
                      >
                        <span className="border-b border-white/0 transition-colors duration-200 hover:border-white/80">
                          Learn More
                        </span>
                        <span className="text-white/70 transition hover:text-white/95">
                          <ArrowIcon />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* PRICING */}
      <Reveal id="pricing" className="relative z-10 py-14 md:py-20">
        <div className="lp-container">
          <SectionTitle
            kicker="PRICING"
            title="Interactive tiers built for momentum"
            description="Professional is slightly larger, carries a Best Value badge, and has a distinct glowing border."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING.map((tier) => {
              const isPro = tier.variant === "pro";
              return (
                <div
                  key={tier.name}
                  className={`lp-glass-card lp-tier lp-float-card ${isPro ? "lp-tier--pro lg:scale-[1.03]" : ""}`}
                >
                  {isPro && tier.badge ? <div className="lp-best-value">{tier.badge}</div> : null}

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold tracking-[0.24em] text-blue-300/90">
                        {tier.label}
                      </div>
                      <div className="mt-3 text-2xl font-black text-white">{tier.name}</div>
                      <div className="mt-2 text-4xl font-black text-white">{tier.price}</div>
                      <div className="mt-1 text-sm text-white/60">One-time project</div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <ul className="space-y-3">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="text-sm leading-relaxed text-white/70">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <MagneticButton
                      type="button"
                      onClick={() => scrollToId("footer")}
                      className={`w-full lp-btn ${
                        isPro ? "lp-btn-primary lp-btn-launch" : "lp-btn-outline"
                      }`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        Choose {tier.name} <ArrowIcon />
                      </span>
                    </MagneticButton>
                  </div>

                  <div className="mt-4 text-xs leading-relaxed text-white/55">
                    Includes stability checks and conversion-first polish.
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* FOOTER */}
      <Reveal className="relative z-10 py-14 md:py-20">
        <footer id="footer" className="lp-container">
            <div className="lp-glass-card p-8 lp-float-card">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
              <div>
                <div className="text-sm font-black text-white/90">Company</div>
                <div className="mt-4 text-lg font-black text-white">Milion Studio</div>
                <div className="mt-3 text-sm leading-relaxed text-white/65">
                  Premium landing pages with glassmorphism, mesh gradients, and stability-focused engineering.
                </div>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/3 px-4 py-2 text-xs font-bold text-white/80">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
                  Global-ready UI
                </div>
              </div>

              <div>
                <div className="text-sm font-black text-white/90">Services</div>
                <ul className="mt-4 space-y-3">
                  {["UI Systems", "Next.js Builds", "Performance Polish", "Conversion Tuning"].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-white/65 transition hover:text-white hover:underline hover:underline-offset-4"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-sm font-black text-white/90">Resources</div>
                <ul className="mt-4 space-y-3">
                  {["Blog", "Guides", "Changelog", "Support"].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-white/65 transition hover:text-white hover:underline hover:underline-offset-4"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <div className="text-sm font-black text-white/90">Newsletter</div>
                  <div className="mt-3 text-sm text-white/65">
                    Get conversion tips and stable UI patterns.
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setNewsletterDone(true);
                    }}
                    className="mt-4 flex flex-col gap-3"
                  >
                    <input
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="you@company.com"
                      type="email"
                      className="w-full rounded-full border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 transition focus:border-blue-300/50 focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                    <button
                      type="submit"
                      className="lp-btn lp-btn-primary"
                      disabled={newsletterDone}
                    >
                      <span className="flex items-center justify-center gap-2">
                        {newsletterDone ? "Subscribed" : "Subscribe"} <ArrowIcon />
                      </span>
                    </button>
                  </form>

                  <div className="mt-3 text-xs leading-relaxed text-white/55">
                    No spam. Just premium implementation notes.
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-black text-white/90">Social</div>
                <div className="mt-4 flex items-center gap-3">
                  {[
                    { kind: "x" as const, label: "X" },
                    { kind: "github" as const, label: "GitHub" },
                    { kind: "linkedin" as const, label: "LinkedIn" },
                  ].map((s) => (
                    <a
                      key={s.kind}
                      href="#"
                      aria-label={s.label}
                      className="rounded-full border border-white/15 bg-white/3 p-3 text-white/80 transition hover:bg-white/10 hover:text-white"
                    >
                      <SocialIcon kind={s.kind} />
                    </a>
                  ))}
                </div>

                <div className="mt-7">
                  <div className="text-sm font-black text-white/90">Contact</div>
                  <div className="mt-2 text-sm text-white/60">Tell us what you&apos;re building.</div>

                  <form onSubmit={onSubmitContact} className="mt-4 space-y-3">
                    <label className="block">
                      <span className="text-xs font-bold text-white/70">Name</span>
                      <input
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 transition focus:border-blue-300/50 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="Your name"
                        required
                        aria-invalid={contactErrors.name ? "true" : "false"}
                      />
                      {contactErrors.name ? (
                        <p className="mt-1 text-xs text-red-300/90">{contactErrors.name}</p>
                      ) : null}
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold text-white/70">Email</span>
                      <input
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 transition focus:border-blue-300/50 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="you@company.com"
                        type="email"
                        required
                        aria-invalid={contactErrors.email ? "true" : "false"}
                      />
                      {contactErrors.email ? (
                        <p className="mt-1 text-xs text-red-300/90">{contactErrors.email}</p>
                      ) : null}
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold text-white/70">Company (optional)</span>
                      <input
                        value={contactCompany}
                        onChange={(e) => setContactCompany(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 transition focus:border-blue-300/50 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="Milion Studio"
                        aria-invalid={contactErrors.company ? "true" : "false"}
                      />
                      {contactErrors.company ? (
                        <p className="mt-1 text-xs text-red-300/90">{contactErrors.company}</p>
                      ) : null}
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold text-white/70">Message</span>
                      <textarea
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        className="mt-1 min-h-[110px] w-full resize-none rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 transition focus:border-blue-300/50 focus:ring-2 focus:ring-blue-500/20"
                        placeholder="What should we build for you?"
                        required
                        aria-invalid={contactErrors.message ? "true" : "false"}
                      />
                      {contactErrors.message ? (
                        <p className="mt-1 text-xs text-red-300/90">{contactErrors.message}</p>
                      ) : null}
                    </label>

                    <button
                      type="submit"
                      className="lp-btn lp-btn-primary w-full"
                      disabled={contactSending}
                    >
                      <span className="flex items-center justify-center gap-2">
                        {contactSending ? "Sending..." : "Send Message"} <ArrowIcon />
                      </span>
                    </button>

                    {contactSubmitError ? (
                      <div className="text-xs text-red-300/90">{contactSubmitError}</div>
                    ) : null}

                    {contactSuccess ? (
                      <div className="text-xs text-green-300/90">
                        Sent. We&apos;ll reply shortly.
                      </div>
                    ) : null}
                  </form>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-white/55">
                © {new Date().getFullYear()} Milion Studio. All rights reserved.
              </div>
              <div className="text-sm text-white/55">Designed for premium conversion.</div>
            </div>
          </div>
        </footer>
      </Reveal>

      {/* VIDEO MODAL */}
      <AnimatePresence>
        {videoOpen ? (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-xl"
              onClick={() => setVideoOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-[0_0_0_1px_rgba(37,99,235,0.22),0_40px_120px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                <div className="text-sm font-black text-white/90">Showreel</div>
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white/85 transition hover:bg-white/10 hover:border-white/30"
                  aria-label="Close showreel modal"
                >
                  <span className="text-lg font-black leading-none">×</span>
                </button>
              </div>

              <div className="aspect-video w-full">
                <iframe
                  title="Showreel video"
                  src={VIDEO_URL}
                  allow="autoplay; fullscreen; picture-in-picture"
                  className="h-full w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}


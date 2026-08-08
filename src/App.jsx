import React, { useEffect, useRef, useState } from "react";
import {
  Building2,
  MapPin,
  Landmark,
  ShieldCheck,
  Phone,
  Mail,
  ArrowRight,
  ArrowUpRight,
  Package,
  FlaskConical,
  Stamp,
  TrendingUp,
  Hospital,
  ClipboardList,
  Menu,
  X,
  BadgeCheck,
  Banknote,
  FileText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

/* ---------------------------------------------------------------
   Data — sourced directly from the Hassaan Distribution profile
--------------------------------------------------------------- */

const OFFICES = [
  {
    name: "Head Office",
    city: "Hyderabad",
    detail: "45/B, 1st Floor, Block E, Near Board Stadium & Zam Zam Heights, Unit No. 06, Latifabad",
    tag: "HQ · Est. 2002",
  },
  {
    name: "Regional Office",
    city: "Karachi",
    detail: "Institutional & tender coverage for Karachi division",
    tag: "Regional",
  },
  {
    name: "Regional Office",
    city: "Sukkur",
    detail: "Institutional & tender coverage for upper Sindh",
    tag: "Regional",
  },
];

const SEGMENTS = [
  { icon: Landmark, title: "Government Institutes", copy: "Direct supply through public-sector procurement channels." },
  { icon: Hospital, title: "Teaching Hospitals", copy: "Continuous institutional pharmacy supply for teaching hospitals across Sindh." },
  { icon: Building2, title: "Private Institutes", copy: "Recurring distribution agreements with private healthcare institutions." },
  { icon: ClipboardList, title: "District Health Programs", copy: "Programme-level medicine supply won and fulfilled by quotation & tender." },
];

const PRINCIPALS = [
  "Ferozsons Laboratories Ltd", "B.F Bio Science Ltd", "Medipak Limited",
  "Schazoo Zaka (Pvt) Ltd", "Pacific Pharmaceuticals (Pvt) Ltd", "Sante (Pvt) Ltd",
  "Adamjee Pharmaceuticals", "Global Pharmaceuticals", "Stancos (Pvt) Ltd",
  "Macter International", "Genix Pharma Private Ltd", "Saffron Pharmaceuticals",
  "Benson Pharmaceuticals", "PharmEvo Pvt Ltd", "Sind Medical Store",
  "ICI Pakistan", "GT Pharma", "Hudson Pharma", "Bosch Pharma", "Bajwa Pharma",
  "Efroze Chemical Industries", "Glitz Pharma", "Global Pharmaceuticals",
  "Swiss Pharma", "Medicaids Pharma",
];

const SISTER_COMPANIES = [
  { name: "Ozone Pharma", copy: "Group manufacturing arm." },
  { name: "Paramount Traders", copy: "Group trading arm." },
  { name: "Haddaan International", copy: "Group international arm." },
];

const BANKS = [
  { bank: "Bank Islami Pakistan", branch: "Saddar Branch, Hyderabad" },
  { bank: "JS Bank", branch: "Latifabad Branch, Hyderabad" },
  { bank: "Sindh Bank", branch: "Journalist Society Branch, Hyderabad" },
  { bank: "United Bank Limited", branch: "Gul Centre Branch, Hyderabad" },
];

const CREDENTIALS = [
  { label: "National Tax Number", value: "1299643-2" },
  { label: "General Sales Tax", value: "0101300403219" },
  { label: "Professional Tax Number", value: "ETO/pct/HYD/Tax F/238/2022" },
  { label: "Drug Sale License", value: "DHO (Hyd) (W.S) 294" },
  { label: "Narcotics License", value: "DHO (Hyd) (N.S) 293" },
  { label: "Chamber of Commerce Cert.", value: "210/359/2022" },
];

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "network", label: "Network" },
  { id: "principals", label: "Principals" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

/* ---------------------------------------------------------------
   Utility components
--------------------------------------------------------------- */

function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: "800ms",
        transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(28px)",
      }}
    >
      {children}
    </Tag>
  );
}

function CountUp({ end, duration = 1500, suffix = "", prefix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const tick = (now) => {
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.floor(eased * end));
              if (p < 1) requestAnimationFrame(tick);
              else setVal(end);
            };
            requestAnimationFrame(tick);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------------------------------------------------------------
   Signature element — the coverage / route diagram
   Sukkur -> Hyderabad (HQ) -> Karachi, drawn on scroll-into-view.
--------------------------------------------------------------- */

function NetworkDiagram() {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setDrawn(true), 150);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const pathStyle = (delay) => ({
    strokeDasharray: 1,
    strokeDashoffset: drawn ? 0 : 1,
    transition: `stroke-dashoffset 1600ms cubic-bezier(0.65,0,0.35,1) ${delay}ms`,
  });

  return (
    <div ref={ref} className="relative w-full">
      <svg viewBox="0 0 420 380" className="w-full h-auto" aria-hidden="true">
        <line x1="298" y1="70" x2="150" y2="196" stroke="var(--line)" strokeWidth="1" />
        <line x1="150" y1="196" x2="70" y2="316" stroke="var(--line)" strokeWidth="1" />

        <path
          d="M298,70 L150,196"
          fill="none"
          stroke="var(--seal)"
          strokeWidth="2"
          pathLength="1"
          style={pathStyle(0)}
        />
        <path
          d="M150,196 L70,316"
          fill="none"
          stroke="var(--seal)"
          strokeWidth="2"
          pathLength="1"
          style={pathStyle(650)}
        />

        {/* Sukkur node */}
        <g style={{ opacity: drawn ? 1 : 0, transition: "opacity 500ms ease 100ms" }}>
          <circle cx="298" cy="70" r="14" fill="none" stroke="var(--pine)" strokeWidth="1">
            <animate attributeName="r" values="10;18;10" dur="2.6s" repeatCount="indefinite" begin="0.4s" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2.6s" repeatCount="indefinite" begin="0.4s" />
          </circle>
          <circle cx="298" cy="70" r="5" fill="var(--pine)" />
          <text x="316" y="66" className="font-mono2" fontSize="11" fill="var(--ink)">SUKKUR</text>
          <text x="316" y="80" className="font-mono2" fontSize="9" fill="var(--ink-soft)">Regional Office</text>
        </g>

        {/* Hyderabad HQ node */}
        <g style={{ opacity: drawn ? 1 : 0, transition: "opacity 500ms ease 700ms" }}>
          <circle cx="150" cy="196" r="20" fill="none" stroke="var(--seal)" strokeWidth="1.2">
            <animate attributeName="r" values="16;26;16" dur="2.6s" repeatCount="indefinite" begin="1s" />
            <animate attributeName="opacity" values="0.55;0;0.55" dur="2.6s" repeatCount="indefinite" begin="1s" />
          </circle>
          <circle cx="150" cy="196" r="8" fill="var(--seal)" />
          <text x="172" y="192" className="font-mono2" fontSize="12" fontWeight="600" fill="var(--ink)">HYDERABAD</text>
          <text x="172" y="207" className="font-mono2" fontSize="9" fill="var(--ink-soft)">Head Office · Est. 2002</text>
        </g>

        {/* Karachi node */}
        <g style={{ opacity: drawn ? 1 : 0, transition: "opacity 500ms ease 1350ms" }}>
          <circle cx="70" cy="316" r="14" fill="none" stroke="var(--pine)" strokeWidth="1">
            <animate attributeName="r" values="10;18;10" dur="2.6s" repeatCount="indefinite" begin="1.6s" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2.6s" repeatCount="indefinite" begin="1.6s" />
          </circle>
          <circle cx="70" cy="316" r="5" fill="var(--pine)" />
          <text x="10" y="342" className="font-mono2" fontSize="11" fill="var(--ink)">KARACHI</text>
          <text x="10" y="356" className="font-mono2" fontSize="9" fill="var(--ink-soft)">Regional Office</text>
        </g>
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------------
   Page
--------------------------------------------------------------- */

export default function HassaanDistributionSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const YEARS_ACTIVE = 24;

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen w-full font-body"
      style={{
        "--paper": "#EEF0E8",
        "--paper-deep": "#E5E8DC",
        "--card": "#FBFBF3",
        "--ink": "#1C2B34",
        "--ink-soft": "#4E5F65",
        "--seal": "#8F311B",
        "--seal-soft": "#B6522F",
        "--brass": "#B0812C",
        "--pine": "#2B564A",
        "--line": "#D6D8C6",
        backgroundColor: "var(--paper)",
        color: "var(--ink)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        .font-display { font-family: 'Fraunces', serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono2 { font-family: 'IBM Plex Mono', monospace; }
        .ledger-bg {
          background-image: repeating-linear-gradient(
            to bottom, transparent, transparent 27px, var(--line) 28px
          );
        }
        .stamp-rotate { transform: rotate(-8deg); }
        html { scroll-behavior: smooth; }
        ::selection { background: var(--seal); color: var(--card); }
      `}</style>

      {/* ---------------- NAV ---------------- */}
      <header className="sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: "rgba(238,240,232,0.86)", borderBottom: "1px solid var(--line)" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-full flex items-center justify-center border" style={{ borderColor: "var(--seal)" }}>
              <span className="font-display text-sm" style={{ color: "var(--seal)" }}>hd</span>
            </span>
            <span className="font-display text-[15px] tracking-tight hidden sm:block">Hassaan Distribution</span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="text-sm font-medium tracking-wide hover:opacity-70 transition-opacity"
                style={{ color: "var(--ink-soft)" }}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <span className="font-mono2 text-xs" style={{ color: "var(--ink-soft)" }}>022-3822546</span>
            <Button
              onClick={() => scrollTo("contact")}
              className="rounded-full px-5"
              style={{ backgroundColor: "var(--seal)", color: "var(--card)" }}
            >
              Request Quotation
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-4" style={{ borderTop: "1px solid var(--line)" }}>
            {NAV_LINKS.map((l) => (
              <button key={l.id} onClick={() => scrollTo(l.id)} className="text-left text-sm font-medium py-1">
                {l.label}
              </button>
            ))}
            <Button onClick={() => scrollTo("contact")} className="rounded-full mt-2" style={{ backgroundColor: "var(--seal)", color: "var(--card)" }}>
              Request Quotation
            </Button>
          </div>
        )}
      </header>

      {/* ---------------- HERO ---------------- */}
      <section id="home" className="max-w-6xl mx-auto px-6 md:px-8 pt-16 md:pt-24 pb-10 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8" style={{ backgroundColor: "var(--seal)" }} />
              <span className="font-mono2 text-xs tracking-widest uppercase" style={{ color: "var(--seal)" }}>
                Institutional Pharmaceutical Distribution · Sindh
              </span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-[2.6rem] leading-[1.08] md:text-[3.4rem] md:leading-[1.06] tracking-tight">
              Moving medicine from principal to province, one tender at a time.
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 text-[17px] leading-relaxed max-w-lg" style={{ color: "var(--ink-soft)" }}>
              Since 2002, Hassaan Distribution has supplied government and private
              institutes, teaching hospitals and district health programs across
              Sindh — sourced from 25 principal companies and delivered through
              three regional offices.
            </p>
          </Reveal>
          <Reveal delay={340}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button onClick={() => scrollTo("network")} className="rounded-full px-6 h-11" style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}>
                See our network <ArrowRight className="ml-2" size={16} />
              </Button>
              <button onClick={() => scrollTo("contact")} className="text-sm font-semibold underline underline-offset-4 decoration-1" style={{ color: "var(--ink)" }}>
                Get in touch
              </button>
            </div>
          </Reveal>

          <Reveal delay={460}>
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8" style={{ borderTop: "1px solid var(--line)" }}>
              {[
                { n: YEARS_ACTIVE, s: "", l: "Years in operation" },
                { n: 25, s: "", l: "Principal companies" },
                { n: 3, s: "", l: "Regional offices" },
                { n: 620, s: "M", l: "PKR turnover / yr" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="font-display text-2xl md:text-3xl" style={{ color: "var(--seal)" }}>
                    <CountUp end={stat.n} suffix={stat.s} />
                  </div>
                  <div className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>{stat.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="rounded-2xl p-6 md:p-8" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono2 text-[11px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>
                Coverage — at a glance
              </span>
              <Stamp size={16} style={{ color: "var(--seal)" }} />
            </div>
            <NetworkDiagram />
          </div>
          <div
            className="absolute -bottom-5 -left-5 hidden md:flex items-center gap-2 px-4 py-2 rounded-full stamp-rotate"
            style={{ backgroundColor: "var(--card)", border: "1.5px solid var(--seal)" }}
          >
            <ShieldCheck size={15} style={{ color: "var(--seal)" }} />
            <span className="font-mono2 text-[11px]" style={{ color: "var(--seal)" }}>DHO Licensed · Since 2002</span>
          </div>
        </Reveal>
      </section>

      {/* ---------------- ABOUT ---------------- */}
      <section id="about" className="max-w-6xl mx-auto px-6 md:px-8 py-24 md:py-32">
        <div className="grid md:grid-cols-[0.9fr_1.4fr] gap-12 md:gap-20">
          <Reveal>
            <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>01 — Introduction</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight">Who we are</h2>
          </Reveal>
          <div className="space-y-6">
            <Reveal delay={80}>
              <p className="text-lg leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                Hassaan Distribution is a pharmaceutical institutional distributor
                based in Hyderabad, Sindh, working across Pakistan through
                regional branches in Karachi and Sukkur since 2002. The company
                distributes pharmaceutical medicines to government and private
                institutes, teaching hospitals, and district health programs
                throughout Sindh, won by quotation and tender.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-lg leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                The company describes itself as versatile, innovative, bold and
                loyal to its principals and clients — working under the slogan{" "}
                <span className="font-display italic" style={{ color: "var(--ink)" }}>"Winning Partnerships."</span>
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {SEGMENTS.map((s, i) => (
                  <div key={i} className="p-5 rounded-xl flex gap-4" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
                    <s.icon size={20} style={{ color: "var(--pine)" }} className="shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">{s.title}</div>
                      <div className="text-sm mt-1" style={{ color: "var(--ink-soft)" }}>{s.copy}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- NETWORK / OFFICES ---------------- */}
      <section id="network" className="py-24 md:py-32" style={{ backgroundColor: "var(--paper-deep)" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <Reveal>
            <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>02 — Distribution Setup</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight max-w-xl">
              Three offices. All of Sindh's institutional segment.
            </h2>
          </Reveal>

          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {OFFICES.map((o, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="p-6 rounded-2xl h-full flex flex-col" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
                  <div className="flex items-center justify-between">
                    <MapPin size={18} style={{ color: "var(--seal)" }} />
                    <Badge variant="outline" className="font-mono2 text-[10px]" style={{ borderColor: "var(--line)", color: "var(--ink-soft)" }}>
                      {o.tag}
                    </Badge>
                  </div>
                  <div className="font-display text-2xl mt-5">{o.city}</div>
                  <div className="text-xs uppercase tracking-wide mt-1" style={{ color: "var(--ink-soft)" }}>{o.name}</div>
                  <p className="text-sm mt-4 leading-relaxed" style={{ color: "var(--ink-soft)" }}>{o.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-6 p-6 rounded-2xl flex items-center gap-4" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
              <Package size={20} style={{ color: "var(--pine)" }} />
              <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
                <span className="font-semibold" style={{ color: "var(--ink)" }}>Coverage: </span>
                All over Pakistan, institutional segment — quotation and tender based.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- PRINCIPAL COMPANIES ---------------- */}
      <section id="principals" className="max-w-6xl mx-auto px-6 md:px-8 py-24 md:py-32">
        <Reveal>
          <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>03 — Manifest</span>
          <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
            <h2 className="font-display text-3xl md:text-4xl leading-tight max-w-lg">Our principal companies</h2>
            <span className="font-mono2 text-sm" style={{ color: "var(--ink-soft)" }}>25 active principals</span>
          </div>
        </Reveal>

        <div className="mt-12 rounded-2xl overflow-hidden ledger-bg" style={{ border: "1px solid var(--line)", backgroundColor: "var(--card)" }}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPALS.map((p, i) => (
              <Reveal key={i} delay={(i % 9) * 40} className="group">
                <div
                  className="flex items-center gap-4 px-6 h-[52px] hover:bg-black/[0.02] transition-colors"
                  style={{ borderBottom: "1px solid var(--line)", borderRight: "1px solid var(--line)" }}
                >
                  <span className="font-mono2 text-xs w-6 shrink-0" style={{ color: "var(--brass)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-tight">{p}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Sister companies */}
        <div className="mt-20">
          <Reveal>
            <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>Group</span>
            <h3 className="font-display text-2xl mt-3">Sister companies</h3>
          </Reveal>
          <div className="mt-8 grid sm:grid-cols-3 gap-5">
            {SISTER_COMPANIES.map((s, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="p-6 rounded-2xl h-full" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
                  <FlaskConical size={18} style={{ color: "var(--pine)" }} />
                  <div className="font-display text-xl mt-4">{s.name}</div>
                  <div className="text-sm mt-1" style={{ color: "var(--ink-soft)" }}>{s.copy}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CREDENTIALS ---------------- */}
      <section id="credentials" className="py-24 md:py-32" style={{ backgroundColor: "var(--paper-deep)" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-8 grid lg:grid-cols-[1fr_1.3fr] gap-12">
          <Reveal>
            <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>04 — On Record</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight">Registered, licensed, on file.</h2>
            <p className="mt-5 text-[15px] leading-relaxed max-w-sm" style={{ color: "var(--ink-soft)" }}>
              Hassaan Distribution is registered with every legal and business
              department required in Pakistan, including the Income Tax and
              Sales Tax departments.
            </p>
            <div className="mt-8 flex items-center gap-3 p-4 rounded-xl" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
              <BadgeCheck size={18} style={{ color: "var(--seal)" }} />
              <span className="text-sm font-medium">Fully compliant institutional distributor</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
              <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid var(--line)" }}>
                <span className="font-mono2 text-[11px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>Company Profile</span>
                <FileText size={16} style={{ color: "var(--ink-soft)" }} />
              </div>
              {CREDENTIALS.map((c, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-4" style={{ borderBottom: i < CREDENTIALS.length - 1 ? "1px solid var(--line)" : "none" }}>
                  <span className="text-sm" style={{ color: "var(--ink-soft)" }}>{c.label}</span>
                  <span className="font-mono2 text-sm text-right">{c.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Banks */}
        <div className="max-w-6xl mx-auto px-6 md:px-8 mt-16">
          <Reveal>
            <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>Banking partners</span>
          </Reveal>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BANKS.map((b, i) => (
              <Reveal key={i} delay={i * 90}>
                <div className="p-5 rounded-xl h-full" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
                  <Banknote size={17} style={{ color: "var(--pine)" }} />
                  <div className="font-semibold text-sm mt-3">{b.bank}</div>
                  <div className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>{b.branch}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- VISION / MISSION / TURNOVER ---------------- */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 py-24 md:py-32">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 items-start">
          <Reveal>
            <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>05 — Direction</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4 mb-8 leading-tight">Vision, mission &amp; values</h2>

            <Tabs defaultValue="vision" className="w-full">
              <TabsList className="rounded-full" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
                <TabsTrigger value="vision" className="rounded-full text-xs">Vision</TabsTrigger>
                <TabsTrigger value="mission" className="rounded-full text-xs">Mission</TabsTrigger>
                <TabsTrigger value="values" className="rounded-full text-xs">Values</TabsTrigger>
              </TabsList>
              <TabsContent value="vision" className="mt-6">
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  An independent distribution company providing a well-balanced
                  portfolio of innovative, market-oriented products with a
                  national presence — exceeding stakeholder expectations in the
                  community it serves.
                </p>
              </TabsContent>
              <TabsContent value="mission" className="mt-6">
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  To be the premier partner for sales and distribution of
                  healthcare products, using experience to give customers and
                  principals the highest level of service — providing end-to-end
                  diversified solutions to hospital pharmacies.
                </p>
              </TabsContent>
              <TabsContent value="values" className="mt-6">
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  Strong plans remain in the pipeline to strengthen existing
                  operations and create further diversification — with a goal of
                  providing unique, high-quality products that exceed internal
                  and external customer expectations.
                </p>
              </TabsContent>
            </Tabs>
          </Reveal>

          <Reveal delay={150}>
            <div className="rounded-2xl p-8 md:p-10 text-center" style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}>
              <TrendingUp size={22} className="mx-auto mb-4" style={{ color: "var(--seal-soft)" }} />
              <div className="font-mono2 text-xs uppercase tracking-widest opacity-70">Financial turnover</div>
              <div className="font-display text-5xl md:text-6xl mt-4">
                <CountUp end={620} prefix="PKR " suffix="M" duration={1800} />
              </div>
              <div className="text-sm mt-3 opacity-70">Yearly, in Pakistan Rupee</div>
              <Separator className="my-8 opacity-20" />
              <p className="text-sm leading-relaxed opacity-80">
                Built across 24 years of institutional tenders, three regional
                offices, and partnerships with 25 principal companies.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CONTACT / FOOTER ---------------- */}
      <section id="contact" className="py-24 md:py-32" style={{ backgroundColor: "var(--paper-deep)" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-8 grid md:grid-cols-[1.1fr_1fr] gap-14">
          <Reveal>
            <span className="font-mono2 text-xs uppercase tracking-widest" style={{ color: "var(--seal)" }}>06 — Reach us</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight">Let's talk partnership.</h2>
            <p className="mt-5 text-[15px] leading-relaxed max-w-sm" style={{ color: "var(--ink-soft)" }}>
              For tenders, quotations, or principal enquiries, reach the head
              office in Latifabad, Hyderabad directly.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: "var(--seal)" }} />
                <span className="text-sm" style={{ color: "var(--ink-soft)" }}>
                  Bungalow # 45/B, Block E, Ground Floor, Near Board Stadium, Unit # 6, Latifabad, Hyderabad
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} className="shrink-0" style={{ color: "var(--seal)" }} />
                <span className="font-mono2 text-sm">022-3822546 · 022-3822564</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={18} className="shrink-0" style={{ color: "var(--seal)" }} />
                <span className="font-mono2 text-sm break-all">hassaandistribution@gmail.com</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="rounded-2xl p-8" style={{ backgroundColor: "var(--card)", border: "1px solid var(--line)" }}>
              <div className="font-mono2 text-[11px] uppercase tracking-widest mb-6" style={{ color: "var(--ink-soft)" }}>Direct lines</div>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4" style={{ borderBottom: "1px solid var(--line)" }}>
                  <span className="text-sm">Fida Hussain, C.E.O</span>
                  <span className="font-mono2 text-sm">+92 333 2622158</span>
                </div>
                <div className="flex items-center justify-between pb-4" style={{ borderBottom: "1px solid var(--line)" }}>
                  <span className="text-sm">Director</span>
                  <span className="font-mono2 text-sm">+92 336 2866642</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Alt. email</span>
                  <span className="font-mono2 text-xs break-all text-right">hhassaan_distribution@yahoo.com</span>
                </div>
              </div>

              <div className="mt-8 pt-8 stamp-rotate" style={{ borderTop: "1px dashed var(--line)" }}>
                <div className="font-display italic text-lg">Fida Hussain</div>
                <div className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>C.E.O, Hassaan Distribution, Hyderabad</div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-8 mt-20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid var(--line)" }}>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full flex items-center justify-center border" style={{ borderColor: "var(--seal)" }}>
              <span className="font-display text-[10px]" style={{ color: "var(--seal)" }}>hd</span>
            </span>
            <span className="text-xs" style={{ color: "var(--ink-soft)" }}>© 2026 Hassaan Distribution. Winning Partnerships.</span>
          </div>
          <div className="flex items-center gap-1 text-xs" style={{ color: "var(--ink-soft)" }}>
            Institutional pharmaceutical distribution, Sindh, Pakistan
            <ArrowUpRight size={13} />
          </div>
        </div>
      </section>
    </div>
  );
}
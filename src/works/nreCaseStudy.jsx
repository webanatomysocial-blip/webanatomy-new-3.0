"use client";

import React, { useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LenisContext } from "../components/LenisContext";
import { FiEye, FiMousePointer, FiTrendingUp, FiKey, FiRadio, FiFileText, FiUser, FiClock } from "react-icons/fi";
import "../workCss/nreCss/nreCaseStudy.css";
import heroImg from "../WorkImages/nre/hero.webp";
import tankStripImg from "../WorkImages/nre/tank-strip.webp";
import tankPhotoImg from "../WorkImages/nre/tank-photo.webp";
import creativeA from "../WorkImages/nre/ad-creative-1.jpeg";
import creativeB from "../WorkImages/nre/ad-creative-2.jpeg";
import creativeC from "../WorkImages/nre/ad-creative-3.jpeg";
import laptopImg from "../WorkImages/nre/serp-laptop.png";
import geoGridImg from "../WorkImages/nre/ad-creative-3.jpeg";
import seoChartImg from "../WorkImages/nre/seo-growth-chart.webp";
import googleChartImg from "../WorkImages/nre/google-chart.jpeg";
import impactBgImg from "../WorkImages/nre/impact-bg.webp";
import seoBannerImg from "../WorkImages/nre/seo-steel-coils.webp";
import tankCutoutImg from "../WorkImages/nre/tank-cutout.webp";
import impactRoofBgImg from "../WorkImages/nre/impact-roof-bg.webp";
import nreLogoImg from "../WorkImages/nre/nre-logo.png";
import seoLaptop1 from "../WorkImages/nre/seo-laptop-1.webp";
import seoLaptop2 from "../WorkImages/nre/seo-laptop-2.webp";
import seoLaptop3 from "../WorkImages/nre/seo-laptop-3.webp";
import seoLaptop4 from "../WorkImages/nre/seo-laptop-4.webp";
import tankCreative1 from "../WorkImages/nre/tank-creative-1.webp";
import tankCreative2 from "../WorkImages/nre/tank-creative-2.webp";
import tankCreative3 from "../WorkImages/nre/tank-creative-3.webp";
import fuelTankPhoto from "../WorkImages/nre/fuel-tank-photo.webp";
import pebAd1 from "../WorkImages/nre/peb-ad-1.webp";
import pebAd2 from "../WorkImages/nre/peb-ad-2.webp";
import pebAd3 from "../WorkImages/nre/peb-ad-3.webp";
import laptopA from "../WorkImages/nre/laptop-ai-overview.png";
import laptopB from "../WorkImages/nre/laptop-local-pack.png";
import tankEngageImg from "../WorkImages/nre/ga4-section-tank.webp";
import localMapImg from "../WorkImages/nre/local-rankings-geogrid.webp";

/* ------------------------------------------------------------------
 * NRE_ASSETS: every image slot for this case study lives here.
 * Swap the imports above for final assets later; nothing else changes.
 * ------------------------------------------------------------------ */
export const NRE_ASSETS = {
  hero: heroImg,
  tankStrip: tankStripImg,
  tankPhoto: tankPhotoImg,
  pebAdCreatives: [
    { image: pebAd1, title: "PEB ad: Need a Reliable Partner for Your Next Industrial Building?" },
    { image: pebAd2, title: "PEB ad: Planning a Steel Building Project?" },
    { image: pebAd3, title: "PEB ad: Pre-Engineered Buildings (PEB)" },
  ],
  tankAdCreatives: [
    { image: tankCreative1, title: "Underground fuel tank ad: The Tank You Choose Today Matters for Years" },
    { image: tankCreative2, title: "Underground fuel tank ad: The Right Underground Tank Can Save Time, Cost & Future Maintenance" },
    { image: tankCreative3, title: "Underground fuel tank ad: Another Milestone in Industrial Infrastructure" },
  ],
  fuelTankAerial: fuelTankPhoto, // portrait tank photo supplied by client // TODO: swap for an aerial photo of the underground tanks
  seoSteelBanner: seoBannerImg, // TODO: swap for a final dark steel-coil photograph
  seoLaptopMockups: [
    { image: seoLaptop1, title: "Search results: PEB for food processing plants in Hyderabad" },
    { image: seoLaptop2, title: "Search results: PEB for EV manufacturing" },
    { image: seoLaptop3, title: "Search results: PEB for automobile manufacturing plants" },
    { image: seoLaptop4, title: "Search results: PEB for EV manufacturing (angled view)" },
  ],
  seoTankEngagement: tankEngageImg,
  seoGrowthChart: seoChartImg,
  seoLocalRankingsMap: localMapImg,
  laptopSerp: laptopImg,
  geoGrid: geoGridImg,
  seoChart: seoChartImg,
  googleChart: googleChartImg,
  impactBg: impactBgImg,
  impactRoofBackdrop: impactRoofBgImg, // full-bleed PEB roof backdrop supplied by client
  nreLogo: nreLogoImg, // NRE brand logo supplied by client
  liveSiteUrl: "https://nreindustries.com/",
  challengeTankCutout: tankCutoutImg, // transparent cutout supplied by client
};

const src = (img) => (img && typeof img === "object" ? img.src : img);

/* ---------- small helpers ---------- */

function Eyebrow({ children, tone = "blue" }) {
  return <p className={`nre-case-eyebrow nre-case-eyebrow--${tone}`}>{children}</p>;
}

function PerfTable({ rows, total }) {
  return (
    <div className="nre-case-perf">
      <div className="nre-case-perf__row nre-case-perf__head">
        <span>Campaign</span>
        <span>Leads</span>
        <span>Ad Spend</span>
        <span>Cost per Lead</span>
      </div>
      {rows.map((r) => (
        <div className="nre-case-perf__row" key={r[0]}>
          {r.map((cell, i) => (
            <span key={i}>{cell}</span>
          ))}
        </div>
      ))}
      {total && (
        <div className="nre-case-perf__row nre-case-perf__total">
          {total.map((cell, i) => (
            <span key={i}>{cell}</span>
          ))}
        </div>
      )}
    </div>
  );
}

const CAROUSEL_COPIES = 4;

/* Looping ad carousel: auto-advances every 2s, click/touch drag scrubs it,
   pauses on hover and while dragging. Horizontal only; page scroll is untouched. */
function AdCarousel({ items, tall = false, variant }) {
  const n = items.length;
  const viewportRef = useRef(null);
  const drag = useRef(null);
  const [pos, setPos] = useState(0);
  const [step, setStep] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [dragPx, setDragPx] = useState(null);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  // Only run the carousel once it is actually on screen; until then it stays parked at rest.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setIsInView(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const track = viewportRef.current;
      const first = track?.firstElementChild;
      if (first) {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        setStep(first.offsetWidth + gap);
      }
    };
    measure();
    // Re-measure whenever the card or track size changes (window resize, rotation, breakpoint change)
    // so the step always equals one card plus the gap.
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro && viewportRef.current) {
      ro.observe(viewportRef.current);
      if (viewportRef.current.firstElementChild) ro.observe(viewportRef.current.firstElementChild);
    }
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Auto-advance: 2s per card, only while on screen, and not while hovered or dragged.
  useEffect(() => {
    if (!isInView || paused || dragPx !== null) return;
    const t = setTimeout(() => setPos((p) => p + 1), 2000);
    return () => clearTimeout(t);
  }, [pos, isInView, paused, dragPx]);

  // Re-enable the glide after an instant wrap-around jump.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const wrap = (p) => ((p % n) + n) % n;

  const onTransitionEnd = () => {
    if (pos < 0 || pos >= n) {
      setAnimate(false);
      setPos(wrap(pos));
    }
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, pos };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragPx(0);
  };

  const onPointerMove = (e) => {
    if (drag.current) setDragPx(e.clientX - drag.current.x);
  };

  const endDrag = () => {
    if (!drag.current) return;
    const target = drag.current.pos - Math.round((dragPx ?? 0) / step);
    drag.current = null;
    setDragPx(null);
    setPos(target);
  };

  const transform = -(pos + n) * step + (dragPx ?? 0);
  // No glide until the card step is measured, so the track never animates into its resting position on load.
  const transition =
    step && animate && dragPx === null ? "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)" : "none";

  const slides = Array.from({ length: n * CAROUSEL_COPIES }, (_, i) => items[i % n]);

  return (
    <div
      ref={rootRef}
      className={`nre-case-carousel${tall ? " nre-case-carousel--tall" : ""}${variant ? ` nre-case-carousel--${variant}` : ""}${dragPx !== null ? " is-dragging" : ""}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => {
        endDrag();
        setPaused(false);
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDragStart={(e) => e.preventDefault()}
    >
      <div
        className="nre-case-carousel__track"
        ref={viewportRef}
        style={{ transform: `translate3d(${transform}px, 0, 0)`, transition }}
        onTransitionEnd={onTransitionEnd}
      >
        {slides.map((item, i) => (
          <figure className="nre-case-carousel__slide" key={i}>
            <img src={src(item.image)} alt={item.title} draggable={false} />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* Section 5 phase tabs: vertical tab list with a crossfading content panel. */
const PEB_PHASES = [
  {
    num: "01",
    title: "Launching Meta Ads and Understanding the Audience",
    heading: "Building A Qualification-focused Lead Generation Strategy",
    paragraphs: [
      "We began with Meta Ads, allocating an initial daily budget of ₹600.",
      "The first campaigns used video and single-image creatives to reach C-level executives, structural engineers and professionals interested in construction and development.",
      "We introduced Meta instant forms with basic qualification questions to understand incoming project requirements.",
      "The campaigns started generating enquiries at an initial cost per lead of approximately ₹218. However, the enquiry data revealed a gap that many prospects were looking for PEB structures below 5,000 sq. ft., which did not align with the preferred project requirements.",
      "The initial challenge was not lead generation but lead relevance.",
      "This helped us identify that interest-based targeting alone was not enough. We needed to qualify prospects based on their actual project requirements.",
    ],
  },
  {
    num: "02",
    title: "Refining Targeting to Improve Lead Quality",
    heading: "Refining Targeting to Improve Lead Quality",
    paragraphs: [
      "After analysing incoming enquiries and discussing the gaps with NRE's sales team, we refined the campaign strategy.",
      "We shifted the focus towards projects above 10,000 sq. ft. and introduced Telugu-language creatives to connect more effectively with the regional audience.",
      "We also made OTP verification mandatory before form submission and introduced conditional logic in Meta Instant Forms to filter out prospects with smaller project requirements.",
      "These changes helped create a more structured enquiry process and reduced the likelihood of receiving submissions that did not match the project's requirements.",
    ],
  },
  {
    num: "03",
    title: "Moving Towards Larger PEB Projects",
    heading: "Moving Towards Larger PEB Projects",
    paragraphs: [
      "As the campaign strategy evolved, we further refined the targeting to focus on projects above 50,000 sq. ft. The daily advertising budget was increased from ₹600 to ₹1,000.",
      "This shift was intended to reach businesses with larger industrial and commercial construction requirements.",
      "With more specific project-size filters and tighter targeting, the campaigns became more selective. The cost per lead varied across campaigns, reflecting the shift towards a narrower audience and larger project requirements.",
      "The priority was to improve the relevance of enquiries rather than pursue lead volume alone.",
    ],
  },
];

function PebPhases() {
  const [active, setActive] = useState(0);
  const current = PEB_PHASES[active];
  return (
    <div className="nre-case-phase">
      <div className="nre-case-phase__card-wrap">
        <span className="nre-case-phase__label">Performance Marketing</span>
        <div className="nre-case-phase__card">
          <div className="nre-case-phase__head">ADS for PEB STRUCTURES</div>
          <div role="tablist" aria-label="PEB phases" className="nre-case-phase__tabs">
            {PEB_PHASES.map((p, i) => (
              <button
                key={p.num}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`nre-case-phase__tab${i === active ? " is-active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="nre-case-phase__num">
                  {p.num}
                  <span className="nre-case-phase__word">Phase</span>
                </span>
                <span className="nre-case-phase__title">{p.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="nre-case-phase__panel" key={active} role="tabpanel">
        <h3>{current.heading}</h3>
        {current.paragraphs.map((p) => (
          <p className="nre-case-body" key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}


function Stat({ value, label, dark }) {
  return (
    <div className={`nre-case-stat${dark ? " nre-case-stat--dark" : ""}`}>
      <span className="nre-case-stat__value">{value}</span>
      <span className="nre-case-stat__label">{label}</span>
    </div>
  );
}

/* Scroll-triggered entrance helpers (Google Ads block). */
function useInViewOnce(ref, amount = 0.25) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen || !ref.current) {
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: amount }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, amount, seen]);
  return seen;
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Counts from 0 to `to` over 1400ms with an ease-out cubic, once `run` is true. */
function CountUp({ to, decimals = 0, prefix = "", suffix = "", run }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (prefersReducedMotion()) {
      const frame = requestAnimationFrame(() => setVal(to));
      return () => cancelAnimationFrame(frame);
    }
    let frame;
    let start;
    const step = (now) => {
      if (start === undefined) start = now;
      const p = Math.min((now - start) / 1400, 1);
      setVal(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [run, to]);
  const formatted = decimals
    ? val.toFixed(decimals)
    : Math.round(val).toLocaleString("en-US");
  return (
    <span className="nre-case-count">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* Section 8 bar chart. Bar heights are ILLUSTRATIVE (no daily data supplied). */
const IMPRESSION_BARS = [
  { d: "10", m: "Mar", h: 22 }, { d: "26", m: "Mar", h: 30 }, { d: "11", m: "Apr", h: 26 },
  { d: "27", m: "Apr", h: 34 }, { d: "13", m: "May", h: 28 }, { d: "29", m: "May", h: 36 },
  { d: "14", m: "Jun", h: 32 }, { d: "30", m: "Jun", h: 40 }, { d: "16", m: "Jul", h: 100, peak: true },
  { d: "01", m: "Aug", h: 38 }, { d: "17", m: "Aug", h: 34 }, { d: "02", m: "Sep", h: 30 },
  { d: "18", m: "Sep", h: 36 }, { d: "04", m: "Oct", h: 42 }, { d: "20", m: "Oct", h: 96, peak: true },
  { d: "02", m: "Nov", h: 28 },
];

function ImpressionsChart({ run }) {
  return (
    <div className={`nre-case-chart${run ? " is-in" : ""}`}>
      <div className="nre-case-chart__labels">
        <span>Impressions over time</span>
        <span>Paid search</span>
      </div>
      <div className="nre-case-chart__plot">
        <div className="nre-case-chart__y">
          <span>High</span>
          <span>Low</span>
        </div>
        <div className="nre-case-chart__right">
          <div className="nre-case-chart__area">
            {IMPRESSION_BARS.map((b) => (
              <div className="nre-case-chart__col" key={b.d + b.m} style={{ "--h": `${b.h}%` }}>
                {b.peak && <span className="nre-case-chart__peak">Peak</span>}
                <span
                  className={`nre-case-chart__bar${b.peak ? " is-peak" : ""}`}
                  style={{ transitionDelay: `${IMPRESSION_BARS.indexOf(b) * 35}ms` }}
                />
              </div>
            ))}
          </div>
          <div className="nre-case-chart__ticks">
            {IMPRESSION_BARS.map((b) => (
              <span key={b.d + b.m}>
                {b.d}
                <br />
                {b.m}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="nre-case-chart__foot nre-case-body">
        Campaign period grouped in ~15-week buckets (exact dates shown).
      </p>
    </div>
  );
}

function MiniKpi({ icon: Icon, to, decimals = 0, suffix = "", label, run }) {
  return (
    <div className="nre-case-mini">
      <span className="nre-case-mini__icon"><Icon size={16} aria-hidden="true" /></span>
      <span className="nre-case-mini__value">
        <CountUp to={to} decimals={decimals} suffix={suffix} run={run} />
      </span>
      <span className="nre-case-mini__label">{label}</span>
    </div>
  );
}

const NAV_SECTIONS = [
  ["#challenge", "The Challenge"],
  ["#peb-ads", "PEB Ads"],
  ["#fuel-tank-ads", "Fuel Tank Ads"],
  ["#seo", "SEO"],
  ["#social-media", "Social Media"],
  ["#impact", "Impact"],
];

/* ---------- main page ---------- */

export default function NRECaseStudy() {
  const lenisRef = useContext(LenisContext);
  const googlePerfRef = useRef(null);
  const googleRun = useInViewOnce(googlePerfRef, 0.25);
  const seoKpiRef = useRef(null);
  const seoRun = useInViewOnce(seoKpiRef, 0.25);
  const navRef = useRef(null);
  const [navVisible, setNavVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  useEffect(() => {
    // Show the floating section dock once the visitor scrolls past the hero start,
    // and hide it once the closing roof-card section enters the lower half of the screen.
    const update = () => {
      const vh = window.innerHeight;
      const started = window.scrollY > 40;
      const closingCard = document.querySelector(".nre-case-impact-card-section");
      const closingReached = closingCard ? closingCard.getBoundingClientRect().top < vh * 0.65 : false;
      setNavVisible(started && !closingReached);

      let current = "";
      for (const [href] of NAV_SECTIONS) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= vh * 0.45) {
          current = href;
        }
      }
      setActiveSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !activeSection) return;
    const activeEl = nav.querySelector(`a[href="${activeSection}"]`);
    if (!activeEl) return;
    const left = activeEl.offsetLeft - (nav.clientWidth - activeEl.clientWidth) / 2;
    nav.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeSection]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    setActiveSection(href);
    const lenis = lenisRef?.current;
    if (typeof lenis?.scrollTo === "function") {
      lenis.scrollTo(target, {
        offset: -24,
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 24);
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const socialLowerRef = useRef(null);
  const socialRun = useInViewOnce(socialLowerRef, 0.25);
  const linkedinRef = useRef(null);
  const linkedinRun = useInViewOnce(linkedinRef, 0.25);

  return (
    <main className="nre-case">
      <nav
        ref={navRef}
        className={`nre-case-sticky-nav${navVisible ? " is-visible" : ""}`}
        aria-label="Case study sections"
      >
        {NAV_SECTIONS.map(([href, label]) => (
          <a
            key={href}
            href={href}
            className={activeSection === href ? "is-active" : undefined}
            aria-current={activeSection === href ? "location" : undefined}
            onClick={(e) => handleNavClick(e, href)}
          >
            {label}
          </a>
        ))}
      </nav>
      {/* 1. Hero */}
      <section className="nre-case-hero" style={{ backgroundImage: `url(${src(NRE_ASSETS.hero)})` }}>
        <div className="nre-case-hero__scrim" />
        <div className="nre-case-hero__inner">
          <Eyebrow tone="light">
            <span className="nre-case-hero__brand">NRE Industries</span>
            <span>{" // PEB + INDUSTRIAL STORAGE"}</span>
          </Eyebrow>
          <h1>
            Driving Business Growth.
            <br />
            Delivering ₹4 Crore in Revenue.
          </h1>
          <p className="nre-case-body">
            A focused digital growth system built around real project requirements across paid
            media, search and social.
          </p>
        </div>
      </section>

      {/* 2. Key outcomes */}
      <section className="nre-case-hero-outcomes nre-case-white" aria-label="Key campaign outcomes">
        <div className="nre-case-hero-outcomes__grid">
          <div className="nre-case-hero-outcomes__item nre-case-hero-outcomes__item--revenue">
            <p className="nre-case-hero-outcomes__value">₹4 Cr</p>
            <p className="nre-case-hero-outcomes__label">Revenue from one data<br />centre fuel tank project</p>
          </div>
          <div className="nre-case-hero-outcomes__item">
            <p className="nre-case-hero-outcomes__value">331</p>
            <p className="nre-case-hero-outcomes__label">Meta Ads leads across PEB<br />and fuel tanks</p>
          </div>
          <div className="nre-case-hero-outcomes__item">
            <p className="nre-case-hero-outcomes__value">30.72%</p>
            <p className="nre-case-hero-outcomes__label">Share of website visits from<br />organic search</p>
          </div>
          <div className="nre-case-hero-outcomes__item">
            <p className="nre-case-hero-outcomes__value">148,059</p>
            <p className="nre-case-hero-outcomes__label">Organic social views, up<br />from 26,250</p>
          </div>
        </div>
      </section>

      {/* 3. Overview & services */}
      <section className="nre-case-overview nre-case-white">
        <div className="nre-case-grid">
          <aside className="nre-case-grid__left">
            <p className="nre-case-services__label nre-case-body">Services Provided</p>
            <div className="nre-case-pills">
              {["Performance Marketing", "SEO", "Organic Social Media", "Website", "UI/UX"].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="nre-case-forbes" aria-label="Featured on Forbes">
              <a
                className="nre-case-forbes__feature-link"
                href="https://pebpro.in/blog/founder-got-featured-on-forbes-india/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Read NRE's Forbes feature"
              >
                <span className="nre-case-forbes__top">
                  <img className="nre-case-forbes__nre" src={src(NRE_ASSETS.nreLogo)} alt="NRE" />
                  <span>Featured on</span>
                </span>
                <span className="nre-case-forbes__wordmark">Forbes</span>
              </a>
            </div>
          </aside>
          <div className="nre-case-grid__right">
            <h2>From Zero Paid Advertising to Generating ₹4 Crore in Storage Tank Revenue</h2>
            <p className="nre-case-overview__intro nre-case-body">
              Established in 1997, NRE Industries LLP has built its expertise across engineering,
              manufacturing and industrial infrastructure. It offers Pre-Engineered Building (PEB)
              structures, Civil Infrastructure, Heavy Structural Steel and Underground fuel storage
              tank solutions.
            </p>
            <dl className="nre-case-meta">
              <div>
                <dt>Industry</dt>
                <dd>Industrial Infrastructure &amp; Construction</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>Pre-Engineered Building (PEB) Structures &amp; Underground Fuel Storage Tanks</dd>
              </div>
            </dl>
            <a
              className="nre-case-live-link"
              href={NRE_ASSETS.liveSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live Site →
            </a>
          </div>
        </div>
      </section>

      {/* 4. The challenge */}
      <section className="nre-case-challenge-wrap" id="challenge">
        <div className="nre-case-challenge-card">
          <div className="nre-case-challenge-card__left">
            <div>
              <span className="nre-case-challenge-card__label">The Challenge</span>
              <h2>
                Building A Digital Growth
                <br />
                Strategy From Scratch.
              </h2>
            </div>
            <img
              className="nre-case-challenge-card__tank"
              src={src(NRE_ASSETS.challengeTankCutout)}
              alt="Underground fuel storage tank"
            />
          </div>
          <div className="nre-case-challenge-card__right">
            <p className="nre-case-body">
              NRE&apos;s PEB solutions have also been promoted under the identity PEB PRO by NRE. The
              digital marketing strategy brought these PEB offerings together with NRE&apos;s underground
              fuel tank business in one coordinated growth effort.
            </p>
            <p className="nre-case-body">
              At the start of the engagement, there was no established paid advertising strategy or
              campaign performance history. We had to build the approach from the ground up,
              understand NRE&apos;s business requirements and identify the audiences most likely to have
              relevant project needs.
            </p>
            <p className="nre-case-body">
              The central challenge was lead relevance, not simply lead generation. NRE wanted to
              reach businesses with genuine requirements for large-scale industrial and commercial
              projects. We addressed this through focused PEB and storage tank campaigns, supported
              by SEO and organic social media.
            </p>
          </div>
        </div>
      </section>

      {/* 5. 01 PEB structures */}
      <section className="nre-case-white nre-case-peb" id="peb-ads">
        <div className="nre-case-peb__inner">
          <PebPhases />

          <div className="nre-case-peb__table">
            <h3 className="nre-case-block__heading">Meta Ads Campaign Performance: PEB Structures</h3>
            <PerfTable
              rows={[
                ["PEB Structures - 16 Feb 2026*", "75", "₹16,405.85", "₹218.75"],
                ["PEB Structures - 16 May 2026", "34", "₹4,922.65", "₹144.78"],
                ["PEB Structures - 30 June 2026", "40", "₹16,944.39", "₹423.61"],
                ["PEB Structures - 10 Aug 2026", "102", "₹33,105.43", "₹324.56"],
              ]}
              total={["Total", "251", "₹71,378.32", "₹284.4"]}
            />
            <p className="nre-case-perf__caption nre-case-body">
              Across the campaigns, the strategy evolved from broad interest-based targeting to more
              specific project-size qualification. This helped align advertising activity more closely
              with the PEB requirements NRE wanted to attract.
            </p>
          </div>

          <AdCarousel items={NRE_ASSETS.pebAdCreatives} />
        </div>
      </section>

      {/* 6. 02 Underground fuel tanks */}
      <section className="nre-case-tanks" id="fuel-tank-ads">
        <div className="nre-case-tanks__inner">
          <p className="nre-case-tanks__eyebrow nre-case-body">ADS for Underground Fuel Tanks</p>
          <div className="nre-case-tanks__card">
            <img
              className="nre-case-tanks__photo"
              src={src(NRE_ASSETS.fuelTankAerial)}
              alt="Underground fuel storage tank"
            />
            <h3>Reaching High-value Industrial Requirements</h3>
            <p className="nre-case-tanks__sub nre-case-body">Phase 4: Expanding into Underground Fuel Tank Campaigns</p>
            <p className="nre-case-body">
              Alongside the PEB campaigns, we developed a separate Meta Ads approach for NRE&apos;s
              Underground Fuel Tank solutions.
            </p>
            <p className="nre-case-body">
              We started with a daily budget of ₹900, primarily targeting data centres and relevant
              industrial businesses through detailed audience targeting.
            </p>
            <p className="nre-case-body">
              The initial campaign promoted 10,000-litre underground fuel tanks. However, incoming
              enquiries helped us identify a mismatch between the advertised capacity and the
              requirements businesses were exploring.
            </p>
            <p className="nre-case-body">Based on these insights, we adjusted the campaign communication.</p>
            <p className="nre-case-body">
              We shifted the messaging towards 25,000-litre tanks and subsequently expanded
              geographical targeting beyond Hyderabad to reach businesses looking for 50,000-litre
              capacity tanks. This allowed the campaigns to address a wider range of industrial
              requirements and communicate more relevant product capacities to potential buyers.
            </p>
          </div>

          <div className="nre-case-tanks__table">
            <h3 className="nre-case-block__heading">Meta Ads Campaign Performance: Underground Fuel Tanks</h3>
            <PerfTable rows={[["Industrial Storage Tanks - 29 June 2026", "80", "₹27,120.76", "₹339.01"]]} />
          </div>

          <AdCarousel items={NRE_ASSETS.tankAdCreatives} tall />
        </div>
      </section>

      {/* 7. Business outcome */}
      <section className="nre-case-outcome">
        <div className="nre-case-outcome__banner">
          <div className="nre-case-outcome__grid">
            <div className="nre-case-outcome__left">
              <p className="nre-case-outcome__value">₹4 Cr</p>
              <p className="nre-case-outcome__label">Revenue for NRE</p>
            </div>
            <div className="nre-case-outcome__copy">
              <h2>The Business Outcome</h2>
              <p className="nre-case-body">
                A significant business outcome emerged from NRE&apos;s Underground fuel tank business: a data
                centre project requiring a double-insulated HSD (High-Speed Diesel) tank generated ₹4
                crore in revenue for NRE.
              </p>
              <p className="nre-case-body nre-case-outcome__confidentiality">The customer&apos;s identity is withheld for confidentiality.</p>
              <p className="nre-case-body">This outcome highlights the importance of understanding specialised industrial requirements and aligning product communication with the needs of the businesses being targeted.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Google Ads & LinkedIn */}
      <section className="nre-case-google">
        <div className="nre-case-google__inner">
          <p className="nre-case-google__eyebrow nre-case-body">Google Ads &amp; LinkedIn</p>
          <h2>Exploring Additional Acquisition Channels</h2>
          <p className="nre-case-body">
            Alongside Meta Ads, we experimented with Google Ads and LinkedIn to evaluate their potential
            for reaching industrial decision-makers.
          </p>
          <p className="nre-case-body">
            Our keyword research indicated relatively limited search demand for specialised industrial
            services. We therefore approached Google Ads as a supporting channel to capture existing search
            demand, while Meta Ads helped us reach and discover relevant business audiences.
          </p>
          <p className="nre-case-body">
            For Google Ads, we developed a dedicated, mobile-optimised landing page to provide a more
            focused experience for potential customers.
          </p>

          <div className="nre-case-google__perf" ref={googlePerfRef}>
            <h3 className="nre-case-google__title">Google Ads Performance</h3>
            <p className="nre-case-google__period nre-case-body">
              During the reported period of <strong>10 March to 2 November 2026</strong>, the campaigns
              recorded:
            </p>

            <div className="nre-case-google__hero">
              <div className="nre-case-google__big">
                <span className="nre-case-google__num">
                  <CountUp to={15.1} decimals={1} run={googleRun} />
                  <span className="nre-case-google__unit">K</span>
                </span>
                <span className="nre-case-google__big-label">Impressions</span>
              </div>
              <ImpressionsChart run={googleRun} />
            </div>

            <div className="nre-case-google__kpis">
              <div>
                <span className="nre-case-google__kpi"><CountUp to={1160} run={googleRun} /></span>
                <span className="nre-case-google__kpi-label">Clicks</span>
              </div>
              <div>
                <span className="nre-case-google__kpi"><CountUp to={92} run={googleRun} /></span>
                <span className="nre-case-google__kpi-label">Recorded Conversions</span>
              </div>
              <div>
                <span className="nre-case-google__kpi"><CountUp to={565} prefix="₹" run={googleRun} /></span>
                <span className="nre-case-google__kpi-label">average cost per recorded conversion</span>
              </div>
              <div>
                <span className="nre-case-google__kpi"><CountUp to={52000} prefix="₹" run={googleRun} /></span>
                <span className="nre-case-google__kpi-label">Approximately in Advertising Spend</span>
              </div>
            </div>
          </div>

          <div className="nre-case-google__linkedin">
            <p className="nre-case-body">
              We also experimented with LinkedIn to reach relevant professional and business audiences.
            </p>
            <p className="nre-case-body">
              While these platforms provided additional opportunities to connect with potential industrial
              buyers, their lead-generation outcomes did not meet the expectations set for the campaigns.
            </p>
            <p className="nre-case-body">
              The results helped us understand the challenges of generating enquiries in a specialised
              industrial market and where advertising efforts could be better prioritised.
            </p>
          </div>
        </div>
      </section>

      {/* 9. SEO: top banner with overlapping keyword table */}
      <section className="nre-case-seo-top" id="seo">
        <div
          className="nre-case-seo-top__banner"
          style={{ backgroundImage: `url(${src(NRE_ASSETS.seoSteelBanner)})` }}
        >
          <div className="nre-case-seo-top__scrim" />
          <div className="nre-case-seo-top__inner">
            <div className="nre-case-seo-top__left">
              <span className="nre-case-seo-top__pill">SEO</span>
              <h2>Strengthening Organic Search Visibility</h2>
              <p className="nre-case-seo-top__sub nre-case-body">Building a Stronger Presence Across Industrial Search Terms</p>
            </div>
            <div className="nre-case-seo-top__right">
              <p className="nre-case-body">
                Alongside paid campaigns, we worked on improving organic search visibility across NRE&apos;s
                business offerings.
              </p>
              <p className="nre-case-body">
                The SEO strategy included technical optimisation, location-based keyword targeting,
                commercial landing pages, relevant content development and internal linking.
              </p>
              <p className="nre-case-body">
                Our keyword focus covered PEB vendors, PEB manufacturers, warehouse construction, design and
                detailing services, as well as underground fuel storage tanks and diesel storage tank
                manufacturers.
              </p>
              <p className="nre-case-body">
                Some PEB-related website and search assets used the PEB PRO by NRE identity during this work.
                These activities formed part of the broader effort to strengthen the online visibility of
                NRE&apos;s business offerings.
              </p>
              <h4 className="nre-case-seo-top__kw-title">Keyword Ranking Improvements</h4>
              <p className="nre-case-seo-top__intro nre-case-body">
                Keyword tracking recorded improvements across several targeted search terms:
              </p>
            </div>
          </div>
        </div>

        <div className="nre-case-seo-table">
          <div className="nre-case-seo-table__card">
            <div className="nre-case-seo-table__row nre-case-seo-table__head">
              <span>Targeted Keyword</span>
              <span>Earlier Position</span>
              <span>Recorded Position</span>
            </div>
            {[
              ["PEB vendors Hyderabad", "26", "6"],
              ["PEB company in Hyderabad", "35", "14"],
              ["PEB detailing services Hyderabad", "8", "6"],
              ["PEB warehouse Andhra Pradesh", "Not available", "1"],
              ["Warehouse construction Andhra Pradesh", "Not available", "2"],
            ].map((r) => (
              <div className="nre-case-seo-table__row" key={r[0]}>
                <span>{r[0]}</span>
                <span>{r[1]}</span>
                <span>{r[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SEO lower half: laptop carousel, GSC/GA4 KPIs, growth and local rankings */}
      <section className="nre-case-seo-lower">
        <div className="nre-case-seo-lower__inner">
          <AdCarousel
            items={NRE_ASSETS.seoLaptopMockups}
            variant="laptop"
          />
          <p className="nre-case-seo-lower__caption nre-case-seo-lower__caption--laptop nre-case-body">
            We also worked on search terms related to underground fuel storage tanks and diesel storage
            tank manufacturers, extending the organic search strategy across the company&apos;s service
            categories.
          </p>

          <div className="nre-case-seo-lower__kpis" ref={seoKpiRef}>
            <div className="nre-case-kpi-col">
              <h4 className="nre-case-kpi-col__title">Google Search Console Performance</h4>
              <p className="nre-case-kpi-col__sub nre-case-body">During the reported period, the website recorded:</p>
              <div className="nre-case-mini-grid">
                <MiniKpi icon={FiEye} to={19.5} decimals={1} suffix="K" label="Impressions" run={seoRun} />
                <MiniKpi icon={FiMousePointer} to={661} label="Clicks" run={seoRun} />
                <MiniKpi icon={FiTrendingUp} to={3.4} decimals={1} suffix="%" label="Click-through rate" run={seoRun} />
                <MiniKpi icon={FiKey} to={12.8} decimals={1} label="Average search position" run={seoRun} />
              </div>
            </div>

            <div className="nre-case-kpi-col">
              <h4 className="nre-case-kpi-col__title">Google Analytics 4 Performance</h4>
              <p className="nre-case-kpi-col__sub nre-case-body">Organic search contributed:</p>
              <div className="nre-case-mini-grid">
                <MiniKpi icon={FiRadio} to={1188} label="Sessions" run={seoRun} />
                <MiniKpi icon={FiFileText} to={30.72} decimals={2} suffix="%" label="Of total website visits" run={seoRun} />
                <MiniKpi icon={FiUser} to={718} label="Engaged sessions" run={seoRun} />
                <MiniKpi icon={FiClock} to={60.44} decimals={2} suffix="%" label="Engagement rate" run={seoRun} />
              </div>
            </div>

            <div
              className="nre-case-engage"
              style={{ backgroundImage: `url(${src(NRE_ASSETS.seoTankEngagement)})` }}
            >
              <div className="nre-case-engage__scrim" />
              <div className="nre-case-engage__text">
                <span className="nre-case-engage__num"><CountUp to={50} run={seoRun} /></span>
                <span className="nre-case-engage__label">Seconds average engagement time</span>
              </div>
            </div>
          </div>
          <p className="nre-case-seo-lower__caption nre-case-seo-lower__caption--laptop nre-case-body">
            Organic search became the second-largest source of website traffic, indicating its
            contribution to search visibility and website discovery
          </p>

          <div className="nre-case-seo-lower__charts">
            <div>
              <p className="nre-case-seo-lower__label nre-case-body">Overall SEO Growth:</p>
              <div className="nre-case-chart-card nre-case-chart-card--dark">
                <img src={src(NRE_ASSETS.seoGrowthChart)} alt="PEB PRO overall SEO growth chart" />
              </div>
            </div>
            <div>
              <p className="nre-case-seo-lower__label nre-case-body">Local rankings:</p>
              <div className="nre-case-chart-card nre-case-chart-card--map">
                <img src={src(NRE_ASSETS.seoLocalRankingsMap)} alt="Hyderabad local rankings geo-grid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Organic social: top block */}
      <section className="nre-case-white nre-case-social" id="social-media">
        <div className="nre-case-social__top">
          <p className="nre-case-social__eyebrow nre-case-body">Organic Social Media</p>
          <h2>Building Visibility And Industry Credibility</h2>
          <p className="nre-case-social__sub nre-case-body">Turning Engineering Expertise into Consistent Digital Communication</p>
          <p className="nre-case-body">
            For an industrial business, social media provides an opportunity to demonstrate technical
            capabilities, showcase project experience and communicate credibility to potential buyers.
          </p>
          <p className="nre-case-body">
            We developed organic content around NRE&apos;s industrial projects, PEB applications, manufacturing
            capabilities, engineering expertise and business updates.
          </p>
          <p className="nre-case-body">
            The content strategy focused on making the company&apos;s work more visible and communicating its
            capabilities to audiences connected to industrial construction and infrastructure.
          </p>
          <h3 className="nre-case-social__perf-title">Organic Social Media Performance</h3>
          <p className="nre-case-social__period nre-case-body">
            Between <strong><em>April and September 2026</em></strong>, NRE&apos;s organic social media content recorded:
          </p>
        </div>

      </section>

      {/* 10 (lower). Views + concentric reach graphic */}
      <section className="nre-case-social-lower" ref={socialLowerRef}>
        <div className="nre-case-social-lower__inner">
          <div>
            <div className="nre-case-social-lower__stat">
              <span className="nre-case-social-lower__big"><CountUp to={148059} run={socialRun} /></span>
              <span className="nre-case-social-lower__word">Views</span>
            </div>
            <p className="nre-case-body">
              Compared with the previous reporting period, reach increased by <strong>577.9%</strong> and
              interactions increased by <strong>211.6%</strong>.
            </p>
            <p className="nre-case-body">
              Content views also increased from 26,250 between September 2025 and March 2026 to 148,059
              between April and September 2026.
            </p>
          </div>

          <div className="nre-case-reach" role="img" aria-label="Reach growth: plus 577.9 percent">
            <span className="nre-case-reach__ring nre-case-reach__ring--outer" />
            <span className="nre-case-reach__ring nre-case-reach__ring--inner" />
            <div className="nre-case-reach__core">
              <span className="nre-case-reach__value"><CountUp to={577.9} decimals={1} prefix="+" suffix="%" run={socialRun} /></span>
              <span className="nre-case-reach__label">Reach growth</span>
            </div>
            <div className="nre-case-orbit nre-case-orbit--inner" style={{ "--r": "130px", "--start": "-35deg", "--dur": "20s" }}>
              <div className="nre-case-orbit__arm">
                <div className="nre-case-orbit__pill">
                  Approximately
                  <br />
                  <CountUp to={1200} run={socialRun} /> interactions
                </div>
              </div>
            </div>
            <div className="nre-case-orbit nre-case-orbit--outer" style={{ "--r": "170px", "--start": "85deg", "--dur": "20s" }}>
              <div className="nre-case-orbit__arm">
                <div className="nre-case-orbit__pill">
                  <CountUp to={74300} run={socialRun} /> people
                  <br />
                  reached
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 (lower). Organic LinkedIn performance */}
      <section className="nre-case-linkedin-band" ref={linkedinRef}>
        <div className="nre-case-linkedin-band__strip">
          <div className="nre-case-linkedin-band__inner">
            <div className="nre-case-linkedin-band__head">
              <h3>Organic LinkedIn Performance</h3>
            </div>
            <p className="nre-case-linkedin-band__date nre-case-body">
              Between <strong><em>December 2025 and 14 October 2026</em></strong>, the LinkedIn presence recorded:
            </p>
            <div className="nre-case-linkedin-band__kpis">
              <div>
                <span className="nre-case-linkedin-band__num"><CountUp to={57846} run={linkedinRun} /></span>
                <span className="nre-case-linkedin-band__lbl">Impressions</span>
              </div>
              <div>
                <span className="nre-case-linkedin-band__num"><CountUp to={995} run={linkedinRun} /></span>
                <span className="nre-case-linkedin-band__lbl">Reactions</span>
              </div>
              <div>
                <span className="nre-case-linkedin-band__num"><CountUp to={36} run={linkedinRun} /></span>
                <span className="nre-case-linkedin-band__lbl">comments</span>
              </div>
              <div>
                <span className="nre-case-linkedin-band__num"><CountUp to={11} run={linkedinRun} /></span>
                <span className="nre-case-linkedin-band__lbl">Reposts</span>
              </div>
              <div>
                <span className="nre-case-linkedin-band__num"><CountUp to={713} run={linkedinRun} /></span>
                <span className="nre-case-linkedin-band__lbl">New followers</span>
              </div>
            </div>
            <div className="nre-case-linkedin-band__notes">
              <p className="nre-case-body">
                Through consistent industry-focused communication, we strengthened NRE&apos;s organic visibility
                among audiences connected to PEB, EPC, structural steel and industrial construction.
              </p>
              <p className="nre-case-body">
                This provided a consistent platform to showcase engineering capabilities, project experience
                and business updates to a professional audience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. The impact: summary table */}
      <section className="nre-case-impact-top" id="impact">
        <div className="nre-case-impact-top__inner">
          <p className="nre-case-impact-top__eyebrow nre-case-body">The Impact</p>
          <h2>A More Focused Digital Growth Strategy</h2>
          <p className="nre-case-impact-top__lead nre-case-body">
            This digital marketing journey brought together paid advertising, SEO and organic social media to
            strengthen NRE&apos;s online presence and generate relevant business enquiries across its key service
            areas.
          </p>

          <div className="nre-case-summary">
            <div className="nre-case-summary__row nre-case-summary__head">
              <span>Performance Metric</span>
              <span>Result</span>
            </div>
            <div className="nre-case-summary__row">
              <span>PEB structure leads</span>
              <span>251</span>
            </div>
            <div className="nre-case-summary__row">
              <span>Underground fuel storage tank leads</span>
              <span>80</span>
            </div>
            <div className="nre-case-summary__row nre-case-summary__row--bold">
              <span>Total Meta Ads leads</span>
              <span>331</span>
            </div>
            <div className="nre-case-summary__row">
              <span>Total Meta Ads spend</span>
              <span>₹96,199.08</span>
            </div>
            <div className="nre-case-summary__row nre-case-summary__row--last">
              <span>Overall Meta Ads cost per lead</span>
              <span>₹271.23</span>
            </div>
          </div>

          <p className="nre-case-impact-top__p nre-case-body">
            The underground fuel tank business also recorded a significant outcome, with a data centre project
            requiring a double-insulated HSD tank resulting in <strong>₹4 crore in revenue for NRE.</strong>
          </p>
          <p className="nre-case-impact-top__p nre-case-body">
            Beyond paid advertising, organic search contributed 1,188 sessions and 30.72% of total website visits
            during the reported analytics period. Organic social media also recorded 148,059 views between April
            and September 2026.
          </p>
          <p className="nre-case-impact-top__p nre-case-body">
            Together, these activities strengthened NRE&apos;s digital presence across its business offerings and
            provided a more structured approach to reaching relevant industrial audiences.
          </p>
        </div>
      </section>

      {/* 11B. Roof backdrop + overlapping card */}
      <section
        className="nre-case-impact-card-section"
        style={{ backgroundImage: `url(${src(NRE_ASSETS.impactRoofBackdrop)})` }}
      >
        <div className="nre-case-impact-card-section__inner">
          <div className="nre-case-impact-card">
            <h3>HOW WE MADE THE DIFFERENCE?</h3>
            <p className="nre-case-body">The most important part of the process was understanding why certain enquiries were not progressing.</p>
            <p className="nre-case-body">
              By working closely with NRE&apos;s team, we identified gaps in project-size requirements, refined audience
              targeting, introduced stronger form qualification and adjusted product-specific messaging.
            </p>
            <p className="nre-case-body">
              The same learning-led approach informed our work across search and social media. Each channel had a
              distinct role: paid campaigns generated enquiries, SEO improved organic discoverability, and social
              media communicated the company&apos;s capabilities and project experience.
            </p>
            <p className="nre-case-body">The result was a more focused digital marketing approach built around real business requirements.</p>
            <p className="nre-case-impact-card__quote nre-case-body">
              Reach the right businesses. Understand their requirements. Create opportunities that matter.
            </p>
            <p className="nre-case-impact-card__sign nre-case-body">
              <strong>WebAnatomy</strong>
              <br />
              <span>Find Clarity in Chaos.</span>
            </p>
          </div>
          <img className="nre-case-brand-logo" src={src(NRE_ASSETS.nreLogo)} alt="NRE" />
        </div>
      </section>

    </main>
  );
}

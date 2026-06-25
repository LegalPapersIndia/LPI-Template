
// src/Home.jsx
import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, MessageCircle, ArrowUpRight, Sparkles,
  Sun, Moon, Globe, Zap, Shield, Users, Code2,
  Layers, BarChart3, CheckCircle2, Phone, Mail,
} from "lucide-react";

// Image imports
import image1 from "../Asset/pharma.png";
import image2 from "../Asset/agri1.png";
import image3 from "../Asset/Fashion.png";
import image4 from "../Asset/fabri.png";
import image5 from "../Asset/agri.png";
import image6 from "../Asset/food.png";
import image7 from "../Asset/furniture.png";
import image8 from "../Asset/spices.png";
import image9 from "../Asset/chemical.png";
import image10 from "../Asset/software.png";
import image11 from "../Asset/engi.png";
import image13 from "../Asset/Security.png";
import image14 from "../Asset/Househelp.png";
import image15 from "../Asset/Agri3.png";
import image16 from "../Asset/Kitchen.png";

const SAMPLES_DATA = [
  { id: 1,  title: "Agriculture Pro",  category: "Agriculture", image: image5,  link: "https://lpi-agri.vercel.app/",           description: "International & domestic agro-solutions." },
  { id: 2,  title: "Pharmaceuticals",  category: "Pharma",      image: image1,  link: "https://lpi-pharma.vercel.app/",          description: "Corporate medical manufacturing portal." },
  { id: 3,  title: "Fashion Hub",      category: "Fashion",     image: image3,  link: "https://lpi-fashion.vercel.app/",         description: "Modern UI/UX for retail & apparel." },
  { id: 4,  title: "Elite Furniture",  category: "Furniture",   image: image7,  link: "https://lpi-furniture.vercel.app/",       description: "Luxury interior design showcase." },
  { id: 5,  title: "Foodie Delight",   category: "Food",        image: image6,  link: "https://lpi-food-2.vercel.app/",          description: "Interactive menu & ordering system." },
  { id: 6,  title: "Precision Fab",    category: "Industrial",  image: image4,  link: "https://lpi-fabri.vercel.app/",           description: "Heavy metal fabrication services." },
  { id: 7,  title: "Agri Connect",     category: "Agriculture", image: image2,  link: "https://ravindra-kumar.vercel.app/",      description: "Farmer-to-client global platform." },
  { id: 8,  title: "Chemical Labs",    category: "Pharma",      image: image9,  link: "https://lpi-chemical.vercel.app/",        description: "Industrial chemical compound index." },
  { id: 10, title: "Spices of India",  category: "Food",        image: image8,  link: "https://lpi-spices.vercel.app/",          description: "Export quality spice catalog." },
  { id: 11, title: "Software SaaS",    category: "Software",    image: image10, link: "https://lpi-software.vercel.app/",        description: "Modern tech stack landing page." },
  { id: 12, title: "Engineers Hub",    category: "Industrial",  image: image11, link: "https://lpi-engi.vercel.app/",            description: "Civil & Mechanical portfolios." },
  { id: 14, title: "Smart Security",   category: "Security",    image: image13, link: "https://lpi-security.vercel.app/",        description: "Surveillance & protection systems." },
  { id: 15, title: "Help Connect",     category: "Services",    image: image14, link: "https://lpi-househelp.vercel.app/",       description: "Reliable domestic help booking." },
  { id: 16, title: "Green Harvest",    category: "Agriculture", image: image15, link: "https://lpi-agri2.vercel.app/",           description: "Organic farming digital portal." },
  { id: 17, title: "Cloud Kitchen",    category: "Food",        image: image16, link: "https://kitchen-flame-eight.vercel.app/", description: "Modern cloud kitchen management system." },
];

const SERVICES_DATA = [
  {
    icon: Globe,
    title: "B2B Website Development",
    desc: "Custom, high-performance websites built for B2B industries — agriculture, pharma, industrial & more.",
    tags: ["React", "Next.js", "Node.js"],
    color: "cyan",
  },
   {
    icon: Zap,
    title: "Landing Page & Lead Gen",
    desc: "High-converting landing pages with inquiry funnels, WhatsApp CTAs, and lead capture forms built for B2B campaigns.",
    tags: ["Lead Funnel", "WhatsApp CTA", "Conversion"],
    color: "blue",
  },
  {
    icon: BarChart3,
    title: "Digital Catalogues",
    desc: "Interactive product catalogues with search, filters, and enquiry forms tailored for B2B buyers.",
    tags: ["Dynamic", "Searchable", "SEO"],
    color: "indigo",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    desc: "Speed audits, Core Web Vitals fixes, and lazy loading — so your site ranks and loads fast.",
    tags: ["Lighthouse", "CDN", "Caching"],
    color: "amber",
  },
  {
    icon: Code2,
    title: "Custom Web Apps",
    desc: "Admin panels, dashboards, portals, and SaaS products built with modern full-stack technologies.",
    tags: ["MERN Stack", "REST API", "MongoDB"],
    color: "violet",
  },
  {
    icon: Shield,
    title: "Maintenance & Support",
    desc: "Ongoing updates, bug fixes, hosting management, and priority support after your site goes live.",
    tags: ["24/7 Support", "Uptime", "Updates"],
    color: "green",
  },
];

const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "15+", label: "Industries Covered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "3x",  label: "Avg. Lead Increase" },
];


const colorMap = {
  cyan:   { bg: "bg-cyan-50 dark:bg-cyan-950/40",   icon: "text-cyan-600 dark:text-cyan-400",   border: "border-cyan-200/60 dark:border-cyan-800/40",   tag: "bg-cyan-50 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300" },
  blue:   { bg: "bg-blue-50 dark:bg-blue-950/40",   icon: "text-blue-600 dark:text-blue-400",   border: "border-blue-200/60 dark:border-blue-800/40",   tag: "bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300" },
  indigo: { bg: "bg-indigo-50 dark:bg-indigo-950/40", icon: "text-indigo-600 dark:text-indigo-400", border: "border-indigo-200/60 dark:border-indigo-800/40", tag: "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300" },
  amber:  { bg: "bg-amber-50 dark:bg-amber-950/40", icon: "text-amber-600 dark:text-amber-400", border: "border-amber-200/60 dark:border-amber-800/40", tag: "bg-amber-50 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300" },
  violet: { bg: "bg-violet-50 dark:bg-violet-950/40", icon: "text-violet-600 dark:text-violet-400", border: "border-violet-200/60 dark:border-violet-800/40", tag: "bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300" },
  green:  { bg: "bg-green-50 dark:bg-green-950/40", icon: "text-green-600 dark:text-green-400", border: "border-green-200/60 dark:border-green-800/40", tag: "bg-green-50 dark:bg-green-900/40 text-green-700 dark:text-green-300" },
};

const avatarColor = {
  cyan:   "bg-cyan-100 dark:bg-cyan-900/50 text-cyan-700 dark:text-cyan-300",
  blue:   "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300",
  indigo: "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300",
};

// ── Scroll reveal wrapper ─────────────────────────────────
const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.45, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

// ── Section header ────────────────────────────────────────
const SectionHeader = ({ badge, title, highlight, sub }) => (
  <div className="text-center mb-12">
    <Reveal>
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
        bg-cyan-50 dark:bg-cyan-950/50
        border border-cyan-200/60 dark:border-cyan-700/40
        text-cyan-700 dark:text-cyan-400
        text-[11px] font-bold uppercase tracking-widest mb-5"
      >
        <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
        {badge}
      </div>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold
        tracking-tight leading-[1.1] text-slate-900 dark:text-white mb-4"
      >
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
    </Reveal>
    {sub && (
      <Reveal delay={0.14}>
        <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg
          max-w-xl mx-auto leading-relaxed font-normal"
        >
          {sub}
        </p>
      </Reveal>
    )}
  </div>
);

// ── Theme Toggle ──────────────────────────────────────────
const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lpi_theme");
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "dark" : prefers;
    setIsDark(initial);
    document.documentElement.classList.toggle("dark", initial);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("lpi_theme", next ? "dark" : "light");
  };

  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      className="relative w-9 h-9 rounded-full flex items-center justify-center
        bg-slate-100 dark:bg-white/8 border border-slate-200 dark:border-white/10
        hover:bg-slate-200 dark:hover:bg-white/12 transition-all duration-200"
      aria-label="Toggle dark/light mode"
    >
      <motion.div
        animate={{ scale: isDark ? 0 : 1, rotate: isDark ? -90 : 0, opacity: isDark ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute text-amber-500"
      >
        <Sun size={16} />
      </motion.div>
      <motion.div
        animate={{ scale: isDark ? 1 : 0, rotate: isDark ? 0 : 90, opacity: isDark ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute text-indigo-400"
      >
        <Moon size={16} />
      </motion.div>
    </motion.button>
  );
};

// ── WhatsApp Floating CTA ─────────────────────────────────
const WhatsAppCTA = ({ number = "919218453017" }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={`https://wa.me/${number}?text=Hi!%20I%20saw%20your%20portfolio...`}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="fixed bottom-5 right-5 z-[9999] flex items-center gap-2
            bg-green-600 hover:bg-green-700 text-white
            px-5 py-3 rounded-full shadow-xl shadow-green-700/30
            font-semibold text-sm transition-colors duration-200"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <MessageCircle size={16} />
          Start a Project
        </motion.a>
      )}
    </AnimatePresence>
  );
};

// ── Portfolio Card ────────────────────────────────────────
const PortfolioCard = ({ sample, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 10, scale: 0.97 }}
    transition={{ delay: index * 0.05, duration: 0.35, ease: "easeOut" }}
    whileHover={{ y: -5, transition: { duration: 0.25, ease: "easeOut" } }}
    className="group bg-white dark:bg-slate-900
      border border-slate-200 dark:border-slate-800
      hover:border-cyan-400/50 dark:hover:border-cyan-500/30
      rounded-2xl overflow-hidden
      hover:shadow-xl hover:shadow-slate-200/80 dark:hover:shadow-cyan-950/40
      transition-all duration-300"
  >
    <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
      <motion.img
        src={sample.image}
        alt={sample.title}
        className="w-full h-full object-cover object-top"
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-3 left-3 px-3 py-1 rounded-full
        bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm
        text-cyan-700 dark:text-cyan-400
        text-[10px] font-bold uppercase tracking-widest
        border border-cyan-200/40 dark:border-cyan-500/20"
      >
        {sample.category}
      </div>
    </div>

    <div className="p-5">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100
          group-hover:text-cyan-600 dark:group-hover:text-cyan-400
          transition-colors duration-200 leading-snug"
        >
          {sample.title}
        </h3>
        <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center
          bg-cyan-50 dark:bg-cyan-950/50
          border border-cyan-200/50 dark:border-cyan-800/50
          text-cyan-600 dark:text-cyan-400
          group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600
          dark:group-hover:bg-cyan-500 dark:group-hover:border-cyan-500
          transition-all duration-200"
        >
          <ArrowUpRight size={13} strokeWidth={2.5} />
        </div>
      </div>

      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4">
        {sample.description}
      </p>

      <motion.a
        href={sample.link}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="block w-full py-2.5 text-center rounded-xl
          bg-cyan-50 dark:bg-cyan-950/40
          hover:bg-cyan-600 dark:hover:bg-cyan-500
          text-cyan-700 dark:text-cyan-400
          hover:text-white dark:hover:text-white
          border border-cyan-200/60 dark:border-cyan-800/50
          hover:border-cyan-600 dark:hover:border-cyan-500
          text-xs font-semibold transition-all duration-200"
      >
        View Live Project →
      </motion.a>
    </div>
  </motion.div>
);

// ── Main Component ────────────────────────────────────────
export default function Home() {
  const [searchTerm, setSearchTerm]         = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const myWhatsAppNumber = "919218453017";

  const categories = useMemo(
    () => ["All", ...new Set(SAMPLES_DATA.map((item) => item.category))],
    []
  );

  const filteredSamples = useMemo(() => {
    return SAMPLES_DATA.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body, * { font-family: 'Plus Jakarta Sans', sans-serif !important; }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, 20px); }
        }
        .orb-1 { animation: float1 8s ease-in-out infinite; }
        .orb-2 { animation: float2 10s ease-in-out infinite; }
        @keyframes badgePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }
        .badge-dot { animation: badgePulse 2s ease-in-out infinite; }
        html { scroll-behavior: smooth; }
      `}</style>

      <WhatsAppCTA number={myWhatsAppNumber} />

      {/* ── Navbar ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="sticky top-0 z-50
          bg-white/85 dark:bg-slate-950/85
          backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/60
          px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between
          transition-colors duration-300"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-blue-600
            rounded-xl flex items-center justify-center shadow-lg shadow-cyan-600/20"
          >
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            LPI-B2B
          </span>
        </div>

        {/* Nav links — desktop */}
        <div className="hidden md:flex items-center gap-7">
          {[
            { label: "Portfolio", href: "#portfolio" },
            { label: "Services",  href: "#services"  },
            { label: "About Us",  href: "#about-us"  },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm font-semibold text-slate-500 dark:text-slate-400
                hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <motion.a
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={`https://wa.me/${myWhatsAppNumber}?text=Hi!%20I%20saw%20your%20portfolio...`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2
              bg-green-600 hover:bg-green-700 text-white
              px-4 py-2 rounded-xl font-semibold text-sm
              shadow-md shadow-green-700/20 transition-colors duration-200"
          >
            <MessageCircle size={14} />
            Start Project
          </motion.a>
        </div>
      </motion.nav>

      {/* ── Hero ── */}
      <header className="relative overflow-hidden pt-16 pb-12 px-5 sm:px-8 lg:px-12 text-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="orb-1 absolute -top-32 -left-32 w-[500px] h-[500px]
            bg-cyan-400/8 dark:bg-cyan-600/10 rounded-full blur-3xl" />
          <div className="orb-2 absolute -bottom-40 -right-20 w-[600px] h-[600px]
            bg-indigo-400/6 dark:bg-indigo-700/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
              bg-cyan-50 dark:bg-cyan-950/50
              border border-cyan-200/60 dark:border-cyan-700/40
              text-cyan-700 dark:text-cyan-400
              text-[11px] font-bold uppercase tracking-widest mb-6"
          >
            <span className="badge-dot w-1.5 h-1.5 bg-cyan-500 rounded-full" />
            Premium B2B Web Experiences
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold
              tracking-tight leading-[1.1] mb-4 text-slate-900 dark:text-white"
          >
            Build Your{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Next-Level
            </span>
            <br />Digital Presence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-slate-500 dark:text-slate-400 text-base sm:text-lg
              font-normal leading-relaxed mb-8 max-w-lg mx-auto"
          >
            Industry-specific B2B platforms built for scale — from Agriculture
            to Pharma, Fashion to SaaS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative max-w-lg mx-auto mb-5"
          >
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2
                text-slate-400 dark:text-slate-500 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search — Agriculture, Pharma, Fashion..."
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl
                bg-white dark:bg-slate-900
                border border-slate-200 dark:border-slate-800
                focus:border-cyan-400 dark:focus:border-cyan-500
                focus:ring-4 focus:ring-cyan-500/10
                text-slate-800 dark:text-slate-200
                placeholder:text-slate-400 dark:placeholder:text-slate-600
                text-sm font-medium outline-none transition-all duration-200 shadow-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold
                  transition-all duration-200 border
                  ${activeCategory === cat
                    ? "bg-slate-900 dark:bg-cyan-500 text-white border-transparent"
                    : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-cyan-400/50 hover:text-cyan-600 dark:hover:text-cyan-400"
                  }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </header>

      {/* ── Stats bar ── */}
      <div className="bg-slate-50 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800/60 py-8 px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {s.value}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── Portfolio Section ── */}
      <section id="portfolio" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20">
        <SectionHeader
          badge="Our Work"
          title="Live"
          highlight="Portfolio"
          sub="Real projects, real industries. Every site built to convert visitors into business leads."
        />

        <div className="flex items-center justify-between mb-5">
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            <span className="text-slate-700 dark:text-slate-300 font-bold">
              {filteredSamples.length}
            </span>{" "}
            project{filteredSamples.length !== 1 ? "s" : ""}
          </p>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSamples.map((sample, index) => (
              <PortfolioCard key={sample.id} sample={sample} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredSamples.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-slate-400 dark:text-slate-600"
          >
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-base font-medium">
              No projects found matching your search or category.
            </p>
          </motion.div>
        )}
      </section>

      {/* ── Services Section ── */}
      <section
        id="services"
        className="bg-slate-50 dark:bg-slate-900/40
          border-y border-slate-200 dark:border-slate-800/60
          py-20 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="What We Do"
            title="Our"
            highlight="Services"
            sub="End-to-end digital solutions built specifically for B2B businesses across India."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_DATA.map((svc, i) => {
              const c = colorMap[svc.color];
              const Icon = svc.icon;
              return (
                <Reveal key={svc.title} delay={i * 0.07}>
                  <div className="h-full bg-white dark:bg-slate-900
                    border border-slate-200 dark:border-slate-800
                    hover:border-cyan-400/40 dark:hover:border-cyan-700/40
                    rounded-2xl p-6 group
                    hover:shadow-lg hover:shadow-slate-100 dark:hover:shadow-slate-900/50
                    transition-all duration-300"
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center
                      mb-4 ${c.bg} border ${c.border}`}
                    >
                      <Icon size={20} className={c.icon} />
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2 leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
                      {svc.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {svc.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold
                            uppercase tracking-wider ${c.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* CTA strip */}
          <Reveal delay={0.2}>
            <div className="mt-12 rounded-2xl bg-slate-900 dark:bg-slate-800
              border border-slate-800 dark:border-slate-700
              p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  Need a custom solution?
                </h3>
                <p className="text-slate-400 text-sm">
                  Every project is different. Let's discuss yours.
                </p>
              </div>
              <motion.a
                href={`https://wa.me/${myWhatsAppNumber}?text=Hi!%20I%20need%20a%20custom%20B2B%20website...`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex-shrink-0 flex items-center gap-2
                  bg-cyan-500 hover:bg-cyan-400 text-slate-950
                  px-6 py-3 rounded-xl font-bold text-sm
                  transition-colors duration-200 shadow-lg shadow-cyan-500/20"
              >
                <MessageCircle size={15} />
                Get a Free Quote
              </motion.a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── About Us Section ── */}
      <section id="about-us" className="py-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Who We Are"
            title="About"
            highlight="LPI-B2B"
            sub="A dedicated team building premium digital infrastructure for India's B2B businesses."
          />

          {/* Story + values */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
            {/* Story */}
            <Reveal>
              <div className="bg-white dark:bg-slate-900
                border border-slate-200 dark:border-slate-800
                rounded-2xl p-8 h-full"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                  bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-200/60 dark:border-cyan-800/40
                  text-cyan-700 dark:text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-5"
                >
                  Our Story
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 leading-snug">
                  Born from a gap in the B2B digital market
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
                  LPI-B2B was founded with one mission — to give India's B2B businesses the same
                  world-class digital presence that global brands enjoy. Most agencies focus on
                  B2C. We specialise in B2B.
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  From agricultural exporters in Punjab to pharmaceutical manufacturers in Gujarat,
                  we've helped 50+ businesses go digital — with real results, not just pretty websites.
                </p>
              </div>
            </Reveal>

            {/* Values */}
            <Reveal delay={0.1}>
              <div className="bg-white dark:bg-slate-900
                border border-slate-200 dark:border-slate-800
                rounded-2xl p-8 h-full"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                  bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-200/60 dark:border-cyan-800/40
                  text-cyan-700 dark:text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-5"
                >
                  Our Values
                </div>
                <div className="space-y-5">
                  {[
                    { icon: Zap,          title: "Speed & Performance", desc: "Every site we build scores 90+ on Google Lighthouse." },
                    { icon: Shield,       title: "Quality First",       desc: "No templates. Every project is designed from scratch." },
                    { icon: Users,        title: "Client-Centric",      desc: "We work as your tech partner, not just a vendor." },
                    { icon: CheckCircle2, title: "Results-Focused",     desc: "We measure success by your leads, not our designs." },
                  ].map((v) => {
                    const VIcon = v.icon;
                    return (
                      <div key={v.title} className="flex gap-4 items-start">
                        <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center
                          bg-cyan-50 dark:bg-cyan-950/40
                          border border-cyan-200/60 dark:border-cyan-800/40"
                        >
                          <VIcon size={15} className="text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-0.5">
                            {v.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            {v.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact strip */}
          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800
              bg-slate-50 dark:bg-slate-900/60 p-8
              flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                  Ready to start your project?
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Drop us a message or call — we reply within 2 hours.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.a
                  href="tel:+919218453017"
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2
                    bg-white dark:bg-slate-800
                    border border-slate-200 dark:border-slate-700
                    text-slate-700 dark:text-slate-300
                    px-5 py-2.5 rounded-xl font-semibold text-sm
                    hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-cyan-400
                    transition-all duration-200"
                >
                  <Phone size={14} />
                  Call Us
                </motion.a>
                <motion.a
                  href={`https://wa.me/${myWhatsAppNumber}?text=Hi!%20I%27d%20like%20to%20discuss%20a%20project...`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2
                    bg-green-600 hover:bg-green-700 text-white
                    px-5 py-2.5 rounded-xl font-semibold text-sm
                    transition-colors duration-200 shadow-md shadow-green-700/20"
                >
                  <MessageCircle size={14} />
                  WhatsApp Us
                </motion.a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
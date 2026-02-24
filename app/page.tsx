"use client";

import { useState } from "react";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaBriefcase,
  FaHardHat,
  FaNetworkWired,
  FaHandshake,
  FaStar,
  FaUserTie,
  FaCogs,
  FaAward,
  FaChevronRight,
  FaCheckCircle,
  FaUsers,
  FaBuilding,
  FaTruck,
  FaChartLine,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaShieldAlt,
} from "react-icons/fa";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Mission & Vision", href: "#mission-vision" },
  { label: "Core Values", href: "#core-values" },
  { label: "Process", href: "#process" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      {/* Top Ribbon */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-amber-50 via-white to-sky-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2 text-slate-600">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-800">
              <span>+254737965972</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-slate-600">
            <span className="hidden h-3 w-px bg-slate-300 sm:inline" />
            <div className="flex items-center gap-2 text-[13px]">
              <a
                href="https://wa.me/254737965972"
                aria-label="Chat with NIALAC on WhatsApp"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm transition hover:bg-emerald-600"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://www.facebook.com"
                aria-label="NIALAC on Facebook"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-sm transition hover:brightness-110"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com"
                aria-label="NIALAC on Instagram"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-sky-500 text-white shadow-sm transition hover:brightness-110"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-amber-400 shadow-sm">
              <span className="text-xs font-bold tracking-tight text-white">NCL</span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-wide text-slate-900">NIALAC</p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                Supplies · Engineering
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-700 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="relative pb-1 transition-colors hover:text-sky-700"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-sky-700 md:inline-flex"
          >
            Get in touch
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-50 md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="relative flex h-4 w-4 flex-col justify-between">
              <span className={`h-0.5 w-full rounded-full bg-slate-800 transition-transform duration-200 ${mobileOpen ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-0.5 w-full rounded-full bg-slate-800 transition-opacity duration-200 ${mobileOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`h-0.5 w-full rounded-full bg-slate-800 transition-transform duration-200 ${mobileOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        {/* Mobile dropdown */}
        <div className={`border-t border-slate-200 bg-white/95 px-4 pb-4 pt-2 shadow-sm transition-[max-height,opacity] duration-200 ease-out md:hidden ${mobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}>
          <nav className="flex flex-col gap-1 text-sm font-medium text-slate-800">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-full px-3 py-2 text-[13px] tracking-wide hover:bg-slate-50 hover:text-sky-700"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:pt-16">
        <section className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:gap-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-amber-800">
              Company Overview
            </div>
            <h1 className="mt-5 max-w-xl text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-[2.6rem]">
              We believe in{" "}
              <span className="bg-gradient-to-r from-sky-600 via-amber-500 to-sky-700 bg-clip-text text-transparent">
                quality, not quantity
              </span>
              .
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
              NIALAC COMPANY LIMITED is a trusted general supplies and engineering partner serving
              government organizations, parastatals, NGOs and private clients across Kenya.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-sky-700"
              >
                Explore what we do <FaChevronRight size={9} />
              </a>
              <a href="#about" className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-700 hover:text-sky-700">
                Learn more
              </a>
            </div>

            {/* Stat chips */}
            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-4 text-xs text-slate-700 sm:text-sm">
              <div className="rounded-xl border border-slate-100 bg-white/80 px-4 py-3 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">Focus</dt>
                <dd className="mt-1 font-semibold text-slate-900">General supplies & turnkey engineering</dd>
              </div>
              <div className="rounded-xl border border-slate-100 bg-white/80 px-4 py-3 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">Clients</dt>
                <dd className="mt-1 font-semibold text-slate-900">Government · NGOs · Private Sector</dd>
              </div>
            </dl>
          </div>

          {/* ── Hero Visual Dashboard ── */}
          <div className="relative">
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-sky-100 blur-3xl sm:h-56 sm:w-56" />
            <div className="pointer-events-none absolute -right-6 bottom-0 h-32 w-32 rounded-full bg-amber-100 blur-3xl sm:h-44 sm:w-44" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white/80 p-5 shadow-[0_20px_70px_rgba(15,23,42,0.10)] backdrop-blur">
              {/* Card header */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Quality Dashboard
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    Zero-compromise operations
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Active
                </div>
              </div>

              {/* Inline SVG donut ring + stats */}
              <div className="mt-4 flex items-center gap-4">
                {/* Donut ring */}
                <div className="relative shrink-0">
                  <svg width="84" height="84" viewBox="0 0 84 84">
                    <circle cx="42" cy="42" r="34" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                    {/* Safety ring: 92% → circumference = 2π×34 ≈ 213.6 → dash = 196.5 */}
                    <circle
                      cx="42" cy="42" r="34"
                      fill="none"
                      stroke="url(#ringGrad)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray="196.5 213.6"
                      strokeDashoffset="53.4"
                      transform="rotate(-90 42 42)"
                    />
                    <defs>
                      <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0ea5e9" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-base font-bold text-slate-900">92%</span>
                    <span className="text-[9px] font-medium text-slate-400">Safety</span>
                  </div>
                </div>

                {/* Bar stats */}
                <div className="flex-1 space-y-2.5">
                  {[
                    { label: "PPE Compliance", pct: 100, color: "bg-sky-500" },
                    { label: "Audit Pass Rate", pct: 96, color: "bg-emerald-500" },
                    { label: "On-time Delivery", pct: 88, color: "bg-amber-400" },
                  ].map(({ label, pct, color }) => (
                    <div key={label}>
                      <div className="mb-1 flex items-center justify-between text-[10px]">
                        <span className="font-medium text-slate-600">{label}</span>
                        <span className="font-semibold text-slate-800">{pct}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2-col mini cards */}
              <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
                <div className="rounded-xl bg-gradient-to-br from-sky-50 to-sky-100/50 px-3 py-2.5">
                  <p className="font-semibold uppercase tracking-wide text-sky-700">Safety</p>
                  <ul className="mt-1.5 space-y-0.5 text-slate-600">
                    <li>Full PPE compliance</li>
                    <li>Safe tools & equipment</li>
                    <li>On-site audits</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-amber-50 to-amber-100/50 px-3 py-2.5">
                  <p className="font-semibold uppercase tracking-wide text-amber-800">Commitment</p>
                  <ul className="mt-1.5 space-y-0.5 text-slate-600">
                    <li>Zero accidents target</li>
                    <li>Zero hours lost</li>
                    <li>Documented process</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── ABOUT ────────────────────────────────────────────────────── */}
        <section id="about" className="mt-20 scroll-mt-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">About Us</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              A dedicated partner for essential supplies and engineering works.
            </h2>
          </div>

          {/* Stat strip */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { icon: <FaBriefcase className="text-sky-600" size={16} />, value: "3", label: "Sectors Served", bg: "bg-sky-50", border: "border-sky-100" },
              { icon: <FaShieldAlt className="text-emerald-600" size={16} />, value: "100%", label: "Quality Focus", bg: "bg-emerald-50", border: "border-emerald-100" },
              { icon: <FaMapMarkerAlt className="text-amber-600" size={16} />, value: "Nairobi", label: "Headquarters", bg: "bg-amber-50", border: "border-amber-100" },
            ].map(({ icon, value, label, bg, border }) => (
              <div key={label} className={`flex flex-col items-center rounded-2xl border ${border} ${bg} p-3 text-center shadow-sm`}>
                <div className={`flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm`}>{icon}</div>
                <p className="mt-2 text-base font-bold text-slate-900">{value}</p>
                <p className="text-[10px] font-medium text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="space-y-4 text-sm leading-relaxed text-slate-700">
              <p>
                NIALAC COMPANY LIMITED is established as a general supplies firm with a clear mandate:
                to make procurement and project delivery seamless for our clients. Our primary focus is on
                serving government organizations, parastatals, NGOs and individuals with a wide range of
                services related to general supplies.
              </p>
              <p>
                We help our clients procure the best items at the best prices, combining deep market
                understanding with disciplined logistics. From office equipment and electronics to
                specialized construction-related materials, we bring reliability and transparency to
                every engagement.
              </p>
              <p>
                Our customer service philosophy is proactive and timely. Every employee – from directors
                and project managers to field personnel – is aligned to one outcome: deliver high quality
                work that consistently exceeds expectations.
              </p>
            </div>
            <div className="space-y-4">
              {/* Motto card with decorative quote mark */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white/80 p-4 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
                <span className="pointer-events-none absolute -right-2 -top-4 select-none text-8xl font-serif font-black leading-none text-slate-100">"</span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Our Motto</p>
                <p className="relative mt-2 text-sm font-semibold text-slate-900">
                  WE BELIEVE IN QUALITY NOT QUANTITY.
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-700">
                  This principle guides every procurement decision, every partnership, and every project we deliver.
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-4 text-[13px] leading-relaxed text-slate-700">
                <p className="font-semibold text-slate-900">NIALAC COMPANY LIMITED · Nairobi, Kenya</p>
                <p className="mt-1">P.O BOX 50238-00100 NAIROBI · Westlands</p>
                <p className="mt-1">Tel: 0724 235 049 / 0737 965 972</p>
                <p className="mt-1">limitednialac@gmail.com</p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── MISSION & VISION ─────────────────────────────────────────── */}
        <section id="mission-vision" className="mt-20 scroll-mt-24">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Mission */}
            <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 to-white px-5 py-6 shadow-[0_16px_50px_rgba(15,23,42,0.06)]">
              {/* Background icon decoration */}
              <FaHandshake
                size={96}
                className="pointer-events-none absolute -right-4 -top-4 rotate-12 text-sky-100"
              />
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100">
                  <FaHandshake size={18} className="text-sky-600" />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">Mission</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  Building long-term relationships of value.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  Our mission is to form long-term relationships of value with our clients and partners,
                  using quality construction and engineering solutions and employing the best resources
                  and latest techniques.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="relative overflow-hidden rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white px-5 py-6 shadow-[0_16px_50px_rgba(15,23,42,0.06)]">
              <FaStar
                size={96}
                className="pointer-events-none absolute -right-4 -top-4 rotate-12 text-amber-100"
              />
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100">
                  <FaStar size={18} className="text-amber-600" />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">Vision</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  A premier provider of complete solutions.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  Our vision is to become a premier solution provider, offering world-leading engineering
                  and technical solutions to the construction and engineering society.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CORE VALUES ──────────────────────────────────────────────── */}
        <section id="core-values" className="mt-20 scroll-mt-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Our Core Values</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Personalised service, technical excellence, and trust.
            </h2>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: <FaUserTie size={22} className="text-sky-600" />,
                iconBg: "bg-sky-50",
                tag: "Personal Touch",
                tagColor: "text-sky-700",
                title: "Medium-sized, privately owned, deeply involved.",
                body: "We have the strength, resources, and capable team to provide personalised logistical services tailored to each client's unique needs.",
                accent: "from-sky-400 to-sky-600",
              },
              {
                icon: <FaCogs size={22} className="text-emerald-600" />,
                iconBg: "bg-emerald-50",
                tag: "Technical Excellence",
                tagColor: "text-emerald-700",
                title: "Deep understanding of our clients and their world.",
                body: "Our team combines technical excellence with superior understanding of client needs and the environments in which they operate.",
                accent: "from-emerald-400 to-emerald-600",
              },
              {
                icon: <FaAward size={22} className="text-amber-600" />,
                iconBg: "bg-amber-50",
                tag: "Partnership & Quality",
                tagColor: "text-amber-800",
                title: "Working partnerships that exceed expectations.",
                body: "We are committed to working partnerships that add value, provide the highest possible quality, and give clients the best satisfaction we can offer.",
                accent: "from-amber-400 to-amber-600",
              },
            ].map(({ icon, iconBg, tag, tagColor, title, body, accent }) => (
              <div key={tag} className="flex flex-col rounded-2xl border border-slate-100 bg-white/80 shadow-[0_12px_40px_rgba(15,23,42,0.05)] overflow-hidden">
                {/* Top colour bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${accent}`} />
                <div className="flex flex-col p-5">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${iconBg}`}>{icon}</div>
                  <p className={`mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] ${tagColor}`}>{tag}</p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-700">
              The company has engaged its personnel at every level of management to ensure operations
              are carried out efficiently. All staff are aligned with our quality culture and supported by
              a progressive management style that encourages ownership and accountability.
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-[0_10px_35px_rgba(15,23,42,0.05)]">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                <FaUsers size={12} /> Our Staff
              </p>
              <p className="mt-2">
                From directors to field personnel, every member of NIALAC COMPANY LIMITED is dedicated
                to proactive, timely customer service and consistent delivery of high-quality work.
              </p>
            </div>
          </div>
        </section>

        {/* ─── PROCESS ──────────────────────────────────────────────────── */}
        <section id="process" className="mt-20 scroll-mt-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Our Process</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Quality built into every stage of delivery.
            </h2>
          </div>

          {/* Pipeline diagram */}
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0">
            {[
              { num: "01", label: "Plan & Scope", desc: "Define needs, risks and quality expectations with the client.", color: "border-sky-200 bg-sky-50", numColor: "bg-sky-600", textColor: "text-sky-700" },
              { num: "02", label: "Execute & Monitor", desc: "Deliver works with audits, oversight and documented checks.", color: "border-emerald-200 bg-emerald-50", numColor: "bg-emerald-600", textColor: "text-emerald-700" },
              { num: "03", label: "Review & Improve", desc: "Close out, capture lessons and raise the bar for next time.", color: "border-amber-200 bg-amber-50", numColor: "bg-amber-500", textColor: "text-amber-700" },
            ].map(({ num, label, desc, color, numColor, textColor }, i, arr) => (
              <div key={num} className="flex sm:flex-1 sm:items-stretch">
                <div className={`flex flex-1 flex-col rounded-2xl border ${color} p-4`}>
                  <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${numColor} text-[11px] font-bold text-white`}>
                    {num}
                  </span>
                  <p className={`mt-3 text-[11px] font-semibold uppercase tracking-wide ${textColor}`}>{label}</p>
                  <p className="mt-1 text-[12px] leading-snug text-slate-600">{desc}</p>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden items-center px-1 text-slate-300 sm:flex">
                    <FaChevronRight size={12} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="space-y-4 text-sm leading-relaxed text-slate-700">
              <p>
                The effectiveness of our Quality Management System is monitored through planned audits,
                management reviews and corrective and preventive actions. All personnel are made aware of
                management's commitment to quality and are encouraged to actively participate in continuous
                improvement.
              </p>
              <p>
                Quality review begins at project inception and continues until completion. Quality
                assurance reviews and audits are meticulously documented through a comprehensive
                reporting system.
              </p>
              <p>
                We address customer concerns, analyse problems, identify root causes and develop effective
                responses, ensuring our services remain reliable, efficient and aligned to evolving needs.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Safety & Procedures
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {[
                  "Full PPE compliance on all sites",
                  "Use of safe tools and equipment",
                  "Trained and competent staff",
                  "Regular on-site safety audits",
                  "Target: zero accidents & zero hours lost",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <FaCheckCircle size={13} className="mt-0.5 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── SERVICES ─────────────────────────────────────────────────── */}
        <section id="services" className="mt-20 scroll-mt-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">What We Do</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              One-stop solutions for supplies, works, and infrastructure.
            </h2>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700">
            Business management today demands lower cost, higher quality and exceptional reliability.
            We respond with a comprehensive portfolio of products and services delivered with efficiency
            and care.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: <FaBriefcase size={22} className="text-sky-600" />,
                iconBg: "bg-sky-50",
                accent: "from-sky-500 to-sky-600",
                tag: "Office & Corporate",
                tagColor: "text-sky-700",
                items: ["Supply of office stationery", "Staff uniforms & footwear", "Protective clothing & PPE", "Office equipment & electronics"],
              },
              {
                icon: <FaHardHat size={22} className="text-emerald-600" />,
                iconBg: "bg-emerald-50",
                accent: "from-emerald-500 to-emerald-600",
                tag: "Construction & Works",
                tagColor: "text-emerald-700",
                items: ["Hardware materials", "Renovation works", "Water works", "Painting works", "Tiles and gypsum works"],
              },
              {
                icon: <FaNetworkWired size={22} className="text-amber-600" />,
                iconBg: "bg-amber-50",
                accent: "from-amber-500 to-amber-600",
                tag: "Security & Technology",
                tagColor: "text-amber-800",
                items: ["Electrical installation", "CCTV installation", "Electrical fence installation", "Biometric systems", "IT infrastructure installation"],
              },
            ].map(({ icon, iconBg, accent, tag, tagColor, items }) => (
              <div key={tag} className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white/90 shadow-[0_10px_35px_rgba(15,23,42,0.05)]">
                <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />
                <div className="flex flex-1 flex-col p-5">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconBg}`}>{icon}</div>
                  <p className={`mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] ${tagColor}`}>{tag}</p>
                  <ul className="mt-3 flex-1 space-y-1.5 text-sm text-slate-700">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── ORGANISATION TREE ────────────────────────────────────────── */}
        <section className="mt-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Our Structure</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              A clear structure for clear accountability.
            </h2>
          </div>

          {/* Tree diagram */}
          <div className="mt-8 flex flex-col items-center gap-0">
            {/* Root node */}
            <div className="flex h-14 w-56 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-600 to-sky-500 text-sm font-semibold text-white shadow-lg">
              <FaBuilding size={14} /> Managing Directors
            </div>

            {/* Connector trunk */}
            <div className="h-6 w-px bg-slate-300" />

            {/* Branch row */}
            <div className="flex w-full max-w-xl items-start justify-center gap-0">
              {/* Left branch line */}
              <div className="flex flex-1 flex-col items-end">
                <div className="h-px w-full bg-slate-300" />
              </div>
              {/* Centre vertical drop */}
              <div className="flex flex-col items-center">
                <div className="h-6 w-px bg-slate-300" />
              </div>
              {/* Right branch line */}
              <div className="flex flex-1 flex-col items-start">
                <div className="h-px w-full bg-slate-300" />
              </div>
            </div>

            {/* Three department nodes */}
            <div className="grid w-full max-w-xl grid-cols-3 gap-3 text-center text-sm text-slate-700">
              {[
                { icon: <FaBuilding size={14} className="text-sky-600" />, label: "Leadership", bg: "bg-sky-50 border-sky-100", items: ["General Management"] },
                { icon: <FaTruck size={14} className="text-emerald-600" />, label: "Operations", bg: "bg-emerald-50 border-emerald-100", items: ["Human Resource", "Procurement"] },
                { icon: <FaChartLine size={14} className="text-amber-600" />, label: "Commercial", bg: "bg-amber-50 border-amber-100", items: ["Sales & Marketing", "Customer Service"] },
              ].map(({ icon, label, bg, items }) => (
                <div key={label} className={`flex flex-col rounded-2xl border ${bg} p-3 shadow-sm`}>
                  <div className="flex items-center justify-center gap-1.5 font-semibold text-slate-800">
                    {icon} {label}
                  </div>
                  <ul className="mt-2 space-y-1 text-[11px] text-slate-500">
                    {items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CONTACT ──────────────────────────────────────────────────── */}
        <section
          id="contact"
          className="mt-20 mb-12 scroll-mt-24 rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-5 py-8 text-slate-100 shadow-[0_20px_70px_rgba(15,23,42,0.6)] sm:px-8"
        >
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Contact</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                Ready to partner with NIALAC?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Share your procurement, construction or infrastructure needs with us and we will respond
                with a bespoke, cost-effective solution anchored in quality.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
                <a
                  href="mailto:limitednialac@gmail.com"
                  className="inline-flex items-center gap-2 justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-900 shadow-sm hover:bg-slate-100"
                >
                  <FaEnvelope size={11} /> Email us
                </a>
                <a
                  href="tel:+254737965972"
                  className="inline-flex items-center gap-2 justify-center rounded-full border border-slate-500/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-100 hover:bg-slate-800"
                >
                  <FaPhone size={11} /> +254 737 965 972
                </a>
                <a
                  href="https://wa.me/254737965972"
                  className="inline-flex items-center gap-2 justify-center rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-emerald-700"
                >
                  <FaWhatsapp size={13} /> WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5 text-sm leading-relaxed text-slate-100">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">Contact Details</p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <FaMapMarkerAlt size={13} className="mt-0.5 shrink-0 text-sky-400" />
                  <span>P.O BOX 50238-00100 NAIROBI<br />Westlands / Nairobi, Kenya</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FaPhone size={12} className="shrink-0 text-sky-400" />
                  <span>0724 235 049 / 0737 965 972</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FaEnvelope size={12} className="shrink-0 text-sky-400" />
                  <span>limitednialac@gmail.com</span>
                </div>
                <div className="flex items-center gap-2.5 pt-1">
                  <a href="https://wa.me/254737965972" className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white hover:bg-emerald-600"><FaWhatsapp size={13} /></a>
                  <a href="https://www.facebook.com" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1877F2] text-white hover:brightness-110"><FaFacebookF size={12} /></a>
                  <a href="https://www.instagram.com" className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-sky-500 text-white hover:brightness-110"><FaInstagram size={12} /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from "react-icons/fa";
import { FiArrowUpRight, FiTerminal, FiCpu, FiServer, FiCode } from "react-icons/fi";
import Lanyard from "./Components/Lanyard/Lanyard.jsx";
import SplitText from "./TextAnimations/SplitText/SplitText.jsx";
import RunningText from "./Components/Running/Running.jsx";
import DelayedCursor from "./Animations/DelayedCursor/DelayedCursor.jsx";
import Projects from "./Project/Projects.jsx";
import CommunityHighlights from "./Project/CommunityHighlights.jsx";
import Contact from "./Project/Contact.jsx";
import ExperienceCard from "./Project/ExperienceCard.jsx";
import { experiences } from "./static/experiences.js";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "community", label: "Community" },
  { id: "contact", label: "Contact" },
];

const FOCUS_PILLS = [
  { icon: FiServer, label: "Backend & APIs" },
  { icon: FiCpu, label: "Systems & C++" },
  { icon: FiTerminal, label: "Linux & Self-Hosting" },
  { icon: FiCode, label: "Fullstack Web" },
];

const SOCIALS = [
  { name: "GitHub", href: "https://github.com/yohanesokta", icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/yohanesokta/", icon: FaLinkedin },
  { name: "Instagram", href: "https://www.instagram.com/yohanesoktanio/", icon: FaInstagram },
];

export function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const progressLineRef = useRef(null);
  const timelineContainerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (timelineContainerRef.current && progressLineRef.current) {
        const section = timelineContainerRef.current;
        const sectionRect = section.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const progressRaw = viewportHeight * 0.65 - sectionRect.top;
        const progress = Math.max(0, Math.min(progressRaw / section.clientHeight, 1));
        progressLineRef.current.style.height = `${progress * 100}%`;
      }

      const scrollOffset = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollOffset) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-x-clip">
      <DelayedCursor />

      {/* Subtle top atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(16,185,129,0.14),transparent)] z-0"
      />

      {/* Floating Glass Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
        <nav
          aria-label="Navigasi utama"
          className={`mx-auto max-w-5xl rounded-2xl border transition-all duration-300 ${
            isScrolled
              ? "bg-zinc-950/80 border-white/10 shadow-2xl shadow-black/40 backdrop-blur-xl"
              : "bg-zinc-900/45 border-white/8 backdrop-blur-lg"
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 h-14">
            <a
              href="#about"
              className="flex items-center gap-2.5 text-sm font-mono font-semibold text-white tracking-tight group"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="group-hover:text-emerald-300 transition-colors">
                Yohanes<span className="text-emerald-400"> Oktanio</span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-2">
              <a
                href="https://github.com/yohanesokta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-200 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300 transition-all"
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
              className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              {isMenuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Dropdown */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-white/8 px-4 py-4">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-emerald-400/15 text-emerald-300"
                            : "text-zinc-300 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-3 border-t border-white/8 flex items-center gap-3 px-2">
                {SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 hover:text-emerald-300"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <main id="about" className="relative z-10 bg-grid-pattern">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-24 pb-8 md:pt-20 md:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 lg:gap-12 min-h-[calc(100vh-6rem)]">
            {/* 3D Interactive Lanyard Column */}
            <div className="md:col-span-5 lg:col-span-5 relative h-[430px] sm:h-[500px] md:h-[640px] lg:h-[720px] flex items-center justify-center order-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-emerald-500/12 via-teal-400/8 to-cyan-500/10 blur-3xl"
              />
              <Lanyard gravity={[0, -40, 0]} fov={12} />
            </div>

            {/* Hero Copy Column */}
            <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-center order-2">
              

              <SplitText
                text="Yohanes Oktanio"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white pb-2"
                hoverEffect={true}
                splitType="chars"
                delay={28}
              />

              <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-zinc-300">
                Mostly web, backend when things get serious.
              </h1>

              <p className="mt-6 max-w-2xl text-zinc-400 text-base sm:text-lg leading-relaxed">
                Mahasiswa Teknik Informatika Universitas Trunojoyo Madura yang masih sering ngoprek.
                Lebih banyak main di{" "}
                <span className="text-zinc-200 font-medium">backend — database, API, dan integrasi sistem</span>.
                Nyaman pakai <span className="text-zinc-200 font-medium">Linux</span>, suka{" "}
                <span className="text-zinc-200 font-medium">open-source</span>, dan kadang ngurus server
                maupun rakit hardware buat proyek sendiri.
              </p>

              {/* Focus Pills */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {FOCUS_PILLS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/8 bg-zinc-900/75 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-300"
                    >
                      <Icon className="w-3.5 h-3.5 text-emerald-400" />
                      {item.label}
                    </span>
                  );
                })}
              </div>

              {/* Primary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-300 transition-all duration-200"
                >
                  <span>Jelajahi Proyek</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-zinc-900/80 px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-emerald-400/40 hover:bg-zinc-800/80 transition-all duration-200"
                >
                  <span>Hubungi Saya</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-10 pt-6 border-t border-white/8 flex flex-wrap items-center gap-5">
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                  Temukan saya
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {SOCIALS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-emerald-300 transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{social.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Marquee */}
        <div className="border-y border-white/6 bg-zinc-950/60 backdrop-blur-sm py-5">
          <RunningText />
        </div>
      </main>

      {/* Main Content Sections */}
      <div className="relative z-10 bg-gradient-to-b from-[#09090b] via-[#070709] to-[#050507]">
        {/* Experience Timeline Section */}
        <section id="experience" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-16 text-center">
              <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">
                Journey & Roles
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Pengalaman
              </h2>
              <p className="mt-4 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
                Dari pengembangan IoT, Apple Developer Academy, sampai membangun tooling internal dan mengelola operasional nyata.
              </p>
            </div>

            <div ref={timelineContainerRef} className="relative py-2">
              {/* Background Track */}
              <div
                className="absolute top-0 bottom-0 left-5 sm:left-6 w-px bg-zinc-800"
                aria-hidden="true"
              />
              {/* Animated Progress Line */}
              <div
                ref={progressLineRef}
                className="absolute top-0 left-5 sm:left-6 w-0.5 -translate-x-[0.5px] bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400 shadow-[0_0_12px_rgba(52,211,153,0.6)] transition-[height] duration-75"
                style={{ height: "0%" }}
                aria-hidden="true"
              />

              <div className="space-y-10">
                {experiences.map((data) => (
                  <div key={data.id} className="relative pl-14 sm:pl-16">
                    <div className="absolute left-0.5 sm:left-1.5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/40 bg-zinc-950 shadow-[0_0_16px_rgba(16,185,129,0.2)]">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <ExperienceCard experience={data} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <Projects />

        {/* Community, Achievements & Open-Source Highlights */}
        <CommunityHighlights />

        {/* Contact Section */}
        <Contact />

        {/* Footer */}
        <footer className="border-t border-white/8 bg-zinc-950/90">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img
                src="https://avatars.githubusercontent.com/u/111877508?v=4"
                alt="Yohanes Oktanio"
                className="h-9 w-9 rounded-full border border-white/15 object-cover"
              />
              <div>
                <p className="text-sm font-bold text-white">Yohanes Oktanio</p>
                <p className="text-xs font-mono text-zinc-500">
                  © {new Date().getFullYear()} · Built with React, Three.js & Tailwind CSS
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-zinc-900 text-zinc-400 hover:border-emerald-400/40 hover:text-emerald-300 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
              <a
                href="#about"
                aria-label="Kembali ke atas"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20 transition-colors"
              >
                <FaArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

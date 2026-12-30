import { useEffect, useRef, useState } from 'react';
import { motion as Motion, useInView } from 'framer-motion';
import { FaGithub, FaLinkedin, FaApple, FaCodeBranch, FaUsers } from 'react-icons/fa';
import { FiArrowUpRight, FiAward, FiTerminal, FiLayers } from 'react-icons/fi';
import SpotlightCard from '../Components/SpotlightCard/SpotlightCard.jsx';

const DEFAULT_GITHUB_STATS = {
  repos: 84,
  followers: 167,
  since: '2022',
};

const ACHIEVEMENTS = [
  {
    badge: 'PKM-KC 2026',
    title: 'Lolos Pendanaan Kemendikbudristek',
    detail: 'Tim IoT Developer — VisionCane (Smart Cane berbasis IoT & Computer Vision)',
  },
  {
    badge: 'Apple Academy',
    title: 'Apple Developer Academy @UC (Foundation)',
    detail: 'SwiftUI, Human Interface Guidelines (HIG), dan Challenge-Based Learning',
  },
  {
    badge: 'Kompetisi',
    title: 'Gemastik 2025 & TECHCOMFEST 2023',
    detail: 'Membangun aplikasi mobile & platform web untuk kompetisi teknologi nasional',
  },
];

const ORGANIZATIONS = [
  {
    name: 'WargaLab JTIF UTM',
    handle: '@WargaLab-TIF',
    role: 'Komunitas & Lab Pemrograman',
    description:
      'Aktif dalam kolaborasi teknis laboratorium Informatika UTM—membangun aplikasi internal seperti Kunci Lab dan editor ujian Nopilot.',
    href: 'https://github.com/WargaLab-TIF',
  },
  {
    name: 'OctaOSS',
    handle: '@octaoss',
    role: 'Open-Source Collective',
    description:
      'Wadah eksperimen perangkat lunak open-source di bidang developer tooling, Linux, custom build, dan sistem.',
    href: 'https://github.com/octaoss',
  },
];

const CommunityHighlights = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const [githubStats, setGithubStats] = useState(DEFAULT_GITHUB_STATS);

  useEffect(() => {
    let active = true;

    fetch('https://api.github.com/users/yohanesokta')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setGithubStats({
          repos: typeof data.public_repos === 'number' ? data.public_repos : DEFAULT_GITHUB_STATS.repos,
          followers: typeof data.followers === 'number' ? data.followers : DEFAULT_GITHUB_STATS.followers,
          since: data.created_at ? String(new Date(data.created_at).getFullYear()) : DEFAULT_GITHUB_STATS.since,
        });
      })
      .catch(() => {
        // Keep verified fallback stats on network/rate-limit error
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/6 overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 h-72 w-[38rem] rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">
            Community &amp; Recognition
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Prestasi, Organisasi &amp; Open Source
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
            Rekam jejak program akselerasi, kolaborasi laboratorium kampus, dan kontribusi di ekosistem perangkat lunak terbuka.
          </p>
        </Motion.div>

        {/* Balanced 2-over-1 Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Achievements & Selective Programs */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <SpotlightCard
              className="h-full p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-emerald-400/30 hover:bg-zinc-900/80"
              spotlightColor="rgba(52, 211, 153, 0.14)"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                      <FiAward className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Prestasi &amp; Program</h3>
                      <p className="text-xs font-mono text-zinc-500">Pendanaan, Akademi &amp; Kompetisi</p>
                    </div>
                  </div>
                  <FaApple className="w-4 h-4 text-zinc-500" />
                </div>

                <div className="space-y-3.5">
                  {ACHIEVEMENTS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/6 bg-zinc-950/60 p-4 transition-colors hover:border-emerald-400/25"
                    >
                      <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                        {item.badge}
                      </span>
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Motion.div>

          {/* Card 2: Organizations & Campus Ecosystem */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-6"
          >
            <SpotlightCard
              className="h-full p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-emerald-400/30 hover:bg-zinc-900/80"
              spotlightColor="rgba(52, 211, 153, 0.14)"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                    <FiLayers className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Organisasi &amp; Kolektif</h3>
                    <p className="text-xs font-mono text-zinc-500">Kolaborasi Lab &amp; Open-Source</p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {ORGANIZATIONS.map((org) => (
                    <a
                      key={org.name}
                      href={org.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-xl border border-white/6 bg-zinc-950/60 p-4 hover:border-emerald-400/30 transition-all group/org"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white group-hover/org:text-emerald-300 transition-colors">
                            {org.name}
                          </h4>
                          <span className="font-mono text-[11px] text-zinc-500">
                            {org.handle}
                          </span>
                        </div>
                        <FiArrowUpRight className="w-4 h-4 text-zinc-500 group-hover/org:text-emerald-400 transition-colors flex-shrink-0" />
                      </div>
                      <p className="text-[11px] font-mono text-emerald-400/90 mb-1.5">
                        {org.role}
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-400">
                        {org.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-zinc-500">
                  Universitas Trunojoyo Madura · Teknik Informatika
                </span>
                <a
                  href="https://www.linkedin.com/in/yohanesokta/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-800/80 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-emerald-400/40 hover:text-emerald-300 transition-colors"
                >
                  <FaLinkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </Motion.div>

          {/* Card 3: Full-Width Open-Source Footprint */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-12"
          >
            <SpotlightCard
              className="p-6 sm:p-8 transition-all duration-300 hover:border-emerald-400/30 hover:bg-zinc-900/80"
              spotlightColor="rgba(52, 211, 153, 0.14)"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Left: Header, Philosophy & Tags */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                      <FiTerminal className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">Open-Source Footprint</h3>
                      <p className="text-xs font-mono text-zinc-500">github.com/yohanesokta</p>
                    </div>
                  </div>

                  <div className="rounded-xl border-l-2 border-emerald-400 bg-zinc-950/70 p-4 mb-5">
                    <p className="font-mono text-xs text-zinc-500 mb-1">$ cat philosophy.txt</p>
                    <p className="text-sm sm:text-base italic leading-relaxed text-zinc-300">
                      &ldquo;Aku memilih backend dan low-level code, where behavior is deterministic and failure is traceable.&rdquo;
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {['Linux / Debian', 'Rust & C/C++', 'Backend APIs', 'Custom Tooling'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/6 bg-zinc-800/60 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Live Stats + Action */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-white/6 bg-zinc-950/70 p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-emerald-400 mb-1">
                        <FaCodeBranch className="w-3.5 h-3.5" />
                        <span className="text-xl sm:text-2xl font-extrabold text-white font-mono">
                          {githubStats.repos}+
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-zinc-500">Public Repos</p>
                    </div>
                    <div className="rounded-xl border border-white/6 bg-zinc-950/70 p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-emerald-400 mb-1">
                        <FaUsers className="w-3.5 h-3.5" />
                        <span className="text-xl sm:text-2xl font-extrabold text-white font-mono">
                          {githubStats.followers}
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-zinc-500">Followers</p>
                    </div>
                    <div className="rounded-xl border border-white/6 bg-zinc-950/70 p-4 text-center">
                      <p className="text-xl sm:text-2xl font-extrabold text-white font-mono mb-1">
                        {githubStats.since}
                      </p>
                      <p className="text-[11px] font-mono text-zinc-500">Since</p>
                    </div>
                  </div>

                  <a
                    href="https://github.com/yohanesokta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-xs sm:text-sm font-bold text-zinc-950 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/15"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>Lihat Semua Repository di GitHub</span>
                    <FiArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default CommunityHighlights;

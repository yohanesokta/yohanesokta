import { useRef, useState } from 'react';
import { motion as Motion, useInView } from 'framer-motion';
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaWindows,
  FaLaravel,
  FaPhp,
  FaGithub,
  FaHtml5,
  FaLinux,
  FaApple,
  FaWhatsapp,
  FaAndroid,
  FaThumbtack,
} from 'react-icons/fa';
import {
  SiQt,
  SiApache,
  SiCloudflare,
  SiCloudinary,
  SiCss,
  SiElectron,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiHono,
  SiJavascript,
  SiMariadb,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiPostgresql,
  SiRedis,
  SiRust,
  SiTauri,
  SiTypescript,
  SiWebpack,
  SiXcode,
  SiDocker,
  SiCplusplus,
  SiKde,
  SiOpengl,
} from 'react-icons/si';
import { FiArrowUpRight, FiDownload, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { DiPhp, DiSwift } from 'react-icons/di';
import SpotlightCard from '../Components/SpotlightCard/SpotlightCard.jsx';

const CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'web', label: 'Web & Backend' },
  { id: 'systems', label: 'Desktop & Systems' },
  { id: 'mobile', label: 'Mobile' },
];

const INITIAL_VISIBLE_COUNT = 6;

const projects = [
  // === PINNED PROJECTS (exact order) ===
  {
    image: '/images/gajahweb.jpg',
    title: 'GAJAH (Web Service)',
    category: 'systems',
    pinned: true,
    description:
      'Sebuah panel kontrol desktop modern untuk mengelola Nginx, PHP, MariaDB, PostgreSQL, dan Redis di lingkungan Windows.',
    stack: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Nginx', icon: SiNginx },
      { name: 'Postgres', icon: SiPostgresql },
      { name: 'Apache', icon: SiApache },
      { name: 'Redis', icon: SiRedis },
      { name: 'MariaDB', icon: SiMariadb },
    ],
    github: 'https://github.com/yohanesokta/WebServices-Gajah',
    link: 'https://www.gajahweb.tech',
  },
  {
    image: '/images/remindu.png',
    title: 'Remind U',
    category: 'mobile',
    pinned: true,
    description:
      'Aplikasi iOS untuk Caregiver dengan fitur notifikasi reminder sebagai pengingat keluarga pasien untuk mengintervensi minum obat pasien secara rutin.',
    stack: [
      { name: 'Swift', icon: DiSwift },
      { name: 'Xcode', icon: SiXcode },
      { name: 'Apple', icon: FaApple },
    ],
    github: 'https://github.com/yohanesokta/RemindU-AppleDeveloperFoundation',
  },
  {
    mobileScreens: [
      '/images/kuncilab.png',
      '/images/kuncilab-2.png',
      '/images/kuncilab-4.png',
    ],
    title: 'Kunci Lab',
    category: 'mobile',
    pinned: true,
    description:
      'Aplikasi manajemen peminjaman kunci laboratorium untuk Wargalab JTIF. Dilengkapi scan QR verifikasi satpam, kode oper kunci antar rekan, pantauan status real-time, dan riwayat serah terima.',
    stack: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'Android', icon: FaAndroid },
    ],
    link: 'https://kuncilab.web.app/',
  },
  {
    image: '/images/runitrs.png',
    title: 'runitrs',
    category: 'systems',
    pinned: true,
    description:
      'Service manager & process supervisor ala systemd/runit yang ditulis dari nol menggunakan Rust untuk menjaga aplikasi tetap hidup (keep alive), lengkap dengan manajemen proses dan Unix sockets.',
    stack: [
      { name: 'Rust', icon: SiRust },
      { name: 'Linux', icon: FaLinux },
    ],
    github: 'https://github.com/yohanesokta/runit-rs',
  },
  {
    image: '/images/wsldroid.png',
    title: 'WSLDroid',
    category: 'systems',
    pinned: true,
    description:
      'Custom Linux kernel WSL 2 dengan patching Android Binder IPC untuk menjalankan Android (Waydroid) langsung di Windows tanpa emulator berat, lengkap dengan Emulator Manager berbasis Qt.',
    stack: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'Qt', icon: SiQt },
      { name: 'Linux', icon: FaLinux },
      { name: 'Android', icon: FaAndroid },
      { name: 'Windows', icon: FaWindows },
    ],
    github: 'https://github.com/yohanesokta/WSLDroid',
  },
  {
    image: '/images/octanopilot.png',
    title: 'Nopilot',
    category: 'systems',
    pinned: true,
    description:
      'Code editor kustom berbasis Visual Studio Code Open Source (Code - OSS) yang minimal, cepat, tanpa fitur AI (no Copilot/chat), dan tanpa telemetri—fokus penuh pada logika kode.',
    stack: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Electron', icon: SiElectron },
      { name: 'Linux', icon: FaLinux },
      { name: 'Windows', icon: FaWindows },
    ],
    link: 'https://github.com/octaoss/nopilot/releases',
    linkLabel: 'Download Release',
    github: 'https://github.com/octaoss/nopilot',
  },

  // === OTHER PROJECTS ===
  {
    image: '/images/codelabjai.png',
    title: 'Codelab-JAI',
    category: 'web',
    description:
      'Platform portal tugas pemrograman berbasis fullstack Next.js. Menggunakan MariaDB dan Drizzle ORM untuk manajemen data, dengan engine eksekusi kode otomatis berbasis Python di dalam container Docker secara aman.',
    stack: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'MariaDB', icon: SiMariadb },
      { name: 'Docker', icon: SiDocker },
      { name: 'Python', icon: FaPython },
    ],
    github: 'https://github.com/yohanesokta/Codelab-JAI',
  },
  {
    image: '/images/cavapanel.png',
    title: 'CavaPanel',
    category: 'systems',
    description:
      'Widget desktop Plasma 6 yang menyediakan visualisasi audio realtime terintegrasi. Menggunakan backend berbasis C++ untuk antarmuka dengan CAVA, serta QML untuk integrasi shell Plasma KDE yang responsif.',
    stack: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'KDE Plasma', icon: SiKde },
      { name: 'Qt Engine', icon: SiQt },
      { name: 'Linux', icon: FaLinux },
    ],
    github: 'https://github.com/yohanesokta/Cavapanel',
  },
  {
    image: '/images/glfps.png',
    title: 'GL-FPS',
    category: 'systems',
    description:
      'Game First-Person Shooter 3D interaktif yang berjalan di peramban web. Menggunakan OpenGL GLUT untuk rendering grafis 3D realtime, lengkap dengan sistem collision detection dan navigasi peta dinamis.',
    stack: [{ name: 'OpenGL', icon: SiOpengl }],
    github: 'https://github.com/yohanesokta/GL-FPS',
    link: 'https://yohanesokta.github.io/GL-FPS/',
  },
  {
    image: '/images/octaforce.png',
    title: 'OctaForge (Git)',
    category: 'web',
    description: 'Sebuah panel self-hosted git platform layaknya GitHub pribadi.',
    stack: [{ name: 'Nginx', icon: SiNginx }],
    github: 'https://github.com/yohanesokta/OctaForge-Self_GIT',
  },
  {
    image: '/images/mkos-battery.png',
    title: 'mcOS BS Inline Battery',
    category: 'systems',
    description: 'mcOS BS Inline Battery — Plasmoid minimalis untuk KDE Plasma 6.',
    stack: [{ name: 'Qt Engine', icon: SiQt }],
    github: 'https://github.com/yohanesokta/mcOS-BS-Inline-Battery',
    link: 'https://store.kde.org/p/2353015',
  },
  {
    image: '/images/lumino-api.png',
    title: 'Lumino RESTful API',
    category: 'web',
    description:
      'API resource dari proyek "Course Online" yang terintegrasi dengan Midtrans sebagai payment gateway.',
    stack: [
      { name: 'Express', icon: SiExpress },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
    github: 'https://github.com/yohanesokta/lumino_api',
  },
  {
    image: '/images/promind.jpg',
    title: 'Pro MIND',
    category: 'mobile',
    description:
      'Proyek untuk perlombaan Gemastik 2025 dan hak cipta keseluruhan milik Gemastik 2025.',
    stack: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Firebase', icon: SiFirebase },
    ],
    github: 'https://github.com/yohanesokta/Pro-Mind',
  },
  {
    image: '/images/personalchats.jpg',
    title: 'Personal Chat Apps',
    category: 'mobile',
    description:
      'Platform untuk melakukan chatting secara private untuk 2 orang. Cocok untuk pasangan.',
    stack: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'Cloudflare', icon: SiCloudflare },
      { name: 'Hono', icon: SiHono },
    ],
    github: 'https://github.com/yohanesokta/Personal-Messenger',
  },
  {
    image: '/images/glink.png',
    title: 'Glink - Short Link!',
    category: 'web',
    description:
      'Platform untuk membuat shortlink premium gratis dan bisa diedit kapan pun.',
    stack: [
      { name: 'PHP', icon: DiPhp },
      { name: 'Nginx', icon: SiNginx },
    ],
    link: 'https://glink.gt.tc',
    github: 'https://github.com/yohanesokta/Glink',
  },
  {
    image: '/images/yohancloud.png',
    title: 'YohanCloud - Lets Build!',
    category: 'web',
    description:
      'Platform untuk pembuatan website pribadi, tugas, maupun perusahaan sesuai kebutuhan Anda.',
    stack: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
    ],
  },
  {
    image: '/images/timers.png',
    title: 'Timers',
    category: 'systems',
    description: 'Aplikasi desktop timer lintas platform yang ringan berbasis Tauri dan Rust.',
    stack: [
      { name: 'Tauri', icon: SiTauri },
      { name: 'Rust', icon: SiRust },
      { name: 'Linux', icon: FaLinux },
      { name: 'macOS', icon: FaApple },
      { name: 'Windows', icon: FaWindows },
    ],
    link: 'https://github.com/yohanesokta/Timers/releases/tag/v0.4.0',
    linkLabel: 'Download Release',
    github: 'https://github.com/yohanesokta/Timers',
  },
  {
    image: '/images/wa-desktop-linux.png',
    title: 'WhatsApp Desktop Linux',
    category: 'systems',
    description:
      'Platform desktop WhatsApp untuk dijalankan di Linux dan Windows dengan fitur tambahan.',
    stack: [
      { name: 'WebView', icon: SiWebpack },
      { name: 'Electron', icon: SiElectron },
      { name: 'Linux', icon: FaLinux },
      { name: 'Windows', icon: FaWindows },
    ],
    link: 'https://github.com/yohanesokta/Whatsapp-Desktop-Unix/releases',
    linkLabel: 'Download Release',
    github: 'https://github.com/yohanesokta/Whatsapp-Desktop-Unix',
  },
  {
    image: '/images/n8n-wa.png',
    title: 'n8n WhatsApp Gateway',
    category: 'web',
    description:
      'Aplikasi ini menyediakan antarmuka web untuk memindai QR code dan menyediakan webhook untuk integrasi dengan layanan lain seperti n8n.',
    stack: [
      { name: 'Express', icon: SiExpress },
      { name: 'Baileys', icon: FaWhatsapp },
      { name: 'Node.js', icon: FaNodeJs },
    ],
    github: 'https://github.com/yohanesokta/n8n-whatsapp',
  },
  {
    image: '/images/bila-tofl.png',
    title: 'Web TOEFL',
    category: 'web',
    description:
      'Platform latihan dan ujian TOEFL online, tugas mahasiswa Informatika untuk mata kuliah dasar pemrograman web.',
    stack: [
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'JavaScript', icon: SiJavascript },
    ],
    link: 'https://yohanesokta.github.io/tofl_apps',
    github: 'https://github.com/yohanesokta/tofl_apps',
  },
  {
    image: '/images/nontonaja.png',
    title: 'Nonton Aja',
    category: 'web',
    description:
      'Platform katalog film untuk menjelajahi film favorit dengan mudah. Tugas dasar pemrograman web.',
    stack: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
    ],
    github: 'https://github.com/yohanesokta/dasar-pemrograman-web-4',
  },
  {
    image: '/images/mabautm.png',
    title: 'Maba UTM 2024',
    category: 'web',
    description:
      'Platform untuk membantu mahasiswa baru Universitas Trunojoyo Madura beradaptasi dengan lingkungan kampus.',
    stack: [
      { name: 'Laravel', icon: FaLaravel },
      { name: 'Cloudinary', icon: SiCloudinary },
      { name: 'MySQL', icon: SiMysql },
    ],
    github: 'https://github.com/yohanesokta/pendataan-maba-dev',
  },
  {
    image: '/images/mirrorsc.png',
    title: 'Mirror SC',
    category: 'systems',
    description:
      'Aplikasi Screen Mirroring via USB, dirancang untuk streaming dan mirroring perangkat dengan mudah.',
    stack: [
      { name: 'Python', icon: FaPython },
      { name: 'Windows', icon: FaWindows },
    ],
    github: 'https://github.com/yohanesokta/Mirror-SC',
  },
  {
    image: '/images/ejc.png',
    title: 'East Java Culture',
    category: 'web',
    description:
      'Jendela digital yang membawa Anda ke pesona budaya Jawa Timur, dari festival hingga destinasi bersejarah.',
    stack: [
      { name: 'React', icon: FaReact },
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'MongoDB', icon: SiMongodb },
    ],
    link: 'https://east-java-culture.vercel.app/',
    github: 'https://github.com/yohanesokta/EastJava-Culture',
  },
  {
    image: '/images/hanzsoft.png',
    title: 'Hanzsoft',
    category: 'web',
    description:
      'Website downloader perangkat lunak yang dirancang untuk kemudahan mengunduh berbagai aplikasi.',
    stack: [
      { name: 'PHP', icon: FaPhp },
      { name: 'Laravel', icon: FaLaravel },
      { name: 'MongoDB', icon: SiMongodb },
    ],
    github: 'https://github.com/yohanesokta/hanzsoft-websites',
  },
];

const ProjectCardItem = ({ project, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.12 });
  const hasSeparateDemo = project.link && project.link !== project.github;
  const isReleaseLink = Boolean(project.linkLabel);

  return (
    <Motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08, ease: 'easeOut' }}
      className="h-full"
    >
      <SpotlightCard
        className={`h-full flex flex-col p-5 sm:p-6 transition-all duration-300 hover:border-emerald-400/30 hover:bg-zinc-900/80 ${
          project.pinned ? 'border-emerald-400/15' : ''
        }`}
        spotlightColor="rgba(52, 211, 153, 0.13)"
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            {/* Project Visual: Standard Landscape OR Multi-Phone Mobile Showcase */}
            {project.mobileScreens ? (
              <div className="w-full aspect-[16/10] overflow-hidden rounded-xl mb-5 relative group/img bg-gradient-to-br from-zinc-950 via-zinc-900 to-emerald-950/35 border border-white/8 flex items-end justify-center gap-3 px-4 pt-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(52,211,153,0.16),transparent_65%)]"
                />
                {project.mobileScreens.map((src, screenIdx) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${project.title} preview ${screenIdx + 1}`}
                    loading="lazy"
                    className={`relative rounded-t-xl border border-white/15 shadow-2xl object-cover object-top transition-transform duration-500 ${
                      screenIdx === 1
                        ? 'h-[94%] z-10 group-hover/img:-translate-y-1.5'
                        : 'h-[82%] opacity-85 group-hover/img:-translate-y-0.5'
                    }`}
                  />
                ))}
                {project.pinned && (
                  <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                    <FaThumbtack className="w-2.5 h-2.5 -rotate-45" />
                    <span>Pinned</span>
                  </span>
                )}
              </div>
            ) : (
              project.image && (
                <div className="w-full aspect-[16/10] overflow-hidden rounded-xl mb-5 relative group/img bg-zinc-950 border border-white/6">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="object-cover w-full h-full transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent opacity-60" />
                  {project.pinned && (
                    <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                      <FaThumbtack className="w-2.5 h-2.5 -rotate-45" />
                      <span>Pinned</span>
                    </span>
                  )}
                </div>
              )
            )}

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight">
              {project.title}
            </h3>

            <p className="text-zinc-400 text-sm leading-relaxed mb-5">
              {project.description}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.stack.map((tech) => {
                const Icon = tech.icon;
                return (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-800/70 border border-white/6 rounded-lg text-xs font-medium text-zinc-300"
                  >
                    {Icon && <Icon className="text-xs text-emerald-400" />}
                    <span>{tech.name}</span>
                  </span>
                );
              })}
            </div>

            {(hasSeparateDemo || project.github) && (
              <div className="flex flex-wrap items-center gap-2.5 border-t border-white/6 pt-4">
                {hasSeparateDemo && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-zinc-950 bg-emerald-400 rounded-xl hover:bg-emerald-300 transition-all duration-200 shadow-sm shadow-emerald-500/20"
                  >
                    {isReleaseLink ? (
                      <>
                        <FiDownload size={13} />
                        <span>{project.linkLabel}</span>
                      </>
                    ) : (
                      <>
                        <span>Live Demo</span>
                        <FiArrowUpRight size={14} />
                      </>
                    )}
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-200 bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/8 rounded-xl transition-all duration-200"
                  >
                    <FaGithub size={14} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </SpotlightCard>
    </Motion.div>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const displayedProjects =
    activeCategory === 'all' && !showAll
      ? filteredProjects.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredProjects;

  const hasMoreToShow =
    activeCategory === 'all' && filteredProjects.length > INITIAL_VISIBLE_COUNT;

  return (
    <section id="projects" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">
            Selected Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Proyek Pilihan
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
            Kumpulan proyek web, backend API, desktop tooling, hingga aplikasi mobile yang pernah saya bangun.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category.id === 'all'
                ? projects.length
                : projects.filter((p) => p.category === category.id).length;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setActiveCategory(category.id);
                  setShowAll(false);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? 'bg-emerald-400 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20'
                    : 'bg-zinc-900/70 text-zinc-400 border-white/8 hover:text-white hover:border-white/20'
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive ? 'bg-zinc-950/20 text-zinc-950' : 'bg-white/6 text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {displayedProjects.map((project, index) => (
            <ProjectCardItem key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* Expand / Collapse button on "All" tab */}
        {hasMoreToShow && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-zinc-900/80 px-6 py-3 text-sm font-semibold text-zinc-200 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300 transition-all duration-200 cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Tampilkan Hanya Pinned</span>
                  <FiChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Lihat Semua {filteredProjects.length} Proyek</span>
                  <FiChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

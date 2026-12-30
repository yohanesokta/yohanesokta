import { useEffect, useRef, useState } from "react";
import { embeds } from "../static/experiences";
import { FiArrowUpRight, FiChevronDown, FiChevronUp, FiCheckCircle } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";

const EMBED_LABELS = {
  visioncane1: "Tim PKM-KC",
  visioncane2: "HIMATIF UTM",
  visioncane3: "WargaLab",
  appledeveloper: "Apple Developer Academy",
};

const InstagramEmbed = ({ embedKey }) => {
  const containerRef = useRef(null);
  const html = embeds[embedKey];

  useEffect(() => {
    if (!html) return;

    if (containerRef.current) {
      containerRef.current.innerHTML = html;
    }

    if (!window.instgrm) {
      const existingScript = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.instagram.com/embed.js";
        script.async = true;
        script.onload = () => {
          window.instgrm?.Embeds?.process();
        };
        document.body.appendChild(script);
      } else {
        existingScript.addEventListener("load", () => window.instgrm?.Embeds?.process(), { once: true });
      }
    } else {
      window.instgrm.Embeds.process();
    }
  }, [embedKey, html]);

  return (
    <div
      ref={containerRef}
      className="instagram-embed-container w-full mt-4 overflow-hidden rounded-xl bg-zinc-950/60 p-3 flex justify-center border border-white/6 min-h-[380px] items-center"
    />
  );
};

const ExperienceCard = ({ experience }) => {
  const [activeEmbedIndex, setActiveEmbedIndex] = useState(0);
  const [showEmbeds, setShowEmbeds] = useState(true);

  return (
    <article className="group rounded-2xl border border-white/8 bg-zinc-900/60 p-6 sm:p-7 shadow-xl shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-emerald-400/25 hover:bg-zinc-900/80">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
          {experience.date}
        </span>
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
        {experience.name}
      </h3>
      <p className="mt-1 mb-5 text-sm font-medium text-zinc-400">
        {experience.title}
      </p>

      {experience.story && (
        <blockquote className="mb-5 rounded-xl border-l-2 border-emerald-400/80 bg-zinc-950/60 px-4 py-3.5 text-sm italic leading-relaxed text-zinc-300">
          &ldquo;{experience.story}&rdquo;
        </blockquote>
      )}

      <ul className="space-y-2.5">
        {experience.jobs.map((job, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300">
            <FiCheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-emerald-400" />
            <span>{job}</span>
          </li>
        ))}
      </ul>

      {experience.image && (
        <div className="mt-5 w-full max-h-80 overflow-hidden rounded-xl border border-white/8 bg-zinc-950 relative group/exp-img">
          <img
            src={experience.image}
            alt={experience.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover/exp-img:scale-105"
          />
        </div>
      )}

      {experience.link && (
        <div className="mt-5 flex">
          <a
            href={experience.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-800/80 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300 transition-all duration-200"
          >
            <span>Lihat Dokumentasi</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {experience.embeds && experience.embeds.length > 0 && (
        <div className="mt-6 border-t border-white/8 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowEmbeds((prev) => !prev)}
              className="inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-400 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              <FaInstagram className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                Dokumentasi Instagram ({experience.embeds.length})
              </span>
              {showEmbeds ? (
                <FiChevronUp className="w-3.5 h-3.5" />
              ) : (
                <FiChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {showEmbeds && experience.embeds.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {experience.embeds.map((embedKey, idx) => {
                  const label = EMBED_LABELS[embedKey] || `Dokumentasi ${idx + 1}`;
                  const isActive = activeEmbedIndex === idx;
                  return (
                    <button
                      key={embedKey}
                      type="button"
                      onClick={() => setActiveEmbedIndex(idx)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                        isActive
                          ? "bg-emerald-400 text-zinc-950 border-emerald-400"
                          : "bg-zinc-800/80 text-zinc-400 border-white/8 hover:text-white hover:bg-zinc-800"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {showEmbeds && <InstagramEmbed embedKey={experience.embeds[activeEmbedIndex]} />}
        </div>
      )}
    </article>
  );
};

export default ExperienceCard;

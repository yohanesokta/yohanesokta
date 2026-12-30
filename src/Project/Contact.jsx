import { useState } from 'react';
import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa6';
import { FiSend, FiCheck, FiCopy } from 'react-icons/fi';

const Contact = () => {
  const WHATSAPP_NUMBER = '6281977330481';
  const DISPLAY_NUMBER = '+62 819-7733-0481';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(`+${WHATSAPP_NUMBER}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;
    const waMessage = `Halo, perkenalkan saya ${name}.\nEmail: ${email}\n\nPesan:\n${message}`;
    const encodedMessage = encodeURIComponent(waMessage);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6 overflow-hidden"
    >
      {/* Subtle cohesive emerald & teal ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="max-w-2xl mx-auto mb-14 text-center">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Hubungi Saya
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Punya ide proyek, kolaborasi backend/sistem, atau sekadar ingin ngobrol? Kirim pesan langsung ke WhatsApp saya.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-900/65 p-6 sm:p-10 backdrop-blur-xl shadow-2xl shadow-black/40">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Kirim Pesan Langsung
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Isi formulir di samping dan pesan Anda akan langsung diarahkan ke chat WhatsApp saya agar lebih cepat direspons.
                </p>

                <div className="mt-7 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <FaWhatsapp className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                        WhatsApp
                      </p>
                      <p className="text-sm font-semibold text-white">{DISPLAY_NUMBER}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    aria-label="Salin nomor WhatsApp"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-950/60 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-emerald-400/40 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <FiCopy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-white/8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src="https://avatars.githubusercontent.com/u/111877508?v=4"
                    alt="Yohanes Oktanio"
                    className="w-10 h-10 rounded-full border border-white/15 object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">Yohanes Oktanio</p>
                    <p className="text-xs font-mono text-zinc-500">Madura, Indonesia</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://github.com/yohanesokta"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-zinc-950/70 text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/40 transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/yohanesokta/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-zinc-950/70 text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/40 transition-colors"
                  >
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/yohanesoktanio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-zinc-950/70 text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/40 transition-colors"
                  >
                    <FaInstagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Form Panel */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Contoh: Budi Santoso"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Pesan Anda
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Ceritakan sedikit tentang proyek atau hal yang ingin didiskusikan..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2.5 w-full px-6 py-3.5 text-sm sm:text-base font-bold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl shadow-lg shadow-emerald-500/20 transition-all duration-200 cursor-pointer"
              >
                <FiSend className="w-4 h-4" />
                <span>Kirim via WhatsApp</span>
                <FaWhatsapp className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

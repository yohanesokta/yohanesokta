const STACKS = [
  {
    name: "TypeScript",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
  },
  {
    name: "C++",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg",
  },
  {
    name: "Rust",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/rust/rust-original.svg",
  },
  {
    name: "Laravel",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/laravel/laravel-original.svg",
  },
  {
    name: "Flutter",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg",
  },
  {
    name: "Swift",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/swift/swift-original.svg",
  },
  {
    name: "Bun",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bun/bun-original.svg",
  },
  {
    name: "Docker",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://raw.githubusercontent.com/devicons/devicon/refs/heads/master/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Nginx",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nginx/nginx-original.svg",
  },
  {
    name: "Linux",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg",
  },
  {
    name: "Debian",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/debian/debian-plain.svg",
  },
  {
    name: "Cloudflare",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cloudflare/cloudflare-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
  },
];

const StackPill = ({ stack }) => (
  <div className="mx-2.5 flex-shrink-0 flex items-center gap-3 rounded-xl border border-white/8 bg-zinc-900/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-400/35 hover:bg-zinc-900">
    <img
      src={stack.icon}
      alt={stack.name}
      loading="lazy"
      className="h-6 w-6 object-contain"
    />
    <span className="whitespace-nowrap">{stack.name}</span>
  </div>
);

const RunningText = () => {
  return (
    <div className="marquee-container marquee-mask relative w-full overflow-hidden py-2">
      <div className="marquee-track">
        <div className="flex items-center">
          {STACKS.map((stack) => (
            <StackPill key={stack.name} stack={stack} />
          ))}
        </div>
        <div className="flex items-center" aria-hidden="true">
          {STACKS.map((stack) => (
            <StackPill key={`dup-${stack.name}`} stack={stack} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RunningText;

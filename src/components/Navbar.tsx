"use client";

const navItems = [
  { label: "代表项目", href: "#projects" },
  { label: "职业经历", href: "#career" },
  { label: "学习与实践", href: "#learning" },
  { label: "长期积累", href: "#growth" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/72 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-[72px] lg:px-10">
        <a
          href="#top"
          className="shrink-0 text-[17px] font-semibold tracking-[0.01em] text-white/92 transition hover:text-cyan-200 sm:text-[18px]"
        >
          闫朝霞｜个人作品网站
        </a>

        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/70 transition-colors duration-200 hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

"use client";

import { usePathname } from "next/navigation";

const links = [
  { label: "Bosh sahifa", href: "/" },
  { label: "Shoirlar", href: "/shoirlar" },
  { label: "Qidiruv", href: "/qidiruv" },
  { label: "Mening sahifam", href: "/profil" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex sticky top-4 z-50 justify-between items-center max-w-7xl mx-auto rounded-full border border-ink mx-4 mt-4 px-6 py-2 bg-cream/80 backdrop-blur-md">
      <div className="font-display text-headline-md text-ink tracking-tighter shrink-0">
        Sheriyat
      </div>

      <ul className="flex gap-8 items-center">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href}>
              <a
                href={link.href}
                className={
                  active
                    ? "font-display text-ui-label uppercase tracking-widest text-terracotta-dust font-bold border-b-2 border-terracotta-dust pb-1 transition-transform hover:scale-95 duration-300"
                    : "font-display text-ui-label uppercase tracking-widest text-on-surface-variant hover:text-terracotta-dust transition-colors duration-300"
                }
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-4">
        <button className="font-display text-ui-label uppercase tracking-widest bg-ink text-cream px-6 py-2 rounded-full hover:bg-terracotta-dust transition-colors">
          Kirish
        </button>
      </div>
    </nav>
  );
}

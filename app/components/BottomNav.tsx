"use client";

import { usePathname } from "next/navigation";

const tabs = [
  { label: "Bosh sahifa", icon: "home", href: "/" },
  { label: "Qidiruv", icon: "search", href: "/qidiruv" },
  { label: "Sevimlilar", icon: "favorite", href: "/sevimlilar" },
  { label: "Profil", icon: "person", href: "/profil" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-6 left-0 right-0 mx-auto w-[90%] z-50 flex justify-around items-center py-3 px-6 bg-cream/80 backdrop-blur-md rounded-full border border-ink shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <a
            key={tab.href}
            href={tab.href}
            className={
              active
                ? "flex flex-col items-center justify-center text-terracotta-dust scale-110 active:scale-95 transition-all duration-300"
                : "flex flex-col items-center justify-center text-on-surface-variant hover:text-terracotta-dust active:scale-95 transition-all duration-300"
            }
          >
            <span
              className="material-symbols-outlined"
              style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {tab.icon}
            </span>
            <span className="font-display text-[10px] tracking-widest mt-1">
              {tab.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

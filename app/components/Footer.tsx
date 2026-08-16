const links = ["Instagram", "Telegram", "About", "Privacy", "Contact"];

export default function Footer() {
  return (
    <footer className="hidden lg:flex w-full px-margin-desktop py-12 flex-row justify-between items-end border-t border-ink mt-section-gap pt-margin-desktop bg-surface">
      <div>
        <h2 className="font-display text-display-lg-mobile text-ink">
          Sheriyat
        </h2>
        <p className="font-body text-caption-plate text-ink mt-2">
          © 2026 SHERIYAT. A MODERN LITERARY ARCHIVE.
        </p>
      </div>
      <ul className="flex flex-wrap gap-6">
        {links.map((label) => (
          <li key={label}>
            <a
              href="#"
              className="font-body text-caption-plate text-on-surface-variant hover:text-terracotta-dust transition-colors"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

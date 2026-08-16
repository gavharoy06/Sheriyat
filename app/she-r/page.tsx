import PageShell from "@/app/components/PageShell";

const stanzas = [
  [
    "Yurtim, seni yana oldim qalamga,",
    "Yana darding bilan bag'rim tilindi.",
    "Seni kuylamasam, yorug' olamga,",
    "Kelganim bekorga ekan bilindi.",
  ],
  [
    "Sen o'zing navosan, sen o'zing navo,",
    "Gar yo'qsa navozish, topilsin davo.",
    "Har necha kuylasam, kamdir, ehtimol,",
    "Men senga baxshida aylab jismu jon.",
  ],
  [
    "Tog'laring boshida qorlar charaqlar,",
    "Bog'laring qo'ynida gullar yaraqlar.",
    "Daryolaring mavji ko'ngil eritar,",
    "Dashtlaring kengligi dardni aritar.",
  ],
  [
    "Qadim tarixing bor, shonli o'tmishing,",
    "Buyuk allomalar etgan parvarish.",
    "Har bir qarich yering muqaddas, aziz,",
    "Senga fido bo'lsin bu omonat jism.",
  ],
];

const similarPoems = [
  {
    author: "Erkin Vohidov",
    title: "O'zbegim",
    excerpt: "Qasida bitdim senga, ey o'zbegim, / Tarixing bitmas doston, ey o'zbegim...",
    inverted: false,
  },
  {
    author: "Muhammad Yusuf",
    title: "Vatanim",
    excerpt: "Men dunyoni nima qildim, / O'zing yorug' jahonim...",
    inverted: true,
  },
  {
    author: "Hamid Olimjon",
    title: "O'zbekiston",
    excerpt: "O'lka bo'lib o'lkalar ichra, / Sen o'zing bitta san...",
    inverted: false,
  },
];

export default function PoemPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-8 md:pt-16">
        {/* Breadcrumb - desktop only */}
        <div className="hidden md:flex items-center gap-2 font-display text-ui-label uppercase tracking-widest text-on-surface-variant mb-16">
          <a href="/" className="hover:text-terracotta-dust transition-colors">
            Bosh sahifa
          </a>
          <span>›</span>
          <a href="/shoirlar" className="hover:text-terracotta-dust transition-colors">
            Shoirlar
          </a>
          <span>›</span>
          <span className="text-ink">O&apos;zbekiston</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Left column: poet info */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col items-start">
            <div className="relative mb-6">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border border-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Abdulla Oripov"
                  className="w-full h-full object-cover grayscale"
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                />
              </div>
              <button
                aria-label="Sevimliga qo'shish"
                className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-cream border border-ink flex items-center justify-center hover:bg-terracotta-dust hover:text-cream transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  favorite_border
                </span>
              </button>
            </div>

            <h2 className="font-display text-headline-md text-ink uppercase mb-1">
              Abdulla
              <br />
              Oripov
            </h2>
            <div className="w-10 h-[2px] bg-ink my-4" />

            <div className="border-l border-dashed border-ink pl-4 mb-8">
              <p className="font-body text-caption-plate text-on-surface-variant">
                (1941 – 2016)
              </p>
              <p className="font-body text-caption-plate italic text-on-surface-variant mt-1">
                O&apos;zbekiston Qahramoni, xalq shoiri.
              </p>
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream border-[1.5px] border-ink text-ink font-display text-ui-label uppercase tracking-widest hover:bg-terracotta-dust hover:text-cream hover:border-terracotta-dust transition-all duration-300 shadow-[4px_4px_0px_#000] hover:shadow-[2px_2px_0px_#000] hover:translate-y-[2px] hover:translate-x-[2px]"
            >
              Shoirning barcha she&apos;rlari
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </a>
          </div>

          {/* Right column: poem text */}
          <div className="md:col-span-8 lg:col-span-9 flex flex-col mt-12 md:mt-0 pb-16 md:pb-section-gap">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase tracking-tighter mb-12 md:mb-16 relative">
              O&apos;ZBEKISTON
              <div className="absolute -bottom-6 md:-bottom-8 left-0 w-24 h-[2px] bg-ink" />
            </h1>

            <div className="bg-white border border-outline-variant p-6 md:p-16 shadow-[8px_8px_0px_rgba(0,0,0,0.05)] relative">
              <div className="hidden md:block absolute top-4 right-4 text-surface-container-highest font-display text-[120px] leading-none opacity-20 pointer-events-none select-none">
                &quot;
              </div>
              <article className="font-body text-poetry-excerpt text-on-surface leading-[1.8] space-y-8 max-w-2xl">
                {stanzas.map((stanza, i) => (
                  <p key={i}>
                    {stanza.map((line, j) => (
                      <span key={j}>
                        {line}
                        {j < stanza.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                ))}
              </article>

              <div className="mt-16 pt-8 border-t border-dotted border-outline-variant flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-px h-4 bg-ink" />
                  <span className="font-body text-caption-plate text-on-surface-variant">
                    Yozilgan sanasi: 1972 yil
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Vatan", "Sog'inch"].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full border border-outline text-on-surface-variant font-display text-[10px] uppercase tracking-widest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar poems */}
        <section className="mt-16 md:mt-section-gap w-full border-t border-ink pt-12 md:pt-16 pb-16">
          <h3 className="font-display text-headline-md text-ink uppercase tracking-tighter mb-10 md:mb-12 text-center">
            O&apos;XSHASH SHE&apos;RLAR
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-gutter">
            {similarPoems.map((poem) => (
              <a
                key={poem.title}
                href="#"
                className={
                  poem.inverted
                    ? "group block border border-ink bg-ink text-cream p-8 transition-transform duration-500 hover:-translate-y-2 md:translate-y-8 relative"
                    : "group block border border-ink bg-cream p-8 transition-transform duration-500 hover:-translate-y-2 relative shadow-[4px_4px_0px_#000]"
                }
              >
                <div
                  className={
                    poem.inverted
                      ? "font-body text-caption-plate text-on-surface-variant mb-6 border-b border-dotted border-outline pb-2"
                      : "font-body text-caption-plate text-on-surface-variant mb-6 border-b border-dotted border-ink pb-2"
                  }
                >
                  {poem.author}
                </div>
                <h4
                  className={
                    poem.inverted
                      ? "font-display text-[24px] leading-tight text-cream uppercase mb-8 group-hover:text-terracotta-dust transition-colors"
                      : "font-display text-[24px] leading-tight text-ink uppercase mb-8 group-hover:text-terracotta-dust transition-colors"
                  }
                >
                  {poem.title}
                </h4>
                <p
                  className={
                    poem.inverted
                      ? "font-body text-[16px] text-surface-variant italic line-clamp-3"
                      : "font-body text-[16px] text-on-surface-variant italic line-clamp-3"
                  }
                >
                  {poem.excerpt}
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-terracotta-dust">
                    north_east
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

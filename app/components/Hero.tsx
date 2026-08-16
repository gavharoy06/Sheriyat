export default function Hero() {
  return (
    <>
      {/* ================= DESKTOP HERO ================= */}
      <section className="hidden lg:block max-w-[1440px] mx-auto px-margin-desktop py-section-gap">
        <div className="grid grid-cols-12 gap-gutter items-center min-h-[80vh]">
          {/* Left column: headline + copy */}
          <div className="col-span-6 flex flex-col justify-center relative z-10 space-y-12">
            <div className="relative">
              <span className="absolute -top-12 -left-8 font-display text-ui-label text-outline rotate-[-90deg]">
                01
              </span>
              <h1 className="font-display text-display-xl uppercase flex flex-col leading-none">
                <span className="block">SO&apos;ZLAR BILAN</span>
                <span className="block font-body italic text-terracotta-dust">
                  YASHAGAN
                </span>
                <span className="block">QALBLAR</span>
              </h1>
              <p className="font-body text-body-main italic text-on-surface-variant mt-6 max-w-md">
                o&apos;zbek she&apos;riyatining jonli arxivi
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["KLASSIK", "ZAMONAVIY SHE'RIYAT", "JAMOA"].map((tag) => (
                <span
                  key={tag}
                  className="font-display text-ui-label uppercase tracking-widest px-4 py-2 border border-ink rounded-full text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 items-center">
              <button className="font-display text-ui-label uppercase tracking-widest bg-ink text-cream px-8 py-4 rounded-full flex items-center gap-2 hover:bg-terracotta-dust transition-colors">
                She&apos;rlarni ko&apos;rish
                <span className="material-symbols-outlined text-[1.2em]">
                  arrow_forward
                </span>
              </button>
              <button className="font-display text-ui-label uppercase tracking-widest border-2 border-ink text-ink px-8 py-4 rounded-full hover:bg-surface-variant transition-colors">
                Shoir bo&apos;ling
              </button>
            </div>

            <div className="flex items-center gap-6 mt-8">
              <div className="font-display text-headline-md font-bold text-ink">
                500+
              </div>
              <div className="flex-1 border-b border-ink border-dotted" />
              <div className="font-body text-caption-plate text-on-surface-variant text-right max-w-[200px]">
                she&apos;r, o&apos;nlab shoirlar, bitta uy
              </div>
            </div>
          </div>

          {/* Right column: asymmetric collage */}
          <div className="col-span-6 relative h-[800px]">
            {/* Large B&W portrait */}
            <div className="absolute top-0 right-0 w-[70%] aspect-[3/4] z-10 shadow-[4px_4px_0px_#1a1a1a] bg-surface-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Shoirning qora-oq portreti"
                className="w-full h-full object-cover filter grayscale contrast-125"
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
              />
              <div className="absolute -left-6 bottom-12 flex items-start gap-2 bg-cream p-3 border border-ink shadow-[4px_4px_0px_#1a1a1a]">
                <div className="w-px h-12 border-l border-dashed border-ink mt-1" />
                <div>
                  <p className="font-display text-ui-label uppercase tracking-widest text-terracotta-dust">
                    Asoschi
                  </p>
                  <p className="font-body text-caption-plate">
                    Alisher Navoiy, XV asr
                  </p>
                </div>
              </div>
            </div>

            {/* Poem excerpt card */}
            <div className="absolute top-[15%] left-[5%] w-[45%] aspect-square bg-cream border border-ink p-8 z-20 flex flex-col justify-center shadow-[4px_4px_0px_#1a1a1a]">
              <span className="material-symbols-outlined text-terracotta-dust text-4xl mb-4 opacity-50">
                format_quote
              </span>
              <p className="font-body text-poetry-excerpt italic text-ink leading-snug">
                &quot;Olam ahliga qiling mardumlig&apos;...&quot;
              </p>
            </div>

            {/* Abstract texture card */}
            <div className="absolute bottom-[10%] left-[10%] w-[40%] aspect-[4/3] z-30 shadow-[4px_4px_0px_#1a1a1a] border border-ink overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Abstrakt siyoh tekstura"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80"
              />
              <div className="absolute inset-0 bg-ink/30 flex items-center justify-center">
                <span className="font-display text-headline-md text-cream mix-blend-overlay opacity-90 uppercase tracking-widest transform -rotate-12">
                  she&apos;riyat
                </span>
              </div>
            </div>

            {/* Minimal line-art card */}
            <div className="absolute bottom-0 right-[15%] w-[35%] aspect-square z-20 bg-surface border border-ink shadow-[4px_4px_0px_#1a1a1a] p-4 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full opacity-80"
                fill="none"
                stroke="var(--color-ink)"
              >
                <circle cx="50" cy="50" r="40" strokeWidth="1" />
                <circle cx="50" cy="50" r="28" strokeWidth="1" strokeDasharray="4 3" />
                <circle cx="50" cy="50" r="6" fill="var(--color-ink)" />
              </svg>
            </div>

            {/* Decorative spinning badge */}
            <div className="absolute top-[-5%] left-[60%] w-32 h-32 z-40 animate-[spin_20s_linear_infinite]">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
                <path
                  id="circlePath"
                  d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  fill="none"
                />
                <text fontSize="7.5" letterSpacing="2" fill="var(--color-ink)">
                  <textPath href="#circlePath">
                    O&apos;QI • SHE&apos;R YAS • O&apos;QI • SHE&apos;R YAS •
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MOBILE HERO ================= */}
      <section className="lg:hidden flex flex-col px-margin-mobile pt-12 gap-12">
        <div className="flex flex-col gap-8 relative">
          <div className="absolute left-[-24px] top-0 bottom-0 w-px border-l border-dashed border-ink opacity-20" />
          <h2 className="font-display text-display-lg-mobile uppercase text-ink break-words max-w-sm">
            SO&apos;ZLAR
            <br />
            BILAN
            <br />
            YASHAGAN
            <br />
            QALBLAR
          </h2>
          <button className="w-full bg-ink text-cream py-4 px-6 rounded-full font-display text-ui-label uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-terracotta-dust transition-colors duration-300">
            She&apos;rlarni ko&apos;rish
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Swipeable collage carousel */}
        <div className="w-full overflow-hidden relative -mx-margin-mobile px-margin-mobile">
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-8 snap-x snap-mandatory">
            <div className="snap-center shrink-0 w-[280px] h-[360px] bg-secondary-container rounded-[20px] overflow-hidden relative border border-ink shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover grayscale"
                alt="Alisher Navoiy portreti"
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-cream/90 backdrop-blur-sm p-4 rounded-lg border border-ink">
                <p className="font-display text-ui-label text-ink uppercase tracking-widest">
                  Alisher Navoiy
                </p>
              </div>
            </div>

            <div className="snap-center shrink-0 w-[280px] h-[360px] bg-cream rounded-[20px] p-8 border border-ink flex flex-col justify-center relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="absolute top-4 left-4 w-12 h-px bg-terracotta-dust" />
              <p className="font-body text-poetry-excerpt text-ink italic leading-relaxed">
                &quot;Olam ahli bilinki, ishq ermish asr...&quot;
              </p>
              <p className="font-body text-caption-plate text-on-surface-variant mt-6 border-l border-dashed border-ink pl-4">
                G&apos;azallar to&apos;plami
              </p>
            </div>

            <div className="snap-center shrink-0 w-[280px] h-[360px] rounded-[20px] overflow-hidden relative border border-ink shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover"
                alt="Abstrakt tekstura"
                src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80"
              />
              <div className="absolute inset-0 bg-ink/20 mix-blend-multiply" />
              <div className="absolute top-4 right-4 bg-terracotta-dust text-cream px-3 py-1 rounded-full font-display text-ui-label">
                YANGI
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-col gap-4 pt-8 pb-24">
          <div className="w-full h-px bg-ink" />
          <div className="flex justify-between items-end">
            <span className="font-display text-display-lg-mobile text-ink tracking-tighter">
              500+
            </span>
            <span className="font-display text-ui-label text-on-surface-variant uppercase tracking-widest pb-2">
              Nodir asarlar
            </span>
          </div>
          <div className="w-full h-px bg-ink" />
        </div>
      </section>
    </>
  );
}

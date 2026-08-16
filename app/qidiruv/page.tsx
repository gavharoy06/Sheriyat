import PageShell from "@/app/components/PageShell";

const filters = ["Barchasi", "Ishq", "Vatan", "G'am", "Umid", "Tabiat", "Do'stlik"];

export default function QidiruvPage() {
  return (
    <PageShell>
      {/* ================= HEADER (shared) ================= */}
      <header className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-12 md:pt-section-gap mb-12 md:mb-24">
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase mb-8 md:mb-12">
          SHE&apos;RLARNI TOPING
        </h1>

        <div className="relative max-w-3xl mb-6 md:mb-8">
          <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            type="text"
            placeholder="Shoir, mavzu yoki so'z qidiring..."
            className="w-full bg-cream border border-ink rounded-full py-4 md:py-6 pl-16 pr-6 font-body text-body-main text-ink placeholder:text-on-surface-variant focus:outline-none focus:border-terracotta-dust focus:border-2 focus:ring-0 transition-all"
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-2 md:pb-0">
            {filters.map((filter, i) => (
              <button
                key={filter}
                className={
                  i === 0
                    ? "px-6 py-2 rounded-full border border-ink bg-ink text-cream font-display text-ui-label uppercase tracking-widest flex-shrink-0 transition-colors hover:bg-terracotta-dust hover:border-terracotta-dust"
                    : "px-6 py-2 rounded-full border border-ink bg-transparent text-ink font-display text-ui-label uppercase tracking-widest flex-shrink-0 transition-colors hover:bg-terracotta-dust hover:text-cream hover:border-terracotta-dust"
                }
              >
                {filter}
              </button>
            ))}
          </div>
          <button className="hidden md:flex items-center gap-2 px-6 py-2 border-b border-ink font-display text-ui-label uppercase tracking-widest text-ink hover:text-terracotta-dust hover:border-terracotta-dust transition-colors self-start">
            Davr bo&apos;yicha
            <span className="material-symbols-outlined text-sm">arrow_drop_down</span>
          </button>
        </div>
        <div className="hidden md:block mt-8 border-b border-dotted border-ink w-full" />
      </header>

      {/* ================= DESKTOP RESULTS GRID ================= */}
      <div className="hidden md:grid max-w-7xl mx-auto grid-cols-12 gap-gutter px-margin-desktop">
        {/* Card 1: standard */}
        <article className="col-span-5 p-8 border border-ink bg-cream flex flex-col group cursor-pointer hover:border-terracotta-dust transition-colors min-h-[400px]">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 border border-ink rounded-full font-display text-ui-label uppercase tracking-widest text-ink">
              Ishq
            </span>
          </div>
          <blockquote className="font-body text-poetry-excerpt text-ink mb-auto italic">
            &quot;Seni ko&apos;rdim, dunyo ko&apos;zimga, Boshqacha bir rangda
            ko&apos;rindi...&quot;
          </blockquote>
          <div className="mt-8 pt-6 border-t border-dotted border-ink flex justify-between items-end">
            <div>
              <h3 className="font-display text-headline-md text-ink uppercase">
                ABDULLA ORIPOV
              </h3>
              <p className="font-body text-caption-plate text-on-surface-variant mt-2">
                1974 yil
              </p>
            </div>
            <span className="material-symbols-outlined text-ink group-hover:text-terracotta-dust transition-colors">
              arrow_forward
            </span>
          </div>
        </article>

        {/* Card 2: inverted */}
        <article className="col-span-7 p-10 bg-ink text-cream flex flex-col group cursor-pointer hover:bg-charcoal transition-colors min-h-[400px]">
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="px-3 py-1 border border-cream rounded-full font-display text-ui-label uppercase tracking-widest text-cream">
              Vatan
            </span>
            <span className="px-3 py-1 border border-cream rounded-full font-display text-ui-label uppercase tracking-widest text-cream">
              XX Asr
            </span>
          </div>
          <blockquote className="font-display text-display-lg-mobile text-cream mb-auto leading-tight">
            &quot;Men nechun sevaman O&apos;zbekistonni, Tuprog&apos;in
            ko&apos;zimga aylab to&apos;tiyo...&quot;
          </blockquote>
          <div className="mt-12 flex justify-between items-end">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-cream bg-surface-variant" />
              <h3 className="font-display text-headline-md text-cream uppercase">
                ERKIN VOHIDOV
              </h3>
            </div>
            <span className="material-symbols-outlined text-cream group-hover:text-terracotta-dust transition-colors">
              arrow_forward
            </span>
          </div>
        </article>

        {/* Card 3: vertical with image */}
        <article className="col-span-4 p-8 border border-ink bg-surface flex flex-col group cursor-pointer hover:border-terracotta-dust transition-colors min-h-[500px]">
          <div className="w-full h-48 mb-8 border border-ink relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Yolg'iz daraxt, minimalist"
              className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 transition-transform duration-700"
              src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80"
            />
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 border border-ink rounded-full font-display text-ui-label uppercase tracking-widest text-ink">
              Tabiat
            </span>
          </div>
          <blockquote className="font-body text-poetry-excerpt text-ink mb-auto italic">
            &quot;Kuz keldi, barglar to&apos;kildi sekin, Mening ham
            qalbimda bir sokinlik bor.&quot;
          </blockquote>
          <div className="mt-8 pt-6 border-t border-dotted border-ink flex justify-between items-end">
            <h3 className="font-display text-ui-label text-ink uppercase font-bold">
              ZULFIYA
            </h3>
            <span className="material-symbols-outlined text-ink group-hover:text-terracotta-dust transition-colors">
              east
            </span>
          </div>
        </article>

        {/* Card 4: wide with museum plate */}
        <article className="col-span-8 p-8 border border-ink bg-cream flex flex-col group cursor-pointer hover:border-terracotta-dust transition-colors min-h-[500px] relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 border border-ink rounded-full opacity-10" />
          <div className="absolute -right-10 -bottom-10 w-64 h-64 border border-ink rounded-full opacity-10" />
          <div className="flex flex-wrap gap-2 mb-6 relative z-10">
            <span className="px-3 py-1 border border-ink rounded-full font-display text-ui-label uppercase tracking-widest text-ink">
              Falsafa
            </span>
          </div>
          <div className="flex flex-col md:flex-row gap-8 mb-auto relative z-10">
            <div className="md:w-1/3">
              <div className="border-l border-dotted border-ink pl-4 py-2">
                <p className="font-body text-caption-plate text-on-surface-variant uppercase tracking-widest">
                  MUSEUM PLATE NO. 042
                </p>
                <p className="font-body text-caption-plate text-on-surface-variant mt-2">
                  Inson borlig&apos;i va o&apos;tkinchi vaqt haqida chuqur
                  mulohaza, xom she&apos;riy shaklda.
                </p>
              </div>
            </div>
            <blockquote className="md:w-2/3 font-body text-poetry-excerpt text-ink italic md:text-right">
              &quot;O&apos;tkinchi dunyoda izlaganim ne? Faqat bir tomchi
              nur, faqat bir nafas...&quot;
            </blockquote>
          </div>
          <div className="mt-8 pt-6 border-t border-dotted border-ink flex justify-between items-end relative z-10">
            <h3 className="font-display text-headline-md text-ink uppercase">
              RAUF PARFI
            </h3>
            <span className="material-symbols-outlined text-ink group-hover:text-terracotta-dust transition-colors">
              arrow_forward
            </span>
          </div>
        </article>
      </div>

      <div className="hidden md:flex max-w-7xl mx-auto mt-16 justify-center">
        <button className="px-8 py-4 border-2 border-ink rounded-full font-display text-ui-label uppercase tracking-widest text-ink hover:bg-ink hover:text-cream transition-colors flex items-center gap-3">
          Yana yuklash
          <span className="material-symbols-outlined text-sm">refresh</span>
        </button>
      </div>

      {/* ================= MOBILE RESULTS LIST ================= */}
      <div className="md:hidden flex flex-col gap-6 px-margin-mobile">
        {[
          {
            tags: ["Ishq", "Mumtoz"],
            excerpt:
              "\"Mening ko'nglimki, gulzori jamolingdan munavvardur...\"",
            author: "Alisher Navoiy",
            era: "XV asr",
          },
          {
            tags: ["Vatan", "Zamonaviy"],
            excerpt:
              "\"O'zbekiston, vatanim manim, ko'zlarimning qorachig'isan...\"",
            author: "Abdulla Oripov",
            era: "XX asr",
          },
          {
            tags: ["Tabiat", "Lirika"],
            excerpt: "\"Buloq boshida qizlar, suv olar kular...\"",
            author: "Zulfiya",
            era: "XX asr",
          },
        ].map((poem) => (
          <article
            key={poem.author}
            className="p-6 border border-ink bg-cream rounded-[20px] relative"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-wrap gap-2">
                {poem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 border border-ink rounded-full font-display text-ui-label uppercase tracking-widest text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="material-symbols-outlined text-ink">
                bookmark_border
              </span>
            </div>
            <blockquote className="font-body text-poetry-excerpt text-ink italic mb-6">
              {poem.excerpt}
            </blockquote>
            <div className="pt-4 border-t border-dotted border-ink flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                  person
                </span>
              </div>
              <div>
                <p className="font-display text-ui-label text-ink uppercase">
                  {poem.author}
                </p>
                <p className="font-body text-caption-plate text-on-surface-variant">
                  {poem.era}
                </p>
              </div>
            </div>
          </article>
        ))}

        <button className="w-full py-4 border-2 border-ink rounded-full font-display text-ui-label uppercase tracking-widest text-ink hover:bg-ink hover:text-cream transition-colors flex items-center justify-center gap-3">
          Yana yuklash
          <span className="material-symbols-outlined text-sm">refresh</span>
        </button>
      </div>
    </PageShell>
  );
}

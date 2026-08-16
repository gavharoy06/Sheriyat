import PageShell from "../components/PageShell";

const favorites = [
  {
    tag: "G'azal",
    title: "Oqil bo'l",
    excerpt: "Ey ko'ngul, oqil bo'l, dunyo ishi bebaqodur...",
    author: "Alisher Navoiy",
    era: "15-asr",
    variant: "standard" as const,
    offsetClass: "",
  },
  {
    tag: "Zamonaviy",
    title: "Kuz fasli",
    excerpt: "Oltin barglar to'kilur ohista, mening umrim kabi...",
    author: "Abdulla Oripov",
    era: "20-asr",
    variant: "inverted" as const,
    offsetClass: "lg:mt-12",
  },
  {
    tag: "Ruboiy",
    title: "Ishq dardi",
    author: "Bobur",
    variant: "image" as const,
    offsetClass: "",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&q=80",
  },
  {
    tag: "Qasida",
    title: "Tong nasimi",
    excerpt: "Esar tong nasimi jonfizo bo'lib...",
    author: "Mashrab",
    era: "17-asr",
    variant: "standard" as const,
    offsetClass: "lg:-mt-12",
  },
];

export default function ProfilPage() {
  return (
    <PageShell>
      <div className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-8 md:pt-16 pb-16 md:pb-section-gap">
        {/* Header */}
        <section className="mb-12 md:mb-24 relative">
          <div className="max-w-3xl">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase mb-6">
              MENING SAHIFAM
            </h1>
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full border-2 border-ink overflow-hidden bg-surface-variant">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Foydalanuvchi profili"
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&q=80"
                />
              </div>
              <div>
                <h2 className="font-body text-body-main text-ink font-bold">
                  Aziz Alimov
                </h2>
                <p className="font-body text-caption-plate text-on-surface-variant uppercase tracking-widest mt-1">
                  24 sevimli she&apos;r
                </p>
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-0 hidden lg:flex items-start gap-4">
            <div className="w-px h-32 bg-ink opacity-20" style={{ borderLeft: "1px dashed var(--color-ink)" }} />
            <div className="pt-4 max-w-[200px]">
              <p className="font-body text-caption-plate text-on-surface-variant">
                ARCHIVE NO. 402
                <br />
                PERSONAL COLLECTION
                <br />
                CURATED 2026
              </p>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="mb-10 md:mb-16 flex gap-4 border-b border-ink pb-4">
          <button className="px-6 py-2 rounded-full bg-ink text-cream font-display text-ui-label uppercase tracking-widest hover:bg-terracotta-dust transition-colors">
            Sevimlilar
          </button>
          <button className="px-6 py-2 rounded-full border border-ink text-ink font-display text-ui-label uppercase tracking-widest hover:border-terracotta-dust hover:text-terracotta-dust transition-colors">
            To&apos;plamlar
          </button>
        </section>

        {/* Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 md:mb-24">
          {favorites.map((poem) => {
            if (poem.variant === "image") {
              return (
                <article
                  key={poem.title}
                  className={`group relative border border-ink overflow-hidden h-[400px] flex flex-col ${poem.offsetClass}`}
                >
                  <div className="h-1/2 relative border-b border-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt="Buxoro ko'chasi"
                      className="w-full h-full object-cover filter grayscale"
                      src={poem.image}
                    />
                    <button className="absolute top-4 right-4 text-terracotta-dust hover:scale-110 transition-transform z-10 bg-cream/80 p-2 rounded-full backdrop-blur-sm border border-ink">
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="p-6 bg-cream flex-grow flex flex-col justify-between">
                    <div>
                      <span className="px-3 py-1 border border-ink rounded-full font-display text-ui-label uppercase inline-block mb-4">
                        {poem.tag}
                      </span>
                      <h3 className="font-display text-headline-md text-ink text-xl">
                        {poem.title}
                      </h3>
                    </div>
                    <span className="font-body text-body-main text-sm">
                      {poem.author}
                    </span>
                  </div>
                </article>
              );
            }

            const inverted = poem.variant === "inverted";
            return (
              <article
                key={poem.title}
                className={`group relative p-8 flex flex-col justify-between h-[400px] border transition-shadow duration-300 hover:shadow-[4px_4px_0px_#1a1a1a] ${
                  inverted ? "bg-ink text-cream border-ink" : "bg-cream border-ink"
                } ${poem.offsetClass}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span
                      className={`px-3 py-1 rounded-full font-display text-ui-label uppercase border ${
                        inverted ? "border-cream" : "border-ink"
                      }`}
                    >
                      {poem.tag}
                    </span>
                    <button className="text-terracotta-dust hover:scale-110 transition-transform">
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        favorite
                      </span>
                    </button>
                  </div>
                  <h3
                    className={`font-display text-headline-md mb-4 ${
                      inverted ? "text-cream" : "text-ink"
                    }`}
                  >
                    {poem.title}
                  </h3>
                  <p
                    className={`font-body text-poetry-excerpt italic line-clamp-3 ${
                      inverted ? "text-surface-variant" : "text-on-surface-variant"
                    }`}
                  >
                    {poem.excerpt}
                  </p>
                </div>
                <div
                  className={`mt-auto pt-6 border-t h-px ${
                    inverted ? "border-cream opacity-50 border-dashed" : "border-ink border-dotted"
                  }`}
                />
                <div className="mt-4 flex justify-between items-end">
                  <span className="font-body text-body-main">{poem.author}</span>
                  <span
                    className={`font-body text-caption-plate ${
                      inverted ? "text-surface-variant" : "text-on-surface-variant"
                    }`}
                  >
                    {poem.era}
                  </span>
                </div>
              </article>
            );
          })}
        </section>

        {/* Bottom action */}
        <div className="flex justify-center mt-8 md:mt-16 border-t border-ink pt-12 md:pt-16">
          <button className="px-8 py-4 rounded-full border-2 border-ink text-ink font-display text-ui-label uppercase tracking-widest hover:bg-ink hover:text-cream transition-colors duration-300 flex items-center gap-2 group">
            Yangi to&apos;plam yaratish
            <span className="material-symbols-outlined group-hover:rotate-90 transition-transform duration-300">
              add
            </span>
          </button>
        </div>
      </div>
    </PageShell>
  );
}

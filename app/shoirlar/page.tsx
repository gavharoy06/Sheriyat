import PageShell from "@/app/components/PageShell";

const poets = [
  {
    slug: "navoiy",
    name: "Alisher Navoiy",
    years: "1441—1501",
    bio: "G'azal mulkining sultoni, turkiy adabiyotning eng yorqin yulduzi.",
    poemCount: "120+",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
    featured: true,
  },
  {
    slug: "zulfiya",
    name: "Zulfiya",
    years: "1915—1996",
    bio: "XX asr o'zbek adabiyotining yorqin vakili, nozik lirika ustasi.",
    poemCount: "80+",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80",
  },
  {
    slug: "vohidov",
    name: "Erkin Vohidov",
    years: "1936—2016",
    bio: "O'zbekiston xalq shoiri, vatanparvarlik mavzusidagi asarlari bilan mashhur.",
    poemCount: "95+",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    slug: "oripov",
    name: "Abdulla Oripov",
    years: "1941—2016",
    bio: "O'zbekiston Qahramoni, xalq shoiri, chuqur falsafiy lirika muallifi.",
    poemCount: "110+",
    image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=600&q=80",
  },
  {
    slug: "mashrab",
    name: "Mashrab",
    years: "1657—1711",
    bio: "Mumtoz o'zbek adabiyotining betakror qalandar shoiri.",
    poemCount: "60+",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80",
  },
  {
    slug: "bobur",
    name: "Zahiriddin Bobur",
    years: "1483—1530",
    bio: "Shoir, davlat arbobi va Boburnoma muallifi.",
    poemCount: "70+",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80",
  },
];

export default function ShoirlarPage() {
  const [featured, ...rest] = poets;

  return (
    <PageShell>
      <div className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-8 md:pt-16 pb-16 md:pb-section-gap">
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase mb-4">
          SHOIRLAR
        </h1>
        <p className="font-body text-body-main italic text-on-surface-variant mb-12 md:mb-16 max-w-md">
          o&apos;zbek she&apos;riyatining buyuk vakillari
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Featured poet - large inverted card */}
          <a
            href={`/shoirlar/${featured.slug}`}
            className="md:col-span-12 group relative bg-ink text-cream border border-ink flex flex-col md:flex-row overflow-hidden min-h-[320px] md:h-[420px] mb-2"
          >
            <div className="md:w-2/5 h-56 md:h-full relative overflow-hidden border-b md:border-b-0 md:border-r border-cream/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={featured.name}
                className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 transition-transform duration-700"
                src={featured.image}
              />
            </div>
            <div className="flex-1 p-8 md:p-12 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="px-4 py-1 rounded-full border border-cream/40 font-display text-[10px] uppercase tracking-widest text-cream/80">
                  {featured.years}
                </span>
                <span className="material-symbols-outlined text-cream/60 group-hover:text-terracotta-dust group-hover:translate-x-1 transition-all">
                  arrow_forward
                </span>
              </div>
              <div>
                <h2 className="font-display text-display-lg-mobile text-cream uppercase mb-4 group-hover:text-terracotta-dust transition-colors">
                  {featured.name}
                </h2>
                <p className="font-body text-body-main text-surface-variant max-w-md mb-4">
                  {featured.bio}
                </p>
                <span className="font-display text-ui-label text-terracotta-dust uppercase tracking-widest">
                  {featured.poemCount} she&apos;r va g&apos;azal
                </span>
              </div>
            </div>
          </a>

          {/* Rest of poets - grid of standard cards */}
          {rest.map((poet, i) => (
            <a
              key={poet.slug}
              href={`/shoirlar/${poet.slug}`}
              className={`md:col-span-4 group relative bg-cream border border-ink p-6 flex flex-col justify-between min-h-[320px] hover:border-terracotta-dust hover:-translate-y-1 transition-all duration-300 ${
                i % 2 === 1 ? "md:mt-8" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-ink shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={poet.name}
                    className="w-full h-full object-cover grayscale"
                    src={poet.image}
                  />
                </div>
                <span className="font-display text-[10px] uppercase tracking-widest text-on-surface-variant pt-2">
                  {poet.years}
                </span>
              </div>

              <div>
                <h3 className="font-display text-headline-md text-ink uppercase mb-3 group-hover:text-terracotta-dust transition-colors">
                  {poet.name}
                </h3>
                <p className="font-body text-caption-plate text-on-surface-variant leading-relaxed line-clamp-2 mb-4">
                  {poet.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-dotted border-ink flex justify-between items-center">
                <span className="font-display text-ui-label text-terracotta-dust uppercase tracking-widest">
                  {poet.poemCount}
                </span>
                <span className="material-symbols-outlined text-ink group-hover:text-terracotta-dust group-hover:translate-x-1 transition-all text-sm">
                  east
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

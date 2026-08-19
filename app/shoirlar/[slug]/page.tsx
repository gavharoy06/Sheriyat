import { notFound } from "next/navigation";
import PageShell from "@/app/components/PageShell";
import { poets, getPoetBySlug } from "@/lib/poets";

export function generateStaticParams() {
  return poets.map((p) => ({ slug: p.slug }));
}

export default async function ShoirPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const poet = getPoetBySlug(slug);

  if (!poet) {
    notFound();
  }

  const [featured, ...rest] = poet.poems;

  return (
    <PageShell>
      <div className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-8 md:pt-16 pb-16 md:pb-section-gap">
        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center relative mb-16 md:mb-section-gap">
          {/* Left: typography + bio */}
          <div className="md:col-span-6 z-10 flex flex-col items-start">
            <div className="flex items-center gap-4 mb-6">
              <span className="inline-flex items-center justify-center w-24 h-24 rounded-full border-2 border-ink text-ink font-display text-ui-label bg-cream shadow-[4px_4px_0px_#000] text-center leading-tight">
                {poet.years}
              </span>
              <div className="hidden md:block h-px bg-ink w-16 opacity-50" />
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-xl text-ink leading-none mb-8 uppercase">
              {poet.name}
            </h1>

            <p className="font-body text-body-main text-on-surface-variant max-w-md mb-8 border-l border-dotted border-ink pl-6">
              {poet.bio}
            </p>

            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="font-display text-headline-md text-ink">
                  {poet.poems.length}
                </span>
                <span className="font-display text-ui-label text-terracotta-dust uppercase tracking-widest">
                  she&apos;r to&apos;plamda
                </span>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a
                href="#asarlar"
                className="bg-ink text-cream font-display text-ui-label uppercase tracking-widest px-8 py-3 rounded-full hover:bg-terracotta-dust transition-colors"
              >
                O&apos;qishni boshlash
              </a>
              <a
                href="/shoirlar"
                className="bg-cream text-ink border border-ink font-display text-ui-label uppercase tracking-widest px-8 py-3 rounded-full hover:text-terracotta-dust hover:border-terracotta-dust transition-colors"
              >
                Barcha shoirlar
              </a>
            </div>
          </div>

          {/* Right: portrait */}
          <div className="md:col-span-6 relative mt-12 md:mt-0">
            <div className="relative w-full aspect-square md:aspect-[3/4] bg-surface-variant border-2 border-ink shadow-[4px_4px_0px_#1a1a1a] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={poet.name}
                className="w-full h-full object-cover grayscale mix-blend-multiply opacity-90"
                src={poet.image}
              />
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-ink" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-ink" />
            </div>
          </div>
        </section>

        <div className="w-full h-px border-b border-dotted border-ink mb-12 md:mb-16 opacity-50 mt-8 md:mt-0" />

        {/* Section title */}
        <div id="asarlar" className="flex items-center justify-between mb-8 md:mb-12 scroll-mt-24">
          <h2 className="font-display text-headline-md text-ink uppercase tracking-tight">
            She&apos;riy to&apos;plami
          </h2>
        </div>

        {/* Poems grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Featured inverted card */}
          {featured && (
            <div className="md:col-span-12 bg-ink text-cream p-8 md:p-12 border border-ink flex flex-col justify-between group cursor-pointer relative overflow-hidden min-h-[280px] md:h-[320px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-terracotta-dust rounded-full blur-3xl opacity-20 -mr-20 -mt-20 group-hover:opacity-40 transition-opacity duration-700" />
              <div className="flex flex-wrap gap-2 relative z-10">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1 rounded-full border border-surface-variant font-display text-[10px] uppercase tracking-widest text-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="relative z-10 mt-8">
                <h3 className="font-display text-headline-md md:text-display-lg-mobile text-cream mb-4 group-hover:text-terracotta-dust transition-colors">
                  {featured.title}
                </h3>
                <p className="font-body text-poetry-excerpt text-surface-variant leading-relaxed max-w-lg">
                  {featured.excerpt}
                </p>
              </div>
              <div className="flex items-center text-surface-variant font-display text-ui-label uppercase tracking-widest mt-8 group-hover:text-cream transition-colors relative z-10">
                O&apos;qish
                <span className="material-symbols-outlined ml-2 text-sm transform group-hover:translate-x-1 transition-transform">
                  east
                </span>
              </div>
            </div>
          )}

          {/* Standard cards for the rest */}
          {rest.map((poem) => (
            <div
              key={poem.title}
              className="md:col-span-6 bg-cream border-2 border-ink p-8 flex flex-col justify-between group cursor-pointer shadow-[4px_4px_0px_#1a1a1a] min-h-[240px] hover:-translate-y-1 transition-transform"
            >
              <div className="flex gap-2 flex-wrap">
                {poem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-ink font-display text-[10px] uppercase tracking-widest text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <h3 className="font-display text-headline-md text-ink mb-4 group-hover:text-terracotta-dust transition-colors">
                  {poem.title}
                </h3>
                <p className="font-body text-body-main text-on-surface-variant leading-relaxed">
                  {poem.excerpt}
                </p>
              </div>
              <div className="flex items-center text-ink font-display text-ui-label uppercase tracking-widest mt-8">
                O&apos;qish
                <span className="material-symbols-outlined ml-2 text-sm">
                  east
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

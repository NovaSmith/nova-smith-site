import Link from 'next/link';
import { client, urlFor } from '@/sanity/client';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';


async function getWorks() {
  return client.fetch(`
    *[_type == "artwork"] | order(order asc) {
      _id,
      title,
      "slug": slug.current,
      section,
      spreadLayout,
      mainImage,
      mainCaption,
      rightImage,
      rightCaption,
      year,
      vimeoUrl
    }
  `);
}

export default async function HomePage() {
  const works = await getWorks();
  const mainSpreads = works.filter((w: any) => w.section !== 'archive');
  const archiveWorks = works.filter((w: any) => w.section === 'archive');

  if (works.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-28 text-center">
        <p className="text-neutral-500 text-sm mb-4">Your portfolio spreads will appear here once added in Sanity Studio.</p>
        <Link href="/studio" className="inline-block border border-neutral-900 px-5 py-2.5 text-xs uppercase tracking-widest hover:bg-neutral-900 hover:text-white transition-colors">
          Open Sanity Studio
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-14 pb-32">
      {/* Part 1: Main Two-Page Spreads */}
      <div className="divide-y divide-neutral-100">
        {mainSpreads.map((work: any, index: number) => {
          const leftPageNum = index * 2 + 1;
          const rightPageNum = index * 2 + 2;
          const layout = work.spreadLayout || 'paired';
          const metaLine = [work.year, work.vimeoUrl ? 'with film' : null].filter(Boolean).join(', ');

          return (
            <section key={work._id} className="py-16 md:py-28">
              <Link href={`/work/${work.slug}`} className="group block">
                {layout === 'paired' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
                    {/* Left Page */}
                    <div>
                      <div className="hidden md:block text-[11px] text-neutral-400 mb-3">{leftPageNum}</div>
                      {work.mainImage && (
                        <img
                          src={urlFor(work.mainImage).width(1400).url()}
                          alt={work.title}
                          className="w-full h-auto object-contain group-hover:opacity-95 transition-opacity"
                        />
                      )}
                      <div className="mt-3 text-xs text-neutral-500">
                        {work.mainCaption || `${work.title}${metaLine ? ` — ${metaLine}` : ''}`}
                      </div>
                    </div>

                    {/* Right Page */}
                    <div>
                      <div className="hidden md:block text-[11px] text-neutral-400 text-right mb-3">{rightPageNum}</div>
                      {work.rightImage && (
                        <img
                          src={urlFor(work.rightImage).width(1400).url()}
                          alt={`${work.title} detail`}
                          className="w-full h-auto object-contain group-hover:opacity-95 transition-opacity"
                        />
                      )}
                      {work.rightCaption && (
                        <div className="mt-3 text-xs text-neutral-500">{work.rightCaption}</div>
                      )}
                    </div>
                  </div>
                )}

                {layout === 'solo-left' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
                    <div>
                      <div className="hidden md:block text-[11px] text-neutral-400 mb-3">{leftPageNum}</div>
                      {work.mainImage && (
                        <img
                          src={urlFor(work.mainImage).width(1400).url()}
                          alt={work.title}
                          className="w-full h-auto object-contain group-hover:opacity-95 transition-opacity"
                        />
                      )}
                      <div className="mt-4">
                        <h2 className="text-base font-normal text-neutral-900">{work.title}</h2>
                        {metaLine && <p className="text-xs text-neutral-500 mt-0.5">{metaLine}</p>}
                      </div>
                    </div>
                    <div className="hidden md:block text-[11px] text-neutral-400 text-right">{rightPageNum}</div>
                  </div>
                )}

                {layout === 'solo-right' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
                    <div className="hidden md:block text-[11px] text-neutral-400">{leftPageNum}</div>
                    <div>
                      <div className="hidden md:block text-[11px] text-neutral-400 text-right mb-3">{rightPageNum}</div>
                      {work.mainImage && (
                        <img
                          src={urlFor(work.mainImage).width(1400).url()}
                          alt={work.title}
                          className="w-full h-auto object-contain group-hover:opacity-95 transition-opacity"
                        />
                      )}
                      <div className="mt-4">
                        <h2 className="text-base font-normal text-neutral-900">{work.title}</h2>
                        {metaLine && <p className="text-xs text-neutral-500 mt-0.5">{metaLine}</p>}
                      </div>
                    </div>
                  </div>
                )}
              </Link>
            </section>
          );
        })}
      </div>

      {/* Part 2: Additional Works Index (Visual transition into smaller catalogue grid) */}
      {archiveWorks.length > 0 && (
        <section className="pt-20 md:pt-32 mt-8 border-t border-neutral-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-10 md:gap-y-16">
            {archiveWorks.map((work: any) => (
              <Link key={work._id} href={`/work/${work.slug}`} className="group block">
                {work.mainImage && (
                  <div className="aspect-[4/5] bg-neutral-50 overflow-hidden mb-3">
                    <img
                      src={urlFor(work.mainImage).width(800).url()}
                      alt={work.title}
                      className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                    />
                  </div>
                )}
                <h3 className="text-sm font-normal text-neutral-900">{work.title}</h3>
                {work.year && <p className="text-xs text-neutral-500 mt-0.5">{work.year}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

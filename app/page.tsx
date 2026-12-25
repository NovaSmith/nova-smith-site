export const runtime = 'edge';
export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { client, urlFor } from '@/sanity/client';

async function getWorks() {
  return client.fetch(`
    *[_type == "artwork"] | order(order asc) {
      _id,
      title,
      "slug": slug.current,
      section,
      mainImage,
      mainCaption,
      year,
      vimeoUrl
    }
  `);
}

export default async function HomePage() {
  const works = await getWorks();
  const mainWorks = works.filter((w: any) => w.section !== 'archive');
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
    <div className="max-w-[1440px] mx-auto px-6 md:px-14 pt-4 md:pt-8 pb-32">
      {/* Part 1: Main Two-Page Book Spreads (2 different projects side-by-side) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-20 md:gap-y-28 items-start">
        {mainWorks.map((work: any, index: number) => {
          const pageNum = index + 1;
          const isRightPage = index % 2 === 1;
          const metaLine = [work.year, work.vimeoUrl ? 'with film' : null].filter(Boolean).join(', ');

          return (
            <div
              key={work._id}
              className={`flex ${isRightPage ? 'md:justify-start' : 'md:justify-end'}`}
            >
              <div className="inline-block max-w-full">
                <div className={`hidden md:block text-[11px] text-neutral-400 mb-2 ${isRightPage ? 'text-right' : 'text-left'}`}>
                  {pageNum}
                </div>

                <Link href={`/work/${work.slug}`} className="group block">
                  {work.mainImage && (
                    <img
                      src={urlFor(work.mainImage).width(1400).url()}
                      alt={work.title}
                      className="max-h-[68vh] w-auto max-w-full object-contain group-hover:opacity-95 transition-opacity"
                    />
                  )}

                  <div className={`mt-3 ${isRightPage ? 'md:text-right' : 'md:text-left'}`}>
                    <h2 className="text-base font-normal text-neutral-900">{work.title}</h2>
                    {(work.mainCaption || metaLine) && (
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {work.mainCaption || metaLine}
                      </p>
                    )}
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      {/* Part 2: Additional Works Index (Visual transition into smaller catalogue grid) */}
      {archiveWorks.length > 0 && (
        <section className="pt-20 md:pt-32 mt-24 md:mt-36 border-t border-neutral-200">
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

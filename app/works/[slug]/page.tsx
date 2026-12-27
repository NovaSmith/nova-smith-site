export const runtime = 'edge';
export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { client, urlFor } from '@/sanity/client';

async function getCategoryData(slug: string) {
  const category = await client.fetch(
    `*[_type == "category" && slug.current == $slug][0] {
      _id,
      title,
      subtitle
    }`,
    { slug }
  );

  if (!category) return null;

  const works = await client.fetch(
    `*[_type == "artwork" && references($catId)] | order(order asc) {
      _id,
      title,
      "slug": slug.current,
      section,
      mainImage,
      mainCaption,
      year,
      vimeoUrl
    }`,
    { catId: category._id }
  );

  const allCategories = await client.fetch(
    `*[_type == "category"] | order(order asc) {
      _id,
      title,
      "slug": slug.current
    }`
  );

  return { category, works, allCategories };
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const data = await getCategoryData(params.slug);
  if (!data) notFound();

  const { category, works, allCategories } = data;
  const mainWorks = works.filter((w: any) => w.section !== 'archive');
  const archiveWorks = works.filter((w: any) => w.section === 'archive');

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-14 pt-4 md:pt-8 pb-32">
      {/* Wayfinding Breadcrumb & Series Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-10 border-b border-neutral-100">
        <div>
          <div className="text-xs text-neutral-400 mb-1">
            <Link href="/" className="hover:text-neutral-900 transition-colors">
              Works
            </Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-900">{category.title}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-light tracking-tight text-neutral-900">
            {category.title}
          </h1>
          {category.subtitle && (
            <p className="text-xs text-neutral-500 mt-1">{category.subtitle}</p>
          )}
        </div>

        {/* Quick Category Switcher */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          {allCategories.map((c: any) => {
            const isActive = c.slug === params.slug;
            return (
              <Link
                key={c._id}
                href={`/works/${c.slug}`}
                className={
                  isActive
                    ? 'text-neutral-900 underline underline-offset-4'
                    : 'text-neutral-400 hover:text-neutral-900 transition-colors'
                }
              >
                {c.title}
              </Link>
            );
          })}
        </div>
      </div>

      {works.length === 0 ? (
        <p className="text-sm text-neutral-500 py-16 text-center">
          No artworks assigned to {category.title} yet. Open Sanity Studio to tag pieces into this category.
        </p>
      ) : (
        <>
          {/* Part 1: Main Two-Page Book Spreads */}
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

                    <Link href={`/work/${work.slug}?from=${params.slug}`} className="group block">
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

          {/* Part 2: Additional Works Index */}
          {archiveWorks.length > 0 && (
            <section className="pt-20 md:pt-32 mt-24 md:mt-36 border-t border-neutral-200">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-10 md:gap-y-16">
                {archiveWorks.map((work: any) => (
                  <Link key={work._id} href={`/work/${work.slug}?from=${params.slug}`} className="group block">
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
        </>
      )}
    </div>
  );
}

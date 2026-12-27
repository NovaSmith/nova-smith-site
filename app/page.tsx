export const runtime = 'edge';
export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { client, urlFor } from '@/sanity/client';

async function getCategories() {
  return client.fetch(`
    *[_type == "category"] | order(order asc) {
      _id,
      title,
      "slug": slug.current,
      subtitle,
      "leftVideo": coalesce(leftVideoFile.asset->url, leftVideoUrl),
      leftImage,
      leftCaption,
      "rightVideo": coalesce(rightVideoFile.asset->url, rightVideoUrl),
      rightImage,
      rightCaption
    }
  `);
}

export default async function HomePage() {
  const categories = await getCategories();

  if (categories.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-28 text-center">
        <p className="text-neutral-500 text-sm mb-4">
          Create your categories (Candelabras, Candleholders, Selected Works) in Sanity Studio to display them here.
        </p>
        <Link
          href="/studio"
          className="inline-block border border-neutral-900 px-5 py-2.5 text-xs uppercase tracking-widest hover:bg-neutral-900 hover:text-white transition-colors"
        >
          Open Sanity Studio
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-14 pt-4 md:pt-8 pb-32 space-y-24 md:space-y-32">
      {categories.map((cat: any, catIndex: number) => {
        const leftPageNum = catIndex * 2 + 1;
        const rightPageNum = catIndex * 2 + 2;

        return (
          <section key={cat._id}>
            {/* Category Header */}
            <div className="mb-6 md:mb-8 flex items-baseline justify-between border-b border-neutral-100 pb-3">
              <div>
                <Link href={`/works/${cat.slug}`} className="group inline-flex items-baseline gap-3">
                  <h2 className="text-lg md:text-xl font-normal text-neutral-900 group-hover:opacity-60 transition-opacity">
                    {cat.title}
                  </h2>
                  {cat.subtitle && (
                    <span className="text-xs text-neutral-500">{cat.subtitle}</span>
                  )}
                </Link>
              </div>
              <Link
                href={`/works/${cat.slug}`}
                className="text-xs text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                View series →
              </Link>
            </div>

            {/* Paired Two-Page Spread (Video or Image) */}
            <Link href={`/works/${cat.slug}`} className="group block">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-12 items-start">
                {/* Left Page */}
                <div className="flex md:justify-end">
                  <div className="inline-block max-w-full">
                    <div className="hidden md:block text-[11px] text-neutral-400 mb-2 text-left">
                      {leftPageNum}
                    </div>
                    {cat.leftVideo ? (
                      <video
                        src={cat.leftVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="max-h-[68vh] w-auto max-w-full object-contain group-hover:opacity-95 transition-opacity"
                      />
                    ) : cat.leftImage ? (
                      <img
                        src={urlFor(cat.leftImage).width(1400).url()}
                        alt={cat.leftCaption || cat.title}
                        className="max-h-[68vh] w-auto max-w-full object-contain group-hover:opacity-95 transition-opacity"
                      />
                    ) : (
                      <div className="w-72 h-96 bg-neutral-100 flex items-center justify-center text-xs text-neutral-400">
                        Add left video or image in Studio
                      </div>
                    )}
                    {cat.leftCaption && (
                      <p className="text-xs text-neutral-500 mt-3 text-left">
                        {cat.leftCaption}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Page */}
                <div className="flex md:justify-start">
                  <div className="inline-block max-w-full">
                    <div className="hidden md:block text-[11px] text-neutral-400 mb-2 text-right">
                      {rightPageNum}
                    </div>
                    {cat.rightVideo ? (
                      <video
                        src={cat.rightVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="max-h-[68vh] w-auto max-w-full object-contain group-hover:opacity-95 transition-opacity"
                      />
                    ) : cat.rightImage ? (
                      <img
                        src={urlFor(cat.rightImage).width(1400).url()}
                        alt={cat.rightCaption || cat.title}
                        className="max-h-[68vh] w-auto max-w-full object-contain group-hover:opacity-95 transition-opacity"
                      />
                    ) : (
                      <div className="w-72 h-96 bg-neutral-100 flex items-center justify-center text-xs text-neutral-400">
                        Add right video or image in Studio
                      </div>
                    )}
                    {cat.rightCaption && (
                      <p className="text-xs text-neutral-500 mt-3 md:text-right">
                        {cat.rightCaption}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </section>
        );
      })}
    </div>
  );
}

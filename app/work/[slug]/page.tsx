export const runtime = 'edge';
export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import { client, urlFor } from '@/sanity/client';
import EnquireBox from '@/components/EnquireBox';

function getVimeoEmbedUrl(url?: string) {
  if (!url) return null;
  const numbers = url.replace(/\D+/g, ' ').trim().split(' ');
  const id = numbers.at(0);
  if (!id) return null;
  const hashMatch = url.match(/vimeo\.com\/\d+\/([a-zA-Z0-9]+)/);
  const params = new URLSearchParams({
    background: '1',
    autoplay: '1',
    loop: '1',
    muted: '1',
  });
  if (hashMatch?.at(1)) params.set('h', hashMatch.at(1)!);
  return `https://player.vimeo.com/video/${id}?${params.toString()}`;
}

export default async function ProjectPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { from?: string };
}) {
  const [work, about] = await Promise.all([
    client.fetch(
      `*[_type == "artwork" && slug.current == $slug][0] {
        ...,
        categories[]-> {
          title,
          "slug": slug.current
        }
      }`,
      { slug: params.slug }
    ),
    client.fetch(`*[_type == "about"][0]{ email }`),
  ]);

  if (!work) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-24">
        <p className="text-sm text-neutral-500">Project not found.</p>
        <Link href="/" className="text-sm underline mt-4 inline-block">
          Return to Works
        </Link>
      </div>
    );
  }

  const activeCategory =
    work.categories?.find((c: any) => c.slug === searchParams?.from) ||
    work.categories?.[0];

  const vimeoEmbed = getVimeoEmbedUrl(work.vimeoUrl);
  const contactEmail = about?.email || 'studio@novasmith.co.uk';
  const hasSecondaryMedia = Boolean(vimeoEmbed) || (work.gallery && work.gallery.length > 0);

  return (
    <article className="max-w-[1440px] mx-auto px-6 md:px-14 pt-2 md:pt-4 pb-32">
      {/* Wayfinding Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-xs text-neutral-400 mb-8 pb-4 border-b border-neutral-100"
      >
        <Link href="/" className="hover:text-neutral-900 transition-colors">
          Works
        </Link>
        {activeCategory && (
          <>
            <span className="mx-2">/</span>
            <Link
              href={`/works/${activeCategory.slug}`}
              className="hover:text-neutral-900 transition-colors"
            >
              {activeCategory.title}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="text-neutral-900">{work.title}</span>
      </nav>

      {/* Main Two-Page Project Spread */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        {/* Left Page: Primary Artwork */}
        <div>
          {work.mainImage && (
            <img
              src={urlFor(work.mainImage).width(1600).url()}
              alt={work.title}
              className="w-full h-auto object-contain"
            />
          )}
        </div>

        {/* Right Page: Title, Specifications, Price, Statement & Film Link */}
        <div className="md:pt-12 max-w-lg">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-900 leading-tight mb-8">
            {work.title.includes(': ') ? (
              <>
                <span className="block">{work.title.split(': ').at(0)}:</span>
                <span className="block">{work.title.split(': ').slice(1).join(': ')}</span>
              </>
            ) : (
              work.title
            )}
          </h1>

          {/* Specifications Table */}
          {(work.specs?.length > 0 || work.year) && (
            <dl className="grid grid-cols-[140px_1fr] gap-y-2.5 text-sm mb-10">
              {work.specs?.map((row: any, idx: number) => (
                <div key={idx} className="contents">
                  <dt className="text-neutral-500">{row.label}</dt>
                  <dd className="text-neutral-900">
                    {row.value}
                    {work.availableToEnquire && row.label?.toLowerCase() === 'status' && (
                      <EnquireBox title={work.title} />
                    )}
                  </dd>
                </div>
              ))}
              {work.year && !work.specs?.some((s: any) => s.label?.toLowerCase() === 'year') && (
                <>
                  <dt className="text-neutral-500">Year</dt>
                  <dd className="text-neutral-900">{work.year}</dd>
                </>
              )}
            </dl>
          )}

          {/* Prominent Price & Buy Link */}
{work.price && (
  <div className="pt-6 mt-6 mb-10 border-t border-neutral-200">
    <div className="flex items-center gap-6">
      <span className="text-2xl font-light tracking-tight text-neutral-900">
        £{work.price}
      </span>
      {work.sumupUrl && (
        <a
          href={work.sumupUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5 bg-neutral-900 text-white text-xs uppercase tracking-widest hover:bg-neutral-700 transition-colors"
        >
          Buy
        </a>
      )}
    </div>
    {work.sumupUrl && (
  <p className="text-xs text-neutral-500 mt-3">
    Please add your postal address and phone number in the customer note box at checkout.
  </p>
    )}
  </div>
)}

          {/* Editorial Description / Statement */}
          {work.description && (
            <div className="space-y-4 text-sm md:text-[15px] leading-relaxed text-neutral-800">
              <PortableText value={work.description} />
            </div>
          )}
        </div>
      </div>

      {/* Film & Additional Detail Images (Full-scale two-page spread grid) */}
      {hasSecondaryMedia && (
        <div className="mt-24 pt-16 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {vimeoEmbed && (
            <div className="md:col-span-2 h-screen md:h-auto md:aspect-video bg-white overflow-hidden pointer-events-none">
              <iframe
                src={vimeoEmbed}
                className="w-full h-full border-0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={`${work.title} film`}
              />
            </div>
          )}

          {work.gallery?.map((img: any, idx: number) => (
            <img
              key={idx}
              src={urlFor(img).width(1600).url()}
              alt={`${work.title} view ${idx + 2}`}
              className="w-full h-auto object-contain"
            />
          ))}
        </div>
      )}

      <div className="mt-24 pt-8 border-t border-neutral-100">
        <Link
          href={activeCategory ? `/works/${activeCategory.slug}` : '/'}
          className="text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          ← Back to {activeCategory ? activeCategory.title : 'Works'}
        </Link>
      </div>
    </article>
  );
}

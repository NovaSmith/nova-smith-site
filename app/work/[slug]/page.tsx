export const runtime = 'edge';
export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import { client, urlFor } from '@/sanity/client';

function getVimeoEmbedUrl(url?: string) {
  if (!url) return null;
  const numbers = url.replace(/\D+/g, ' ').trim().split(' ');
  const id = numbers.at(0);
  if (!id) return null;
  const hashMatch = url.match(/vimeo\.com\/\d+\/([a-zA-Z0-9]+)/);
  const hash = hashMatch?.at(1) ? `?h=${hashMatch.at(1)}` : '';
  return `https://vimeo.com{id}${hash}`;
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const [workList, aboutList] = await Promise.all([
    client.fetch(
      `*[_type == "artwork" && slug.current == $slug]`,
      { slug: params.slug },
      { cache: 'no-store' }
    ),
    client.fetch(
      `*[_type == "about"]{ email }`,
      {},
      { cache: 'no-store' }
    ),
  ]);

  const work = Array.isArray(workList) ? workList.at(0) : workList;
  const about = Array.isArray(aboutList) ? aboutList.at(0) : aboutList;

  if (!work) {
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-14 py-24">
        <p className="text-sm text-neutral-500">Project not found.</p>
        <Link href="/" className="text-sm underline mt-4 inline-block">Return to Works</Link>
      </div>
    );
  }

  const vimeoEmbed = getVimeoEmbedUrl(work.vimeoUrl);
  const contactEmail = about?.email || 'studio@novasmith.co.uk';
  const hasSecondaryMedia = Boolean(vimeoEmbed) || Boolean(work.gallery?.length);

  return (
    <article className="max-w-7xl mx-auto px-6 md:px-14 pt-8 md:pt-14 pb-32">
      {/* Main Two-Page Project Spread */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        <div>
          {work.mainImage && (
            <img
              src={urlFor(work.mainImage).width(1600).url()}
              alt={work.title}
              className="w-full h-auto object-contain"
            />
          )}
        </div>

        <div className="md:pt-2 max-w-lg">
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-neutral-900 mb-8">
            {work.title}
          </h1>

          {(work.specs?.length > 0 || work.year) && (
            <dl className="grid grid-cols-3 gap-y-2.5 text-sm mb-10">
              {work.specs?.map((row: any, idx: number) => (
                <div key={idx} className="contents">
                  <dt className="text-neutral-500 col-span-1">{row.label}</dt>
                  <dd className="text-neutral-900 col-span-2">
                    {row.value}
                    {work.availableToEnquire && row.label?.toLowerCase() === 'status' && (
                      <a
                        href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Enquiry: ${work.title}`)}`}
                        className="ml-3 underline underline-offset-4 text-neutral-600 hover:text-neutral-900"
                      >
                        Enquire
                      </a>
                    )}
                  </dd>
                </div>
              ))}
              {work.year && !work.specs?.some((s: any) => s.label?.toLowerCase() === 'year') && (
                <>
                  <dt className="text-neutral-500 col-span-1">Year</dt>
                  <dd className="text-neutral-900 col-span-2">{work.year}</dd>
                </>
              )}
            </dl>
          )}

          {work.description && (
            <div className="space-y-4 text-sm md:text-base leading-relaxed text-neutral-800">
              <PortableText value={work.description} />
            </div>
          )}

          {work.vimeoUrl && (
            <div className="mt-10">
              <a
                href={work.vimeoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline underline-offset-4 text-neutral-800 hover:text-neutral-500 transition-colors"
              >
                Film not playing? Open it on Vimeo
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Film & Additional Detail Images (Inline full-scale two-page grid) */}
      {hasSecondaryMedia && (
        <div className="mt-24 pt-16 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {vimeoEmbed && (
            <div className="w-full bg-neutral-100" style={{ aspectRatio: '16 / 9', minHeight: '360px' }}>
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
        <Link href="/" className="text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-900 transition-colors">
          ← Back to Works
        </Link>
      </div>
    </article>
  );
}

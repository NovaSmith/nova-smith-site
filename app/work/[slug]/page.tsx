export const runtime = 'edge';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import { client, urlFor } from '@/sanity/client';

export const revalidate = 60;

function getVimeoEmbedUrl(url?: string) {
  if (!url) return null;
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? `https://player.vimeo.com/video/${match[1]}` : null;
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const [work, about] = await Promise.all([
    client.fetch(`*[_type == "artwork" && slug.current == $slug][0]`, { slug: params.slug }),
    client.fetch(`*[_type == "about"][0]{ email }`),
  ]);

  if (!work) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-24">
        <p className="text-sm text-neutral-500">Project not found.</p>
        <Link href="/" className="text-sm underline mt-4 inline-block">Return to Works</Link>
      </div>
    );
  }

  const vimeoEmbed = getVimeoEmbedUrl(work.vimeoUrl);
  const contactEmail = about?.email || 'studio@novasmith.co.uk';

  return (
    <article className="max-w-[1440px] mx-auto px-6 md:px-14 pt-8 md:pt-14 pb-32">
      {/* Main Two-Page Project Spread */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        {/* Left Page: Primary Artwork & Integrated Vimeo Film */}
        <div className="space-y-12">
          {work.mainImage && (
            <img
              src={urlFor(work.mainImage).width(1600).url()}
              alt={work.title}
              className="w-full h-auto object-contain"
            />
          )}

          {vimeoEmbed && (
            <div className="aspect-video w-full bg-neutral-100">
              <iframe
                src={vimeoEmbed}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={`${work.title} film`}
              />
            </div>
          )}
        </div>

        {/* Right Page: Title, Specifications, Statement & Film Link */}
        <div className="md:pt-2 max-w-lg">
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-neutral-900 mb-8">
            {work.title}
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
                  <dt className="text-neutral-500">Year</dt>
                  <dd className="text-neutral-900">{work.year}</dd>
                </>
              )}
            </dl>
          )}

          {/* Editorial Description / Statement */}
          {work.description && (
            <div className="space-y-4 text-sm md:text-[15px] leading-relaxed text-neutral-800">
              <PortableText value={work.description} />
            </div>
          )}

          {/* Fallback Vimeo Link (matching prototype) */}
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

      {/* Additional Project Images (Paired two-page rhythm) */}
      {work.gallery?.length > 0 && (
        <div className="mt-24 pt-16 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {work.gallery.map((img: any, idx: number) => (
            <img
              key={idx}
              src={urlFor(img).width(1400).url()}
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

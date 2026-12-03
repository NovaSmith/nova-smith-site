export const runtime = 'edge';
export const dynamic = 'force-dynamic';

import { PortableText } from '@portabletext/react';
import { client, urlFor } from '@/sanity/client';

function formatInstagram(raw?: string) {
  if (!raw) return null;
  const cleaned = raw.trim().replace(/\/+$/, '');
  if (cleaned.startsWith('http')) {
    const handle = cleaned.split('/').pop() || cleaned;
    return { href: cleaned, label: handle.startsWith('@') ? handle : `@${handle}` };
  }
  const handle = cleaned.replace(/^@/, '').replace(/^instagram\.com\//i, '').replace(/^www\.instagram\.com\//i, '');
  return { href: `https://instagram.com{handle}`, label: `@${handle}` };
}

const portableComponents = {
  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 hover:opacity-60 transition-opacity"
      >
        {children}
      </a>
    ),
  },
};

export default async function AboutPage() {
  const aboutList = await client.fetch(`*[_type == "about"]`, {}, { cache: 'no-store' });
  const about = Array.isArray(aboutList) ? aboutList.at(0) : aboutList;
  const insta = formatInstagram(about?.instagram);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-14 pt-8 md:pt-14 pb-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        <div>
          {about?.portrait && (
            <img
              src={urlFor(about.portrait).width(1200).url()}
              alt="Nova Smith"
              className="w-full max-w-md h-auto object-contain mb-10"
            />
          )}

          <div className="space-y-2 text-sm">
            {about?.email && (
              <p>
                <span className="text-neutral-500 inline-block w-24">Email</span>
                <a href={`mailto:${about.email}`} className="underline underline-offset-4 hover:opacity-60">
                  {about.email}
                </a>
              </p>
            )}
            {insta && (
              <p>
                <span className="text-neutral-500 inline-block w-24">Instagram</span>
                <a
                  href={insta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:opacity-60"
                >
                  {insta.label}
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="max-w-lg space-y-10">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-900">
            {about?.heading || 'About'}
          </h1>

          {about?.biography ? (
            <div className="space-y-4 text-sm md:text-base leading-relaxed text-neutral-800">
              <PortableText value={about.biography} components={portableComponents} />
            </div>
          ) : (
            <p className="text-sm text-neutral-500">
              Add your biography, exhibitions, and contact details inside Sanity Studio (/studio).
            </p>
          )}

          {about?.exhibitions && (
            <div className="pt-6 border-t border-neutral-100 space-y-3 text-sm leading-relaxed text-neutral-800">
              <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
                Selected Exhibitions & Awards
              </h2>
              <PortableText value={about.exhibitions} components={portableComponents} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

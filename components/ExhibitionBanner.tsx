'use client';

import { useEffect, useState } from 'react';
import { client } from '@/sanity/client';

const OB = String.fromCharCode(91);
const CB = String.fromCharCode(93);
const BANNER_QUERY = '*' + OB + '_type == "about"' + CB + OB + '0' + CB + '{ showBanner, bannerText, bannerUrl }';

export default function ExhibitionBanner() {
  const pair = useState<any>(null);
  const about = pair.at(0);
  const setAbout = pair.at(1);

  useEffect(() => {
    client.fetch(BANNER_QUERY).then((data) => {
      if (setAbout) setAbout(data);
    });
  }, [setAbout]);

  if (!about?.showBanner || !about?.bannerText) return null;

  return (
    <div className="bg-neutral-900 text-white text-xs tracking-wide py-2.5 px-6 md:px-14 text-center">
      {about.bannerUrl ? (
        <a
          href={about.bannerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline underline-offset-4"
        >
          {about.bannerText}
        </a>
      ) : (
        <span>{about.bannerText}</span>
      )}
    </div>
  );
}

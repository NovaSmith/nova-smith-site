import { client } from '../../sanity/lib/client';
import Link from 'next/link';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

const OB = String.fromCharCode(91);
const CB = String.fromCharCode(93);

const SHOP_QUERY =
  '*' +
  OB +
  '_type == "artwork" && defined(sumupUrl) && price < 200' +
  CB +
  ' | order(order asc) {' +
  '_id,' +
  'title,' +
  '"slug": slug.current,' +
  'specs,' +
  'price,' +
  'sumupUrl,' +
  'dotColor,' +
  '"imageUrl": mainImage.asset->url' +
  '}';

export default async function ShopPage() {
  const items = await client.fetch(SHOP_QUERY);

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-light tracking-tight mb-4">Shop</h1>
      <p className="text-sm text-neutral-600 mb-14">
        Payment is taken securely through SumUp. Larger works are by invoice.
      </p>

      <h2 className="text-lg font-normal text-neutral-800 pb-4 border-b border-neutral-200">
        Material Studies
      </h2>

      <div className="divide-y divide-neutral-200">
        {items.map((item: any) => {
          const specs = Array.isArray(item.specs) ? item.specs : Array();
          const materials = specs.find((s: any) =>
            String(s.label || '').toLowerCase().includes('material')
          );
          const dimensions = specs.find((s: any) =>
            String(s.label || '').toLowerCase().includes('dimension')
          );

          return (
            <div
              key={item._id}
              className="py-8 flex flex-col sm:flex-row gap-6 sm:gap-10 items-start"
            >
              <Link
                href={'/work/' + item.slug}
                className="w-full sm:w-36 shrink-0 bg-neutral-100"
              >
                {item.imageUrl && (
                  <img
                    src={item.imageUrl + '?w=600&auto=format'}
                    alt={item.title}
                    className="w-full h-auto object-cover"
                  />
                )}
              </Link>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                    style={{ backgroundColor: item.dotColor || '#171717' }}
                  />
                  <Link
                    href={'/work/' + item.slug}
                    className="text-base font-medium hover:underline"
                  >
                    {item.title}
                  </Link>
                </div>

                {materials && (
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {materials.value}
                  </p>
                )}

                {dimensions && (
                  <p className="text-xs text-neutral-500">
                    {dimensions.value}
                  </p>
                )}
              </div>

              <div className="w-full sm:w-auto flex sm:flex-col justify-between sm:items-end gap-4 sm:min-h-32">
                <span className="text-base font-normal">£{item.price}</span>
                <div className="flex sm:flex-col items-end gap-3 text-sm">
                  <a
                    href={item.sumupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-neutral-500"
                  >
                    Buy
                  </a>
                  <Link
                    href={'/work/' + item.slug}
                    className="underline underline-offset-4 text-neutral-500 hover:text-neutral-900"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}


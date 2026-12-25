import { defineField, defineType, type SchemaTypeDefinition } from 'sanity';

const artwork = defineType({
  name: 'artwork',
  title: 'Artwork / Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Page URL Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'section',
      title: 'Homepage Placement',
      type: 'string',
      options: {
        list: [
          { title: 'Main Two-Page Spreads (Top Sequence)', value: 'main' },
          { title: 'Additional Works Grid (Lower Index)', value: 'archive' },
        ],
        layout: 'radio',
      },
      initialValue: 'main',
    }),
    defineField({
      name: 'price',
      title: 'Shop Price (GBP)',
      type: 'number',
    }),
    defineField({
      name: 'sumupUrl',
      title: 'SumUp Payment Link',
      type: 'url',
    }),
    defineField({
      name: 'dotColor',
      title: 'Shop Colour Dot (Hex, e.g. #ec4899)',
      type: 'string',
    }),
    defineField({
      name: 'order',
      title: 'Sequence Order (1, 2, 3...)',
      type: 'number',
      initialValue: 10,
    }),
    defineField({
      name: 'spreadLayout',
      title: 'Desktop Two-Page Spread Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Paired Spread (Two images side-by-side)', value: 'paired' },
          { title: 'Solo Left (Image left, white space right)', value: 'solo-left' },
          { title: 'Solo Right (White space left, image right)', value: 'solo-right' },
        ],
      },
      initialValue: 'paired',
    }),
    defineField({
      name: 'mainImage',
      title: 'Primary Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainCaption',
      title: 'Primary Caption (Optional, for Paired Spreads)',
      type: 'string',
      description: 'e.g. Slip-cast coloured Parian ceramic... | 265mm, 173g',
    }),
    defineField({
      name: 'rightImage',
      title: 'Right-Hand Detail Image (For Paired Spreads)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'rightCaption',
      title: 'Right-Hand Caption (Optional)',
      type: 'string',
      description: 'e.g. Detail',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
    }),
    defineField({
      name: 'specs',
      title: 'Project Specifications (Materials, Dimensions, Status, etc.)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label (e.g. Materials)', type: 'string' },
            { name: 'value', title: 'Value (e.g. Sterling silver, brass and bronze)', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'availableToEnquire',
      title: 'Show "Enquire" link on project page?',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'vimeoUrl',
      title: 'Vimeo Film Link (Optional)',
      type: 'url',
      description: 'Paste the Vimeo link here to embed the film and show ", with film" on the homepage.',
    }),
    defineField({
      name: 'description',
      title: 'Project Text, Statement & Awards',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'gallery',
      title: 'Additional Project Images (Shown below main spread on project page)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
  ],
  orderings: [
    {
      title: 'Sequence Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});

const about = defineType({
  name: 'about',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'About',
    }),
    defineField({
      name: 'portrait',
      title: 'Portrait or Studio Image (Optional)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'biography',
      title: 'Biography & Practice',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'exhibitionsHeading',
      title: 'Exhibitions Box Heading',
      type: 'string',
      initialValue: 'Exhibitions',
    }),
    defineField({
      name: 'exhibitionsList',
      title: 'Exhibitions (Editable Box on About Page)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Exhibition Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'venue',
              title: 'Gallery / Venue & Location',
              type: 'string',
              description: 'e.g. Goldsmiths’ Centre, London',
            }),
            defineField({
              name: 'startDate',
              title: 'Start Date',
              type: 'date',
              options: {
                dateFormat: 'DD MMM YYYY',
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'endDate',
              title: 'End Date (Optional)',
              type: 'date',
              options: {
                dateFormat: 'DD MMM YYYY',
              },
              description: 'Leave blank for a single-day event or ongoing show.',
            }),
            defineField({
              name: 'url',
              title: 'Exhibition Link (Optional)',
              type: 'url',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              venue: 'venue',
              start: 'startDate',
              end: 'endDate',
            },
            prepare({ title, venue, start, end }) {
              const dateRange = end ? `${start} – ${end}` : start;
              return {
                title: title || 'Untitled Exhibition',
                subtitle: [venue, dateRange].filter(Boolean).join(' | '),
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: 'email',
      title: 'Contact Email (Also used for artwork enquiries)',
      type: 'string',
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram Handle (e.g. @novasmith)',
      type: 'string',
    }),
  ],
});

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [artwork, about],
};

import { defineField, defineType, type SchemaTypeDefinition } from 'sanity';

const category = defineType({
  name: 'category',
  title: 'Work Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Category Name (e.g. Candelabras)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Homepage Sequence Order (1, 2, 3...)',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'subtitle',
      title: 'Short Category Header / Subtitle (Optional)',
      type: 'string',
      description: 'Shown at the top of the category portfolio page.',
    }),
    defineField({
      name: 'videoLeft',
      title: 'Left Portrait Video (Vimeo URL or Direct MP4)',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'videoRight',
      title: 'Right Portrait Video (Vimeo URL or Direct MP4)',
      type: 'url',
      validation: (Rule) => Rule.required(),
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
      name: 'categories',
      title: 'Categories (Select one or more)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'headerSubtitle',
      title: 'Short Header / Material Summary',
      type: 'string',
      description: 'Shown under the title on category portfolio cards (e.g. Slip-cast Parian ceramic, 2026).',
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
  title: 'About Page & Site Intro',
  type: 'document',
  fields: [
    defineField({
      name: 'studioNoteTitle',
      title: 'Homepage Intro Label (e.g. Studio Note, Practice, On Making)',
      type: 'string',
      initialValue: 'On Making',
    }),
    defineField({
      name: 'studioNote',
      title: 'Homepage Intro Statement',
      type: 'text',
      rows: 4,
      description: 'Short, direct statement explaining you and your work on the homepage.',
    }),
    defineField({
      name: 'heading',
      title: 'About Page Heading',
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
      name: 'exhibitions',
      title: 'Selected Exhibitions & Awards (Editable Box on About Page)',
      type: 'array',
      of: [{ type: 'block' }],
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
  types: [category, artwork, about],
};

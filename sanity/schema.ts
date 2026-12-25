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

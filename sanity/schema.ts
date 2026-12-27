const category = defineType({
  name: 'category',
  title: 'Work Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Category Title (e.g. Candelabras)',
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
      title: 'Category Header / Subtitle (Shown under category title)',
      type: 'string',
    }),
    // --- LEFT PAGE ---
    defineField({
      name: 'leftVideoFile',
      title: 'Left Page: Portrait Video (Upload MP4/MOV)',
      type: 'file',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'leftVideoUrl',
      title: 'Left Page: Or Video Direct URL (Optional)',
      type: 'url',
    }),
    defineField({
      name: 'leftImage',
      title: 'Left Page: Fallback Image (Used if no video is added)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'leftCaption',
      title: 'Left Page Caption (Optional)',
      type: 'string',
    }),
    // --- RIGHT PAGE ---
    defineField({
      name: 'rightVideoFile',
      title: 'Right Page: Portrait Video (Upload MP4/MOV)',
      type: 'file',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'rightVideoUrl',
      title: 'Right Page: Or Video Direct URL (Optional)',
      type: 'url',
    }),
    defineField({
      name: 'rightImage',
      title: 'Right Page: Fallback Image (Used if no video is added)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'rightCaption',
      title: 'Right Page Caption (Optional)',
      type: 'string',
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

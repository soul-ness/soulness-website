import { defineField, defineType } from 'sanity';

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({
      name: 'titleEn',
      title: 'Title (English)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'titleEs',
      title: 'Title (Spanish)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitleEn',
      title: 'Subtitle (English)',
      description: 'e.g. date, time, and price line',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitleEs',
      title: 'Subtitle (Spanish)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'link',
      title: 'Booking link',
      type: 'url',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      description: 'Lower numbers show first',
      type: 'number',
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: 'titleEn', subtitle: 'subtitleEn', media: 'image' },
  },
});

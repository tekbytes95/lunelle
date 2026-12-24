import { defineArrayMember, defineField, defineType } from 'sanity';

const MAX_PAST_PHOTOS = 12;

const localToday = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export default defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (r) => r.required().error('Give the event a title.'),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      description: 'After this date the event moves to “Already happened” on the website by itself.',
      options: { dateFormat: 'D MMMM YYYY' },
      validation: (r) => r.required().error('Pick the event date.'),
    }),
    defineField({
      name: 'time',
      title: 'Time',
      type: 'string',
      description: 'For example 7:00 PM',
    }),
    defineField({
      name: 'venue',
      title: 'Where',
      type: 'string',
      options: {
        list: ['The courtyard', 'Garden tables', 'Dining room', 'All of Cafe Lunelle'],
        layout: 'radio',
      },
      initialValue: 'The courtyard',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'A line or two about the event.',
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      description: `Upcoming events show one photo. Once the event has happened, add up to ${MAX_PAST_PHOTOS} and visitors can swipe through them. The first photo shows first.`,
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', title: 'What is in the photo (for screen readers)', type: 'string' })],
        }),
      ],
      validation: (r) =>
        r
          .required()
          .min(1)
          .error('Add a photo.')
          .custom((photos, context) => {
            const date = context.document?.date;
            const count = photos?.length || 0;
            if (date && date >= localToday() && count > 1) {
              return 'Upcoming events can have only one photo. Remove the extra ones — you can add more once the event has happened.';
            }
            if (count > MAX_PAST_PHOTOS) return `Up to ${MAX_PAST_PHOTOS} photos per event.`;
            return true;
          }),
    }),
  ],
  orderings: [
    { title: 'Date, newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
    { title: 'Date, soonest first', name: 'dateAsc', by: [{ field: 'date', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', date: 'date', venue: 'venue', media: 'photos.0', photos: 'photos' },
    prepare({ title, date, venue, media, photos }) {
      const n = photos?.length || 0;
      const when = date ? new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'No date';
      return { title: title || 'Untitled event', subtitle: [when, venue, n > 1 ? `${n} photos` : null].filter(Boolean).join(' · '), media };
    },
  },
});

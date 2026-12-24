import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { projectId, dataset } from './sanity.project.js';
import { schemaTypes } from './schemaTypes/index.js';

export default defineConfig({
  name: 'cafe-lunelle',
  title: 'Cafe Lunelle',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Cafe Lunelle')
          .items([
            S.listItem()
              .title('Upcoming events')
              .child(
                S.documentList()
                  .title('Upcoming events')
                  .schemaType('event')
                  .filter('_type == "event" && date >= $today')
                  .params({ today: localToday() })
                  .defaultOrdering([{ field: 'date', direction: 'asc' }])
              ),
            S.listItem()
              .title('Already happened')
              .child(
                S.documentList()
                  .title('Already happened')
                  .schemaType('event')
                  .filter('_type == "event" && date < $today')
                  .params({ today: localToday() })
                  .defaultOrdering([{ field: 'date', direction: 'desc' }])
              ),
            S.divider(),
            S.documentTypeListItem('event').title('All events'),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});

function localToday() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

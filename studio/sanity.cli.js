import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset, studioHost } from './sanity.project.js';

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost,
  deployment: { autoUpdates: true },
});

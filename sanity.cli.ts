import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './sanity/env';

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: {
    appId: 'ckyyd9z4u3fp05wk7yr1axql',
  },
});

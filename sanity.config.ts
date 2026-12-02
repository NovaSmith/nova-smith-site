import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schema } from './sanity/schema';

export default defineConfig({
  basePath: '/studio',
  projectId: 'ermxvbbf',
  dataset: 'production',
  title: 'Nova Smith Studio',
  schema,
  plugins: [structureTool()],
});

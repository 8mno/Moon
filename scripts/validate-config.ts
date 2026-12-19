import { findPlaceholders } from './placeholders.ts';
import { rawConfig } from '../src/config/moon.config.ts';
import { moonConfigSchema } from '../src/config/schema.ts';

const result = moonConfigSchema.safeParse(rawConfig);

if (!result.success) {
  console.error('moon.config.ts is invalid:\n');
  for (const issue of result.error.issues) {
    console.error(`  - ${issue.path.join('.') || '(root)'}: ${issue.message}`);
  }
  process.exit(1);
}

const placeholders = findPlaceholders(result.data);
if (placeholders.length > 0) {
  console.warn(`moon.config.ts is valid, with ${placeholders.length} placeholder(s) to fill in:`);
  for (const path of placeholders) console.warn(`  - ${path}`);
} else {
  console.log('moon.config.ts is valid.');
}

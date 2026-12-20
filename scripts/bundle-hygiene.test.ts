import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

describe('browser bundle hygiene', () => {
  it('keeps Zod out of runtime code (it is build-time validation only, see E10)', () => {
    const offenders = sourceFiles('src')
      .filter((file) => !file.endsWith(join('config', 'schema.ts')))
      .filter((file) => /from ['"]zod['"]/.test(readFileSync(file, 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('never imports the Zod schema module at runtime', () => {
    const offenders = sourceFiles('src').filter((file) =>
      /^import (?!type)[^;]*config\/schema|^import (?!type)[^;]*from '\.\/schema/m.test(
        readFileSync(file, 'utf8'),
      ),
    );
    expect(offenders).toEqual([]);
  });
});

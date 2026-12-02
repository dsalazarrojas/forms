#!/usr/bin/env node

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'));
const checksum = crypto.createHash('sha256').update(sitemap).digest('hex');
const locCount = (sitemap.toString('utf8').match(/<loc>/g) || []).length;
const expectedChecksum = '1b8c0bf1e7f1ae963e4c844ff973132bbef4b11ae83ad70664b02b0b174c206b';
const expectedLocCount = 470;

if (checksum !== expectedChecksum || locCount !== expectedLocCount) {
  console.error(`Sitemap freeze failed. Expected ${expectedLocCount} URLs and ${expectedChecksum}; found ${locCount} URLs and ${checksum}.`);
  console.error('Do not update the freeze values until the current Search Console measurement window is complete.');
  process.exit(1);
}

console.log(`Sitemap freeze intact: ${locCount} URLs, ${checksum}.`);

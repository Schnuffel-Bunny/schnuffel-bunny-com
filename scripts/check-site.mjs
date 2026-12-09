import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('public');
const maxFileBytes = 20 * 1024 * 1024; // 20 MiB (Cloudflare Workers Static Assets limit is 25 MiB)

const errors = [];
const htmlFiles = [];
const allFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else {
      allFiles.push(full);
      const stat = fs.statSync(full);
      if (stat.size > maxFileBytes) {
        errors.push(`File exceeds 20 MiB limit: ${path.relative(publicDir, full)} (${(stat.size / 1024 / 1024).toFixed(2)} MiB)`);
      }
      if (entry.name.toLowerCase().endsWith('.html')) {
        htmlFiles.push(full);
      }
    }
  }
}

walk(publicDir);

if (!fs.existsSync(path.join(publicDir, 'index.html'))) {
  errors.push('Missing public/index.html');
}

// Verify wrangler.jsonc is valid JSON
try {
  const cfg = JSON.parse(fs.readFileSync(path.resolve('wrangler.jsonc'), 'utf8'));
  if (!cfg.name || !cfg.assets?.directory) {
    errors.push('wrangler.jsonc is missing required "name" or "assets.directory"');
  }
} catch (err) {
  errors.push(`Invalid wrangler.jsonc: ${err.message}`);
}

// Verify local src/href targets in every HTML file exist inside public/
const refPattern = /\b(?:src|href)\s*=\s*"([^"]+)"/gi;
for (const file of htmlFiles) {
  const relFile = path.relative(publicDir, file);
  const content = fs.readFileSync(file, 'utf8');
  if (!/<!DOCTYPE html>/i.test(content)) {
    errors.push(`${relFile}: missing <!DOCTYPE html>`);
  }
  if (/file:\/\/\//i.test(content)) {
    errors.push(`${relFile}: contains local file:/// URL`);
  }
  let match;
  while ((match = refPattern.exec(content)) !== null) {
    const raw = match[1].trim();
    if (
      !raw ||
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('magnet:') ||
      raw.startsWith('#')
    ) {
      continue;
    }
    const clean = raw.split('?')[0].split('#')[0];
    const target = clean.startsWith('/')
      ? path.join(publicDir, clean.slice(1))
      : path.resolve(path.dirname(file), clean);
    if (!fs.existsSync(target)) {
      errors.push(`${relFile}: broken local reference "${raw}"`);
    }
  }
}

if (errors.length > 0) {
  console.error('Site check failed:');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log(`Site check passed: ${htmlFiles.length} HTML pages, ${allFiles.length} total files in public/.`);

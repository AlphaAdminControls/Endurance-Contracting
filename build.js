#!/usr/bin/env node
// build.js — Endurance Contracting section assembler
// Usage: node build.js
// Reads sections/*.html in order, assembles into public/index.html

const fs = require('fs');
const path = require('path');

const SECTIONS_DIR = path.join(__dirname, 'sections');
const OUTPUT = path.join(__dirname, 'public', 'index.html');

const files = fs.readdirSync(SECTIONS_DIR)
  .filter(f => f.endsWith('.html'))
  .sort();

let assembled = '';
for (const file of files) {
  const content = fs.readFileSync(path.join(SECTIONS_DIR, file), 'utf8');
  assembled += `\n<!-- SECTION: ${file} -->\n` + content;
  console.log(`  ✓ ${file}`);
}

fs.writeFileSync(OUTPUT, assembled, 'utf8');
console.log(`\nBuilt public/index.html (${(assembled.length/1024).toFixed(1)} KB)`);
console.log('Run: git add public/index.html && git commit -m "..." && git push origin main');

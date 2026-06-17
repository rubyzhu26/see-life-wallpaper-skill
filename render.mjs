import { chromium } from 'playwright';
import { resolve } from 'path';
import { readdir, readFile } from 'fs/promises';

const outputDir = resolve(import.meta.dirname, 'output');
const files = await readdir(outputDir);
const htmlFiles = files.filter(f => f.endsWith('.html'));

if (htmlFiles.length === 0) {
  console.log('No HTML files found in output/');
  process.exit(0);
}

const browser = await chromium.launch();

for (const file of htmlFiles) {
  // 读取 HTML 获取尺寸
  const html = await readFile(resolve(outputDir, file), 'utf-8');
  const widthMatch = html.match(/width:\s*(\d+)px/);
  const heightMatch = html.match(/height:\s*(\d+)px/);
  const width = widthMatch ? parseInt(widthMatch[1]) : 1290;
  const height = heightMatch ? parseInt(heightMatch[1]) : 2796;

  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();
  const filePath = resolve(outputDir, file);
  await page.goto(`file://${filePath}`);
  await page.waitForTimeout(800);
  
  const pngPath = filePath.replace('.html', '.png');
  await page.screenshot({ path: pngPath, fullPage: false });
  console.log(`✅ ${file} → ${file.replace('.html', '.png')} (${width}×${height})`);
  await page.close();
  await context.close();
}

await browser.close();
console.log('\n🎨 Done!');

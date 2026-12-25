import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright';

const PREVIEW_PORT = 4173;
const PREVIEW_URL = `http://127.0.0.1:${PREVIEW_PORT}`;
const OUTPUT_DIR = path.resolve(process.cwd(), 'docs/screenshots');

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still starting
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not respond within ${timeoutMs}ms at ${url}`);
}

async function main() {
  if (!fs.existsSync(path.resolve(process.cwd(), 'dist/index.html'))) {
    throw new Error('Missing dist/index.html. Run `npm run build` before capturing screenshots.');
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const viteBin = path.resolve(process.cwd(), 'node_modules/vite/bin/vite.js');
  const server = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT), '--strictPort', '--bypass-lock'],
    { stdio: 'ignore' },
  );

  let browser;
  try {
    await waitForServer(PREVIEW_URL);
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);

    // 1. Default Atelier Gold Hero & Gallery
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'gallery-atelier.png') });

    // 2. Gallery Daylight (Light Theme)
    await page.keyboard.press('t');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'gallery-daylight.png') });

    // Switch back to Atelier Gold before opening Studio Modal
    await page.click('button[title*="Change Exhibition Gallery Theme"]');
    await page.getByRole('button', { name: /Atelier Gold/i }).click();
    await page.waitForTimeout(400);

    // 3. Studio Inspector Modal with 3x Loupe
    await page.getByText('Radha: The Divine Grace').first().click();
    await page.waitForTimeout(500);
    await page.click('button[title*="Texture Magnifier Loupe"]');
    const imgBox = await page.locator('.artwork-image-el').last().boundingBox();
    if (imgBox) {
      await page.mouse.move(imgBox.x + imgBox.width * 0.5, imgBox.y + imgBox.height * 0.45);
      await page.waitForTimeout(250);
    }
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'studio-inspector.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);

    // 4. Commission Studio Section (aligned cleanly below fixed navbar)
    await page.evaluate(() => {
      const el = document.getElementById('commission-section');
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 20;
        window.scrollTo({ top: y, behavior: 'instant' });
      }
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'commission-studio.png') });

    console.log(`Captured 4 screenshots into ${OUTPUT_DIR}`);
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

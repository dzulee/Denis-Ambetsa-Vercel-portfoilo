import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { spawn, spawnSync } from 'node:child_process';
import net from 'node:net';
import serverlessChromium from '@sparticuz/chromium';
import { chromium as playwrightChromium } from 'playwright';

const projectRoot = path.resolve(process.cwd());
const distDir = path.join(projectRoot, 'dist');
const siteUrl = 'https://ambetsatech.vercel.app';
const routes = [
  '/',
  '/about',
  '/blog',
  '/projects',
  '/services',
  '/pricing',
  '/why-us',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
  '/learn-more/web-creation',
  '/learn-more/it-support',
  '/learn-more/data-analysis',
  '/learn-more/professional-consultancy',
  '/powerbi/sales-dashboard',
  '/powerbi/car-models-dashboard'
];
const indexableRoutes = new Set([
  '/services',
  '/why-us',
  '/learn-more/web-creation',
  '/powerbi/sales-dashboard',
  '/powerbi/car-models-dashboard'
]);

async function getAvailablePort() {
  const server = net.createServer();

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const { port } = server.address();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

  return port;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function waitForServer(url, serverProcess) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    serverProcess.once('error', reject);
    const tryOnce = () => {
      if (serverProcess.exitCode !== null) {
        reject(new Error(`Vite preview exited with code ${serverProcess.exitCode}`));
        return;
      }

      fetch(url)
        .then(() => resolve())
        .catch(() => {
          if (Date.now() - start > 30000) {
            reject(new Error('Timed out waiting for Vite preview server to start'));
            return;
          }
          setTimeout(tryOnce, 500);
        });
    };
    tryOnce();
  });
}

function installLocalBrowser() {
  const browserPath = playwrightChromium.executablePath();
  if (fs.existsSync(browserPath)) return;

  const install = spawnSync(process.execPath, [
    path.join(projectRoot, 'node_modules', 'playwright', 'cli.js'),
    'install',
    'chromium'
  ], { stdio: 'inherit' });

  if (install.error) throw install.error;
  if (install.status !== 0) {
    throw new Error(`Playwright Chromium installation failed with exit code ${install.status}`);
  }
}

async function main() {
  const port = await getAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const previewProcess = spawn(process.execPath, [
    path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js'),
    'preview',
    '--host',
    '127.0.0.1',
    '--port',
    String(port),
    '--strictPort'
  ], {
    cwd: projectRoot,
    stdio: 'ignore',
    windowsHide: true
  });
  const prerenderedTitles = new Set();
  const canonicalRootRoutes = new Set([
    '/projects',
    '/pricing',
    '/contact'
  ]);

  try {
    await waitForServer(baseUrl, previewProcess);

    const isLinux = process.platform === 'linux';
    if (!isLinux) installLocalBrowser();

    const browser = await playwrightChromium.launch(isLinux ? {
      args: serverlessChromium.args,
      executablePath: await serverlessChromium.executablePath(),
      headless: true
    } : {
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
      const page = await browser.newPage();

      for (const route of routes) {
        const canonicalUrl = canonicalRootRoutes.has(route) || route === '/'
          ? `${siteUrl}/`
          : `${siteUrl}${route}`;
        await page.goto(`${baseUrl}${route}`, {
          waitUntil: 'domcontentloaded',
          timeout: 60000
        });
        await page.waitForFunction(({ expectedCanonical, waitForBlog }) => {
          const root = document.querySelector('#root');
          const canonical = document.querySelector('link[rel="canonical"]');
          const blogReady = !waitForBlog || !document.querySelector('[aria-busy="true"]');

          return root?.innerText.trim().length >= 50
            && canonical?.href === expectedCanonical
            && blogReady;
        }, { expectedCanonical: canonicalUrl, waitForBlog: route === '/blog' }, { timeout: 30000 });

        const pageState = await page.evaluate(() => ({
          title: document.title.trim(),
          description: document.querySelector('meta[name="description"]')?.content.trim() || '',
          canonical: document.querySelector('link[rel="canonical"]')?.href || '',
          robots: document.querySelector('meta[name="robots"]')?.content.trim() || '',
          text: document.querySelector('#root')?.innerText.trim() || ''
        }));

        if (!pageState.title || !pageState.description || !pageState.canonical || !pageState.robots || !pageState.text) {
          throw new Error(`Prerendered route is missing page content or metadata: ${route}`);
        }

        if (indexableRoutes.has(route) && pageState.robots !== 'index, follow') {
          throw new Error(`Prerendered route must be indexable: ${route}`);
        }

        if (prerenderedTitles.has(pageState.title)) {
          throw new Error(`Prerendered route has a duplicate page title: ${route}`);
        }
        prerenderedTitles.add(pageState.title);

        const html = await page.content();
        if (route === '/') {
          const requiredLinks = [
            '/learn-more/web-creation',
            '/powerbi/sales-dashboard',
            '/powerbi/car-models-dashboard'
          ];
          const missingLink = requiredLinks.find((href) => !html.includes(`href="${href}"`));
          if (missingLink) {
            throw new Error(`Homepage is missing an internal crawl link to ${missingLink}`);
          }
        }
        const firstTextToken = pageState.text.match(/[A-Za-z0-9][A-Za-z0-9'-]{4,}/)?.[0];
        if (
          pageState.text.length < 50
          || !html.includes(escapeHtml(pageState.title))
          || !html.includes(escapeHtml(pageState.description))
          || !html.includes(escapeHtml(pageState.canonical))
          || !html.includes(escapeHtml(pageState.robots))
          || !firstTextToken
          || !html.toLowerCase().includes(escapeHtml(firstTextToken).toLowerCase())
        ) {
          throw new Error(`Prerendered HTML is missing rendered page text: ${route}`);
        }
        const outputPath = route === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, route.replace(/^\//, ''), 'index.html');

        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, html, 'utf8');
        console.log(`Prerendered ${route}`);
      }
      await page.close();
    } finally {
      await browser.close();
    }
  } finally {
    if (previewProcess.exitCode === null) {
      const processExit = new Promise((resolve) => previewProcess.once('exit', resolve));
      previewProcess.kill();
      await processExit;
    }
  }
}

main().catch((error) => {
  console.error('Prerender failed:', error);
  process.exit(1);
});

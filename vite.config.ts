import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { imageSize } from 'image-size';
import { defineConfig, Plugin } from 'vite';
import { kolPage, posts } from './src/components/kol/posts';

/**
 * Vite plugin to serve PDF files from a dedicated /api/asset/ endpoint.
 * 
 * IDM Prevention Strategy:
 * 1. POST-only — IDM only hooks GET requests, so POST completely bypasses it
 * 2. No 'pdf' in URL path — IDM pattern-matches URLs containing 'pdf'
 * 3. application/octet-stream — IDM sniffs Content-Type for application/pdf
 * 4. No Content-Length — IDM uses this to decide whether to grab the download
 * 5. Direct .pdf URL access is blocked with 403
 */
function servePdfs(): Plugin {
  let publicDir: string;
  return {
    name: 'serve-pdfs',
    enforce: 'pre',
    configResolved(config) {
      publicDir = config.publicDir;
    },
    configureServer(server) {
      // Serve PDFs via /api/asset/ — POST-only, streamed, disguised content type
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '';

        if (!rawUrl.startsWith('/api/asset/')) {
          return next();
        }

        // POST-only — IDM never intercepts POST requests
        if (req.method !== 'POST') {
          res.writeHead(405, { 'Content-Type': 'text/plain' });
          res.end('Method not allowed');
          return;
        }

        // Also validate XHR header as a secondary guard
        const xRequestedWith = req.headers['x-requested-with'];
        if (xRequestedWith !== 'XMLHttpRequest') {
          res.writeHead(403, { 'Content-Type': 'text/plain' });
          res.end('Direct access is not allowed. Use the in-app viewer.');
          return;
        }

        const pdfPath = decodeURIComponent(rawUrl.replace('/api/asset/', '').split('?')[0]);
        const filePath = path.join(publicDir, pdfPath);

        if (fs.existsSync(filePath) && (pdfPath.toLowerCase().endsWith('.bin') || pdfPath.toLowerCase().endsWith('.pdf'))) {
          res.writeHead(200, {
            // Disguise as generic binary — IDM won't recognize it as PDF
            'Content-Type': 'application/octet-stream',
            // Intentionally NO Content-Length — IDM uses this to decide to grab downloads
            'Content-Disposition': 'inline',
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'public, max-age=3600',
          });
          // Stream the file — does NOT block the event loop
          fs.createReadStream(filePath).pipe(res);
          return;
        }

        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Asset not found');
      });

      // Block direct PDF file access from the public directory
      server.middlewares.use((req, res, next) => {
        const rawUrl = (req.url || '').split('?')[0].toLowerCase();
        if ((rawUrl.endsWith('.pdf') || rawUrl.endsWith('.bin')) && !rawUrl.startsWith('/api/')) {
          res.writeHead(403, { 'Content-Type': 'text/plain' });
          res.end('Direct PDF access is blocked. Use the in-app viewer.');
          return;
        }
        next();
      });
    },
  };
}

/**
 * The width and height of every picture of the posts and the decoration, as `virtual:picture-sizes`. The pages use them
 * to keep a picture's space free while it loads. Restart the dev server after adding a picture.
 */
function pictureSizes(): Plugin {
  const name = 'virtual:picture-sizes';
  return {
    name: 'picture-sizes',
    resolveId: id => (id === name ? `\0${name}` : undefined),
    load(id) {
      if (id !== `\0${name}`) return;
      const sizes = ['art', 'series'].flatMap(folder => {
        const files = fs.readdirSync(path.join(__dirname, 'public/kol', folder), { recursive: true, encoding: 'utf8' });
        return files.filter(file => /\.(webp|jpg|png)$/.test(file)).map(file => {
          const { width, height } = imageSize(fs.readFileSync(path.join(__dirname, 'public/kol', folder, file)));
          return [`/kol/${folder}/${file.replaceAll(path.sep, '/')}`, { width, height }];
        });
      });
      return `export default ${JSON.stringify(Object.fromEntries(sizes))}`;
    },
  };
}

const SITE = 'https://annguyen.work';

/**
 * Every KOL page gets a real HTML file with its own title and preview picture. Without it GitHub Pages answers 404
 * first, and chat apps show no preview. `early` is what the first screen needs, so the browser fetches it right away.
 */
const kolPages = [
  { path: 'kol', type: 'website', title: kolPage.title, description: kolPage.description, image: kolPage.share, early: [kolPage.portrait] },
  ...posts.filter(post => post.text).map(post => ({
    path: `kol/series/${post.slug}`,
    type: 'article',
    title: `${post.title} | An À Ha`,
    description: post.description,
    image: post.share ?? post.cover,
    early: [post.text!, ...(post.early ?? (post.cover ? [post.cover] : []))],
  })),
];

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function writeKolPages(): Plugin {
  let outDir: string;
  return {
    name: 'write-kol-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = path.join(outDir, 'kol.html');
      const html = fs.readFileSync(template, 'utf8').replace(/<!--.*?-->\n/s, '');
      const fonts = fs.readdirSync(path.join(outDir, 'assets')).filter(name => /^archivo-(latin|vietnamese)-wdth-normal.*\.woff2$/.test(name));
      for (const page of kolPages) {
        if (!page.image || !fs.existsSync(path.join(outDir, page.image))) throw new Error(`No preview picture for ${page.path}: ${page.image}`);
        const title = escapeHtml(page.title);
        const description = escapeHtml(page.description);
        const tags = [
          `<meta name="description" content="${description}" />`,
          ...[
            ['og:type', page.type],
            ['og:url', `${SITE}/${page.path}/`],
            ['og:title', title],
            ['og:description', description],
            ['og:image', `${SITE}${page.image}`],
            ['og:image:width', '1200'],
            ['og:image:height', '630'],
          ].map(([property, content]) => `<meta property="${property}" content="${content}" />`),
          '<meta name="twitter:card" content="summary_large_image" />',
          ...fonts.map(name => `<link rel="preload" as="font" type="font/woff2" href="/assets/${name}" crossorigin />`),
          ...page.early.map(file => (file.endsWith('.md') ? `<link rel="preload" as="fetch" href="${file}" crossorigin />` : `<link rel="preload" as="image" type="image/${path.extname(file).slice(1).replace('jpg', 'jpeg')}" href="${file}" />`)),
        ];
        const pageHtml = html
          .replace(/<title>.*?<\/title>/s, () => `<title>${title}</title>`)
          .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`);
        fs.mkdirSync(path.join(outDir, page.path), { recursive: true });
        fs.writeFileSync(path.join(outDir, page.path, 'index.html'), pageHtml);
      }
      // Only a template: left in place, GitHub Pages could serve it for /kol.
      fs.rmSync(template);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [servePdfs(), pictureSizes(), react(), tailwindcss(), writeKolPages()],
  build: {
    rollupOptions: { input: ['index.html', 'kol.html'] },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});

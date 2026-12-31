import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig, Plugin } from 'vite';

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
 * Pages people share by link get a real HTML file with their own title and preview picture.
 * Without it GitHub Pages answers 404 first, and chat apps show no preview.
 */
const sharedPages = [
  {
    path: 'kol/series/nhu-that',
    lang: 'vi',
    title: 'Nhìn như thật: 100 prompt nâng hình game trong một file | An À Ha',
    description: 'Thả file vào Claude, gõ ba chữ, game của bạn tự nâng hình. Có hướng dẫn và game mẫu để thử.',
    image: 'https://annguyen.work/kol/series/nhu-that/cover.jpg',
  },
  {
    path: 'kol/series/saigon-race',
    lang: 'vi',
    title: '10 prompt làm game đua xe đêm Sài Gòn | An À Ha',
    description: 'Đua thử ngay trên trình duyệt và lấy đúng 10 prompt mình đã dùng.',
    image: 'https://annguyen.work/kol/series/saigon-race/cover.jpg',
  },
  {
    path: 'kol/series/saigon-drive',
    lang: 'vi',
    title: '12 prompt biến game đồ chơi thành Sài Gòn thật | An À Ha',
    description: 'Lái thử game taxi Sài Gòn ngay trên trình duyệt và lấy 12 prompt mình đã dùng.',
    image: 'https://annguyen.work/kol/series/saigon-drive/cover.jpg',
  },
];

function writeSharedPages(): Plugin {
  let outDir: string;
  return {
    name: 'write-shared-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const page of sharedPages) {
        const tags = [
          ['og:type', 'article'],
          ['og:url', `https://annguyen.work/${page.path}/`],
          ['og:title', page.title],
          ['og:description', page.description],
          ['og:image', page.image],
          ['og:image:width', '1200'],
          ['og:image:height', '630'],
        ].map(([property, content]) => `<meta property="${property}" content="${content}" />`);
        const pageHtml = html
          .replace('<html lang="en">', `<html lang="${page.lang}">`)
          .replace(/<title>.*?<\/title>/s, `<title>${page.title}</title>`)
          .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${page.description}" />`)
          .replace('</head>', `  ${[...tags, '<meta name="twitter:card" content="summary_large_image" />'].join('\n    ')}\n  </head>`);
        fs.mkdirSync(path.join(outDir, page.path), { recursive: true });
        fs.writeFileSync(path.join(outDir, page.path, 'index.html'), pageHtml);
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [servePdfs(), react(), tailwindcss(), writeSharedPages()],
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

/// <reference types="vitest/config" />
import { build, defineConfig, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';

const MIME_MAP: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

/**
 * 개발 서버(http://localhost:5173)에서 /docs/ 경로 요청 시
 * 빌드된 docs/.vitepress/dist 정적 문서를 서빙하는 플러그인
 */
function reddokiaDocsServePlugin() {
  const docsDistDir = path.resolve(import.meta.dirname, 'docs/.vitepress/dist');

  return {
    name: 'reddokia-docs-serve',
    configureServer(server: ViteDevServer) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        const [urlPath, rawQuery] = req.url.split('?');
        const cleanPath = urlPath.split('#')[0];

        if (cleanPath === '/examples' || cleanPath === '/docs') {
          const suffix = rawQuery ? `?${rawQuery}` : '';
          res.statusCode = 302;
          res.setHeader('Location', `${cleanPath}/${suffix}`);
          res.end();
          return;
        }

        if (!cleanPath.startsWith('/docs/')) {
          return next();
        }

        let relPath = cleanPath.replace(/^\/docs\/?/, '');
        if (!relPath || relPath.endsWith('/')) {
          relPath += 'index.html';
        }
        let targetFile = path.resolve(docsDistDir, relPath);
        if (!targetFile.startsWith(docsDistDir)) {
          return next();
        }
        if (!fs.existsSync(targetFile) && !path.extname(targetFile)) {
          if (fs.existsSync(`${targetFile}.html`)) {
            targetFile = `${targetFile}.html`;
          } else if (fs.existsSync(path.join(targetFile, 'index.html'))) {
            targetFile = path.join(targetFile, 'index.html');
          }
        }
        if (fs.existsSync(targetFile) && fs.statSync(targetFile).isFile()) {
          const ext = path.extname(targetFile).toLowerCase();
          res.setHeader(
            'Content-Type',
            MIME_MAP[ext] || 'application/octet-stream'
          );
          fs.createReadStream(targetFile).pipe(res);
          return;
        }
        next();
      });
    }
  };
}

/**
 * 개발 서버(npm run dev) 실행 중 src/ 폴더 내 라이브러리 파일 변경을 감지하여
 * dist/ 번들을 즉시 재빌드하고 브라우저에 자동 반영하는 Watch 플러그인
 */
function reddokiaLibWatchPlugin() {
  const srcDir = path.resolve(import.meta.dirname, 'src');
  const libConfigPath = path.resolve(import.meta.dirname, 'vite.lib.config.ts');
  let isBuilding = false;
  let pendingRebuild = false;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  async function runLibBuild(server: ViteDevServer, changedFile: string) {
    if (isBuilding) {
      pendingRebuild = true;
      return;
    }
    isBuilding = true;
    const rel = path.relative(import.meta.dirname, changedFile);
    server.config.logger.info(
      `[reddokia-watch] src 변경 감지 (${rel}) → dist/ 라이브러리 재빌드 중...`,
      { timestamp: true }
    );
    try {
      await build({
        configFile: libConfigPath,
        logLevel: 'warn'
      });
      server.moduleGraph.invalidateAll();
      server.ws.send({ type: 'full-reload', path: '*' });
      server.config.logger.info(
        `[reddokia-watch] dist/ 재빌드 완료 및 브라우저 리로드 전송됨`,
        { timestamp: true }
      );
    } catch (err: any) {
      server.config.logger.error(
        `[reddokia-watch] 빌드 오류: ${err?.message || err}`,
        { timestamp: true }
      );
    } finally {
      isBuilding = false;
      if (pendingRebuild) {
        pendingRebuild = false;
        void runLibBuild(server, changedFile);
      }
    }
  }

  return {
    name: 'reddokia-lib-watch',
    configureServer(server: ViteDevServer) {
      server.watcher.add(srcDir);
      const onFileChange = (filePath: string) => {
        const normalized = path.resolve(filePath);
        if (!normalized.startsWith(srcDir)) return;
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          void runLibBuild(server, normalized);
        }, 120);
      };
      server.watcher.on('change', onFileChange);
      server.watcher.on('add', onFileChange);
      server.watcher.on('unlink', onFileChange);
    }
  };
}

const resolvedBase = (process.env.REDDOKIA_BASE || '/').replace(/\/?$/, '/');

export default defineConfig({
  base: resolvedBase,
  plugins: [react(), reddokiaDocsServePlugin(), reddokiaLibWatchPlugin()],
  optimizeDeps: {
    exclude: ['reddokia']
  },
  resolve: {
    alias: [
      {
        find: 'reddokia',
        replacement: path.resolve(import.meta.dirname, 'dist/reddokia.js')
      }
    ]
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        examples: path.resolve(import.meta.dirname, 'examples/index.html')
      }
    }
  },
  server: { port: 5173, open: true },
  test: {
    css: true
  }
});

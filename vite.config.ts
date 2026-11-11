/// <reference types="vitest/config" />
import { defineConfig, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';
import { execFile } from 'node:child_process';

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

/** Serves static VitePress docs under `/docs/` during local Vite development. */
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

/** Watches `src/` changes during dev, rebuilds `dist/`, and triggers a full browser reload. */
function reddokiaLibWatchPlugin() {
  const srcDir = path.resolve(import.meta.dirname, 'src');
  const buildScriptPath = path.resolve(
    import.meta.dirname,
    'scripts/build-lib.mjs'
  );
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
      await new Promise<void>((resolve, reject) => {
        execFile(
          process.execPath,
          [buildScriptPath],
          { cwd: import.meta.dirname },
          (err) => {
            if (err) reject(err);
            else resolve();
          }
        );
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

/** Compiles demo `.vue` and `.svelte` panel SFC imports at runtime when loaded without `?raw`. */
function reddokiaSfcDemoPlugin() {
  return {
    name: 'reddokia-sfc-demo',
    load(id: string) {
      if (id.includes('?')) return null;
      const normalized = id.replace(/\\/g, '/');
      if (normalized.endsWith('/step01-quickstart/frameworks/vue/WelcomePanel.vue')) {
        return `
import { h } from 'vue';
import '../../../panelStyles.css';

export default function WelcomeVuePanel({ width, height, controller }) {
  return h('div', { class: 'rd-panel-root rd-panel-root--between' }, [
    h('div', { class: 'rd-panel-col' }, [
      h('div', [h('span', { class: 'rd-panel-badge rd-panel-badge--accent' }, 'STEP 01 · QUICKSTART')]),
      h('h3', { class: 'rd-panel-title' }, 'Declarative 2-Pane Workbench'),
      h('p', { class: 'rd-panel-body' }, 'Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.'),
    ]),
    h('div', { class: 'rd-panel-row-between' }, [
      h('code', { class: 'rd-panel-code-readout' }, \`\${Math.round(width)} × \${Math.round(height)}px\`),
      h('button', { type: 'button', class: 'rd-panel-btn', onClick: () => controller.equalizeSplit('qs-root') }, 'Equalize 50:50'),
    ]),
  ]);
}
`;
      }
      if (normalized.endsWith('/step01-quickstart/frameworks/vue/LiveBoundsPanel.vue')) {
        return `
import { h } from 'vue';
import '../../../panelStyles.css';

export default function LiveBoundsVuePanel({ viewId, groupId, width, height, controller }) {
  return h('div', { class: 'rd-panel-root rd-panel-root--between' }, [
    h('div', { class: 'rd-panel-col' }, [
      h('div', [h('span', { class: 'rd-panel-badge rd-panel-badge--accent' }, 'LIVE GEOMETRY')]),
      h('div', { class: 'rd-panel-card' }, [
        h('div', { class: 'rd-panel-viewport-label' }, 'Viewport Bounds'),
        h('div', { class: 'rd-panel-hero' }, \`\${Math.round(width)} × \${Math.round(height)}px\`),
        h('div', { class: 'rd-panel-mono-meta rd-panel-mono-meta--offset' }, \`view: \${viewId} · group: \${groupId ?? 'floating'}\`),
      ]),
    ]),
    h('div', [
      h('button', { type: 'button', class: 'rd-panel-btn', onClick: () => controller.resetLayout() }, 'Reset Layout'),
    ]),
  ]);
}
`;
      }
      if (normalized.endsWith('/step01-quickstart/frameworks/svelte/WelcomePanel.svelte')) {
        return `
import '../../../panelStyles.css';

export default function WelcomeSveltePanel(container, { width, height, controller }) {
  container.innerHTML = \`
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-col">
        <div><span class="rd-panel-badge rd-panel-badge--accent">STEP 01 · QUICKSTART</span></div>
        <h3 class="rd-panel-title">Declarative 2-Pane Workbench</h3>
        <p class="rd-panel-body">Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.</p>
      </div>
      <div class="rd-panel-row-between">
        <code class="rd-panel-code-readout" data-size>\${Math.round(width)} × \${Math.round(height)}px</code>
        <button type="button" class="rd-panel-btn" data-eq>Equalize 50:50</button>
      </div>
    </div>
  \`;
  const sizeEl = container.querySelector('[data-size]');
  container.querySelector('[data-eq]')?.addEventListener('click', () => controller.equalizeSplit('qs-root'));
  return {
    update: ({ width: w, height: h }) => {
      if (sizeEl) sizeEl.textContent = \`\${Math.round(w)} × \${Math.round(h)}px\`;
    },
  };
}
`;
      }
      if (normalized.endsWith('/step01-quickstart/frameworks/svelte/LiveBoundsPanel.svelte')) {
        return `
import '../../../panelStyles.css';

export default function LiveBoundsSveltePanel(container, { viewId, groupId, width, height, controller }) {
  container.innerHTML = \`
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-col">
        <div><span class="rd-panel-badge rd-panel-badge--accent">LIVE GEOMETRY</span></div>
        <div class="rd-panel-card">
          <div class="rd-panel-viewport-label">Viewport Bounds</div>
          <div class="rd-panel-hero" data-size>\${Math.round(width)} × \${Math.round(height)}px</div>
          <div class="rd-panel-mono-meta rd-panel-mono-meta--offset" data-meta>view: \${viewId} · group: \${groupId ?? 'floating'}</div>
        </div>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-reset>Reset Layout</button>
      </div>
    </div>
  \`;
  const sizeEl = container.querySelector('[data-size]');
  const metaEl = container.querySelector('[data-meta]');
  container.querySelector('[data-reset]')?.addEventListener('click', () => controller.resetLayout());
  return {
    update: ({ viewId: vId, groupId: gId, width: w, height: h }) => {
      if (sizeEl) sizeEl.textContent = \`\${Math.round(w)} × \${Math.round(h)}px\`;
      if (metaEl) metaEl.textContent = \`view: \${vId} · group: \${gId ?? 'floating'}\`;
    },
  };
}
`;
      }
      const match = normalized.match(
        /\/examples\/tutorial\/[^/]+\/frameworks\/(vue|svelte)\/([^/]+)\.(vue|svelte)$/
      );
      if (match) {
        const [, fw, panelName] = match;
        if (fw === 'vue') {
          return `
import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import vanillaMount from '../vanilla/${panelName}';

export default defineComponent({
  name: '${panelName}Vue',
  props: [
    'viewId',
    'viewSpec',
    'groupId',
    'isActive',
    'visible',
    'width',
    'height',
    'layoutState',
    'geometry',
    'controller',
    'params',
  ],
  setup(props) {
    const hostRef = ref(null);
    let lifecycle = null;

    onMounted(() => {
      if (hostRef.value && typeof vanillaMount === 'function') {
        lifecycle = vanillaMount(hostRef.value, { ...props });
      }
    });

    watch(
      () => [
        props.width,
        props.height,
        props.groupId,
        props.isActive,
        props.visible,
        props.layoutState,
        props.params,
      ],
      () => {
        if (lifecycle && typeof lifecycle === 'object' && typeof lifecycle.update === 'function') {
          lifecycle.update({ ...props });
        }
      }
    );

    onBeforeUnmount(() => {
      if (typeof lifecycle === 'function') {
        lifecycle();
      } else if (lifecycle && typeof lifecycle === 'object') {
        lifecycle.unmount?.();
        lifecycle.destroy?.();
      }
      lifecycle = null;
    });

    return () =>
      h('div', {
        ref: hostRef,
        style: 'width:100%;height:100%;display:flex;flex-direction:column;flex:1 1 0%;min-width:0;min-height:0;',
      });
  },
});
`;
        }
        return `export { default } from '../vanilla/${panelName}';\n`;
      }
      return null;
    }
  };
}

const resolvedBase = (process.env.REDDOKIA_BASE || '/').replace(/\/?$/, '/');

export default defineConfig({
  base: resolvedBase,
  plugins: [
    react(),
    reddokiaSfcDemoPlugin(),
    reddokiaDocsServePlugin(),
    reddokiaLibWatchPlugin()
  ],
  optimizeDeps: {
    exclude: [
      'reddokia',
      'reddokia/react',
      'reddokia/vue',
      'reddokia/svelte',
      'reddokia/core'
    ]
  },
  resolve: {
    alias: [
      {
        find: 'reddokia/react',
        replacement: path.resolve(import.meta.dirname, 'dist/react.js')
      },
      {
        find: 'reddokia/vue',
        replacement: path.resolve(import.meta.dirname, 'dist/vue.js')
      },
      {
        find: 'reddokia/svelte',
        replacement: path.resolve(import.meta.dirname, 'dist/svelte.js')
      },
      {
        find: 'reddokia/core',
        replacement: path.resolve(import.meta.dirname, 'dist/core.js')
      },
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

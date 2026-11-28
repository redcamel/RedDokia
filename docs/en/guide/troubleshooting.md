# Recipes & Troubleshooting (FAQ)

## 1. The workbench appears blank or has `0px` height
RedDokia fills `100% × 100%` of its parent container, so give the host wrapper an explicit height:

```css
/* Option 1: Full viewport */
.workspace-host {
  width: 100vw;
  height: 100vh;
}

/* Option 2: Inside a flex column */
.workspace-host {
  flex: 1;
  min-height: 0;
}
```

## 2. Does RedDokia work with Next.js / Nuxt / SvelteKit SSR?
- **React (`reddokia/react`)**: Renders a hydration-safe empty `reddokia-react-host` during SSR. Add `'use client'` in Next.js App Router.
- **Style Injection**: `ensureRedDokiaStyles()` guards on `typeof document !== 'undefined'` for safe server imports.

## 3. Pop-out (`popoutView`) is blocked by the browser
Call `window.open()` synchronously inside a user click handler. If blocked, RedDokia rolls the view back to its original group automatically.

## 4. Strict CSP blocks inline `<style>` injection
Set `injectStyles={false}` and import the static stylesheet, or pass a per-request `styleNonce`:

```ts
import 'reddokia/style.css';
```

See [Security & Strict CSP](./security-and-csp) for full details.

## 5. How do I sync WebGPU / Three.js / Chart canvases on resize?
`onViewResize(events)` fires once per frame with `width`, `height`, `left`, `top`, and host `element` keyed by `viewId`:

```ts
onViewResize={(events) => {
  const vp = events['viewport'];
  if (!vp) return;
  renderer.setSize(vp.width, vp.height);
}}
```

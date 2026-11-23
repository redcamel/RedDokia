# Strict CSP & Production Guide

---

## 1. Strict Content Security Policy (CSP)

For financial, enterprise, and Electron environments enforcing `style-src 'self'` (blocking inline `<style>` injection), RedDokia offers two official strategies:

### Option A · Static CSS Import (`injectStyles: false`) — Recommended

```tsx
import 'reddokia/style.css';
import { RedDokia } from 'reddokia/react';

<RedDokia
  views={views}
  layout={layout}
  injectStyles={false}
/>
```

### Option B · CSP Nonce Propagation (`styleNonce`)

```tsx
<RedDokia
  views={views}
  layout={layout}
  styleNonce={window.__CSP_NONCE__}
/>
```

`styleNonce` applies both to the host document `<head>` and to **OS pop-out child windows (`window.open`)**.

---

## 2. Production Best Practices

- **Keep-Alive Resource Lifecycle**: Because views are reparented without unmounting during drag/float/pop-out, initialize heavy resources (WebGPU contexts, WebSockets) once on mount and dispose them on permanent unmount (tab close).
- **Resize Precision**: `onViewResize` fires only when a visible view's solved pixel dimensions actually change.
- **Zero Lock-in**: Sharing one declarative `layoutSchema.ts` lets teams migrate between Vanilla, React, Vue, and Svelte with minimal friction.

---

## 3. Troubleshooting FAQ

### Q. The workbench renders blank (`0px` height).
`RedDokia` inherits `100%` of its host container height. Give the parent element an explicit height such as `height: 100vh` or `flex: 1; min-height: 0`. (A console warning is automatically emitted in development when host height is `0px`.)

### Q. Pop-out windows do not open.
Browser popup blockers return `null` from `window.open` if not triggered by a direct user gesture. RedDokia automatically rolls the view back into the main grid so no state is lost. Always invoke `popoutView()` inside a click handler.

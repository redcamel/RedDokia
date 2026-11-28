# Strict CSP & Production Guide

## 1. Strict Content Security Policy (CSP)

When `style-src 'self'` blocks inline `<style>` injection, use either strategy:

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

## 2. Production Checklist

- **Keep-Alive Resource Lifecycle**: Views are reparented without unmounting during drag/float/pop-out, so create WebGPU/WebSocket resources once on mount and dispose on tab close.
- **Resize Precision**: `onViewResize` fires only when a visible view's pixel dimensions change.
- **Shared Schema**: Reuse the same `layoutSchema.ts` across Vanilla, React, Vue, and Svelte.

## 3. Troubleshooting FAQ

### Q. The workbench renders blank (`0px` height).
Give the host element an explicit height such as `height: 100vh` or `flex: 1; min-height: 0`.

### Q. Pop-out windows do not open.
Call `popoutView()` inside a direct user click handler. If blocked by the browser, the view rolls back into the main grid automatically.

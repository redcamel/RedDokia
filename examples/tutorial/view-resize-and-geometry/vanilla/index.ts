import { RedDokia, type RedDokiaResizeEvent } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;
container.style.cssText = 'width:100%;height:100%;display:flex;flex-direction:column;';

const header = document.createElement('header');
header.style.cssText =
  'display:flex;flex-direction:column;gap:8px;padding:10px 14px;border-bottom:1px solid var(--rd-border);background:var(--rd-group-header-bg);font-size:14px;';
header.innerHTML = `
  <span><strong>External Host</strong> · <code>onViewResize(events)</code> — 1-frame batched payload delivered outside RedDokia</span>
  <pre data-payload style="margin:0;padding:8px 12px;border-radius:6px;background:var(--rd-panel-bg);color:var(--rd-text-main);border:1px solid var(--rd-border);font-size:13px;line-height:1.5;white-space:pre;overflow-x:auto">Drag the center sash to inspect the batched onViewResize payload</pre>
`;

const payloadEl = header.querySelector<HTMLElement>('[data-payload]')!;
const dockHost = document.createElement('div');
dockHost.style.cssText = 'flex:1;min-height:0;';
container.append(header, dockHost);

/**
 * [EN] Receives batched `onViewResize(events)` telemetry (size, coordinates, and host DOM `element`) outside RedDokia in Vanilla TypeScript.
 * [KO] Vanilla TypeScript에서 RedDokia 외부 호스트로 실시간 `onViewResize(events)`(크기·좌표·호스트 DOM `element`)를 수신합니다.
 */
export const dock = new RedDokia(dockHost, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Receive a 1-frame batched viewId-keyed map (size, coords, host DOM `element`) outside RedDokia
  // [KO] RedDokia 외부 호스트에서 변경된 뷰의 크기·좌표·호스트 DOM(`element`)을 실시간으로 수신
  onViewResize(events: Readonly<Record<string, RedDokiaResizeEvent>>) {
    const entries = Object.entries(events);
    if (entries.length === 0) return;
    payloadEl.textContent = `{\n${entries
      .map(
        ([vid, evt]) =>
          `  "${vid}": { viewId: "${evt.viewId}", groupId: "${evt.groupId}", left: ${Math.round(evt.left)}, top: ${Math.round(evt.top)}, width: ${Math.round(evt.width)}, height: ${Math.round(evt.height)}, element: ${evt.element ? `<${evt.element.tagName.toLowerCase()}.${evt.element.className}>` : 'null'} }`
      )
      .join(',\n')}\n}`;
  },
});

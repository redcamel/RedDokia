import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Debugger & watch inspector panel ('debugger') showing frame timing and panel bounds.
 * [KO] 프레임 타이밍 및 패널 영역 크기를 표시하는 디버거 워치 인스펙터 패널입니다.
 */
export default function DebuggerPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Watch &amp; Callstack</h3>
      <ul>
        <li>frameDelta: 8.33ms</li>
        <li>
          Bounds: {Math.round(width)} × {Math.round(height)}px
        </li>
      </ul>
    </div>
  );
}

import { useEffect, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

let canvasMounts = 0;
let canvasUnmounts = 0;

/**
 * [EN] Stateful Keep-Alive panel with a live timer and text input that survives group moves and floating without unmounting.
 * [KO] 그룹 간 이동이나 플로팅 전환 시에도 언마운트 없이 타이머와 입력창 상태를 보존하는 Keep-Alive 패널입니다.
 */
export default function ZuKeepAliveCanvasPanel({
  groupId,
  controller,
}: RedDokiaViewRenderProps) {
  const [ticks, setTicks] = useState(0);
  const [note, setNote] = useState('WebGL Context #1');
  const [, force] = useState(0);

  useEffect(() => {
    canvasMounts += 1;
    force((v) => v + 1);
    const id = window.setInterval(() => setTicks((t) => t + 1), 1000);
    return () => {
      canvasUnmounts += 1;
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 22 · Zero-Unmount Keep-Alive
      </div>
      {/*
        [EN] `DOM Unmount` stays at `0` even when docking to another group or floating
        [KO] 다른 그룹으로 도킹하거나 플로팅 창으로 분리해도 `DOM Unmount` 횟수는 `0`으로 유지됨
      */}
      <div className="rd-panel-mono-card">
        Mounts: <strong>{canvasMounts}</strong> · DOM Unmount:{' '}
        <strong>{canvasUnmounts}</strong> · Timer: <strong>{ticks}s</strong> ·
        Host: <strong>{groupId ?? 'floating'}</strong>
      </div>
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="rd-panel-input"
      />
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => setTicks((t) => t + 10)}
        >
          +10 Ticks
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            controller.dockViewToGroup(
              'zu-keepalive-canvas',
              'zu-right-group',
              'center'
            )
          }
        >
          Move Right
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            controller.floatView('zu-keepalive-canvas', {
              width: 340,
              height: 240,
            })
          }
        >
          Float Tab
        </button>
      </div>
    </div>
  );
}

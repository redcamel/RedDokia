var e=`import { useEffect, useState } from 'react';
import {
  jumpToSceneHistory,
  redoScene,
  sceneHistoryState,
  subscribeSceneTransform,
  undoScene,
  type SceneHistoryState,
} from '../sceneState';

/**
 * [EN] Interactive Undo/Redo history timeline panel allowing one-click time travel across transform edits.
 * [KO] Undo/Redo 버튼과 클릭 한 번으로 과거·미래 시점으로 이동할 수 있는 트랜스폼 히스토리 타임라인 패널입니다.
 */
export default function HistoryPanel() {
  const [history, setHistory] = useState<SceneHistoryState>(() => ({
    entries: [...sceneHistoryState.entries],
    index: sceneHistoryState.index,
  }));

  useEffect(() => {
    return subscribeSceneTransform(() => {
      setHistory({
        entries: [...sceneHistoryState.entries],
        index: sceneHistoryState.index,
      });
    });
  }, []);

  const canUndo = history.index > 0;
  const canRedo = history.index < history.entries.length - 1;

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <h3 style={{ margin: 0 }}>History</h3>
        <code>
          {history.index + 1} / {history.entries.length}
        </code>
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        <button type="button" onClick={undoScene} disabled={!canUndo}>
          Undo
        </button>
        <button type="button" onClick={redoScene} disabled={!canRedo}>
          Redo
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {history.entries.map((entry, idx) => {
          const isCurrent = idx === history.index;
          const isFuture = idx > history.index;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => jumpToSceneHistory(idx)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                textAlign: 'left',
                opacity: isFuture ? 0.48 : 1,
                borderColor: isCurrent ? 'var(--rd-accent)' : undefined,
              }}
            >
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {isCurrent ? '● ' : ''}
                {entry.label}
              </span>
              <span style={{ fontSize: 11, opacity: 0.65, flexShrink: 0 }}>
                {entry.time}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
`;export{e as default};
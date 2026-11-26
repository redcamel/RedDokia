import { useEffect, useState } from 'react';
import {
  patchSceneTransform,
  resetSceneTransform,
  sceneTransformState,
  subscribeSceneTransform,
  type RectTransformState,
} from '../sceneState';

/**
 * [EN] Real-time inspector panel controlling rectangle color, width, height, X, Y, and rotation via color picker and sliders.
 * [KO] 컬러 피커와 슬라이더로 사각형의 색상, 가로·세로 크기, X·Y 좌표, 회전 각도를 실시간 제어하는 인스펙터 패널입니다.
 */
export default function TransformInspectorPanel() {
  const [transform, setTransform] = useState<RectTransformState>(() => ({
    ...sceneTransformState,
  }));

  useEffect(() => {
    return subscribeSceneTransform(() => {
      setTransform({ ...sceneTransformState });
    });
  }, []);

  return (
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h3 style={{ marginBottom: 4 }}>Transform Inspector</h3>
        <p style={{ margin: 0 }}>
          Adjust properties live — try tearing this panel off into a floating
          window with <code>Alt + Drag</code>!
        </p>
      </div>

      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <span>
          <strong>Color</strong>
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <code>{transform.color.toUpperCase()}</code>
          <input
            type="color"
            value={transform.color}
            onChange={(e) => patchSceneTransform({ color: e.target.value })}
          />
        </span>
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong>Width</strong>
          <code>{transform.rectWidth}px</code>
        </span>
        <input
          type="range"
          min={40}
          max={320}
          value={transform.rectWidth}
          onChange={(e) =>
            patchSceneTransform({ rectWidth: Number(e.target.value) })
          }
        />
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong>Height</strong>
          <code>{transform.rectHeight}px</code>
        </span>
        <input
          type="range"
          min={40}
          max={320}
          value={transform.rectHeight}
          onChange={(e) =>
            patchSceneTransform({ rectHeight: Number(e.target.value) })
          }
        />
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong>Position X</strong>
          <code>{transform.offsetX}px</code>
        </span>
        <input
          type="range"
          min={-240}
          max={240}
          value={transform.offsetX}
          onChange={(e) =>
            patchSceneTransform({ offsetX: Number(e.target.value) })
          }
        />
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong>Position Y</strong>
          <code>{transform.offsetY}px</code>
        </span>
        <input
          type="range"
          min={-180}
          max={180}
          value={transform.offsetY}
          onChange={(e) =>
            patchSceneTransform({ offsetY: Number(e.target.value) })
          }
        />
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong>Rotation</strong>
          <code>{transform.rotationDeg}°</code>
        </span>
        <input
          type="range"
          min={0}
          max={359}
          value={transform.rotationDeg}
          onChange={(e) =>
            patchSceneTransform({ rotationDeg: Number(e.target.value) })
          }
        />
      </label>

      <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
        <button type="button" onClick={resetSceneTransform}>
          Reset Transform
        </button>
      </div>
    </div>
  );
}

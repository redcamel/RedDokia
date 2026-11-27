var e=`import { useEffect, useState } from 'react';
import {
  commitSceneHistory,
  patchSceneTransform,
  resetSceneTransform,
  sceneTransformState,
  subscribeSceneTransform,
  type SceneTransformData,
} from '../sceneState';

interface SliderFieldConfig {
  key: Exclude<keyof SceneTransformData, 'color'>;
  label: string;
  min: number;
  max: number;
  unit: string;
}

const SLIDER_FIELDS: SliderFieldConfig[] = [
  { key: 'width', label: 'Width', min: 40, max: 320, unit: 'px' },
  { key: 'height', label: 'Height', min: 40, max: 320, unit: 'px' },
  { key: 'x', label: 'Position X', min: -240, max: 240, unit: 'px' },
  { key: 'y', label: 'Position Y', min: -180, max: 180, unit: 'px' },
  { key: 'rotationDeg', label: 'Rotation', min: 0, max: 359, unit: '°' },
];

/**
 * [EN] Real-time inspector panel controlling rectangle color, size, position, and rotation via color picker and sliders.
 * [KO] 컬러 피커와 슬라이더로 사각형의 색상, 크기, 좌표, 회전 각도를 실시간 제어하는 인스펙터 패널입니다.
 */
export default function TransformInspectorPanel() {
  const [transform, setTransform] = useState<SceneTransformData>(() => ({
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
        <strong>Color</strong>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <code>{transform.color.toUpperCase()}</code>
          <input
            type="color"
            value={transform.color}
            onChange={(e) => {
              const color = e.target.value;
              patchSceneTransform({ color });
              commitSceneHistory(\`Color → \${color.toUpperCase()}\`, 'Color → ');
            }}
          />
        </span>
      </label>

      {SLIDER_FIELDS.map(({ key, label, min, max, unit }) => (
        <label key={key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{label}</strong>
            <code>
              {transform[key]}
              {unit}
            </code>
          </span>
          <input
            type="range"
            min={min}
            max={max}
            value={transform[key]}
            onChange={(e) =>
              patchSceneTransform({ [key]: Number(e.target.value) })
            }
            onPointerUp={() =>
              commitSceneHistory(\`\${label} → \${sceneTransformState[key]}\${unit}\`)
            }
            onKeyUp={() =>
              commitSceneHistory(\`\${label} → \${sceneTransformState[key]}\${unit}\`)
            }
          />
        </label>
      ))}

      <div style={{ paddingTop: 4 }}>
        <button type="button" onClick={resetSceneTransform}>
          Reset Transform
        </button>
      </div>
    </div>
  );
}
`;export{e as default};
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../threejsStudio.css';
import { updateStudioState, useStudioState } from '../studioState';

const LIGHT_COLOR_PRESETS = [
  '#ffffff',
  '#fef08a',
  '#bae6fd',
  '#fbcfe8',
  '#bbf7d0',
  '#fed7aa',
];

/**
 * [EN] Right-bottom EdgeBar Light Inspector panel for controlling Three.js DirectionalLight (`color`, spherical `azimuth` & `elevation`, `intensity`) and AmbientLight (`ambientIntensity`).
 * [KO] Three.js DirectionalLight(`color`, 구면 좌표 `azimuth`·`elevation`, `intensity`) 및 AmbientLight(`ambientIntensity`)를 제어하는 우측 하단 Light 인스펙터 패널입니다.
 */
export default function LightInspectorPanel(
  _props: RedDokiaViewRenderProps
) {
  const studio = useStudioState();

  return (
    <div className="tj-panel-root">
      <div className="tj-card">
        <div className="tj-section-heading">DirectionalLight</div>

        <div>
          <div className="tj-field-header">
            <span>Light Color</span>
            <code className="tj-field-code">{studio.lightColor}</code>
          </div>
          <div className="tj-swatch-list">
            {LIGHT_COLOR_PRESETS.map((hex) => (
              <button
                key={hex}
                type="button"
                aria-label={`Set light color ${hex}`}
                className={`tj-swatch-btn${
                  studio.lightColor === hex ? ' tj-swatch-btn--active' : ''
                }`}
                style={{ background: hex }}
                onClick={() => updateStudioState({ lightColor: hex })}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="tj-field-header">
            <span>Azimuth (Horizontal)</span>
            <code className="tj-field-code">{studio.lightAzimuth}°</code>
          </div>
          <input
            type="range"
            className="tj-range-input"
            min={-180}
            max={180}
            step={5}
            value={studio.lightAzimuth}
            onChange={(e) =>
              updateStudioState({ lightAzimuth: Number(e.target.value) })
            }
          />
        </div>

        <div>
          <div className="tj-field-header">
            <span>Elevation (Vertical)</span>
            <code className="tj-field-code">{studio.lightElevation}°</code>
          </div>
          <input
            type="range"
            className="tj-range-input"
            min={-90}
            max={90}
            step={5}
            value={studio.lightElevation}
            onChange={(e) =>
              updateStudioState({ lightElevation: Number(e.target.value) })
            }
          />
        </div>

        <div>
          <div className="tj-field-header">
            <span>Light Intensity</span>
            <code className="tj-field-code">
              {studio.lightIntensity.toFixed(2)}
            </code>
          </div>
          <input
            type="range"
            className="tj-range-input"
            min={0}
            max={8}
            step={0.1}
            value={studio.lightIntensity}
            onChange={(e) =>
              updateStudioState({ lightIntensity: Number(e.target.value) })
            }
          />
        </div>

        <div>
          <div className="tj-field-header">
            <span>Ambient Intensity</span>
            <code className="tj-field-code">
              {studio.ambientIntensity.toFixed(2)}
            </code>
          </div>
          <input
            type="range"
            className="tj-range-input"
            min={0}
            max={2}
            step={0.05}
            value={studio.ambientIntensity}
            onChange={(e) =>
              updateStudioState({
                ambientIntensity: Number(e.target.value),
              })
            }
          />
        </div>
      </div>
    </div>
  );
}

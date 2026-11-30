import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../redgpuStudio.css';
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
 * [EN] Right-bottom EdgeBar Light Inspector panel for controlling RedGPU DirectionalLight (`color`, `azimuth`, `elevation`, `lux`, and `intensityMultiplier`).
 * [KO] RedGPU DirectionalLight(`color`, `azimuth`, `elevation`, `lux`, `intensityMultiplier`)를 제어하는 우측 하단 Light 인스펙터 패널입니다.
 */
export default function LightInspectorPanel(
  _props: RedDokiaViewRenderProps
) {
  const studio = useStudioState();

  return (
    <div className="rg-panel-root">
      <div className="rg-card">
        <div className="rg-section-heading">DirectionalLight</div>

        <div>
          <div className="rg-field-header">
            <span>Light Color</span>
            <code className="rg-field-code">{studio.lightColor}</code>
          </div>
          <div className="rg-swatch-list">
            {LIGHT_COLOR_PRESETS.map((hex) => (
              <button
                key={hex}
                type="button"
                aria-label={`Set light color ${hex}`}
                className={`rg-swatch-btn${
                  studio.lightColor === hex ? ' rg-swatch-btn--active' : ''
                }`}
                style={{ background: hex }}
                onClick={() => updateStudioState({ lightColor: hex })}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="rg-field-header">
            <span>Azimuth (Horizontal)</span>
            <code className="rg-field-code">{studio.lightAzimuth}°</code>
          </div>
          <input
            type="range"
            className="rg-range-input"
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
          <div className="rg-field-header">
            <span>Elevation (Vertical)</span>
            <code className="rg-field-code">{studio.lightElevation}°</code>
          </div>
          <input
            type="range"
            className="rg-range-input"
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
          <div className="rg-field-header">
            <span>Lux</span>
            <code className="rg-field-code">
              {studio.lightLux.toLocaleString()} lx
            </code>
          </div>
          <input
            type="range"
            className="rg-range-input"
            min={10000}
            max={250000}
            step={5000}
            value={studio.lightLux}
            onChange={(e) =>
              updateStudioState({ lightLux: Number(e.target.value) })
            }
          />
        </div>

        <div>
          <div className="rg-field-header">
            <span>Intensity Multiplier</span>
            <code className="rg-field-code">
              {studio.lightIntensityMultiplier.toFixed(2)}x
            </code>
          </div>
          <input
            type="range"
            className="rg-range-input"
            min={0}
            max={3}
            step={0.05}
            value={studio.lightIntensityMultiplier}
            onChange={(e) =>
              updateStudioState({
                lightIntensityMultiplier: Number(e.target.value),
              })
            }
          />
        </div>
      </div>
    </div>
  );
}

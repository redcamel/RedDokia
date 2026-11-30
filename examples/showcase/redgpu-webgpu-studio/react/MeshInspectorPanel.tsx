import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../redgpuStudio.css';
import { updateStudioState, useStudioState } from '../studioState';

const DIFFUSE_PRESETS = [
  '#6366f1',
  '#38bdf8',
  '#10b981',
  '#f43f5e',
  '#f59e0b',
  '#a855f7',
];

const EMISSIVE_PRESETS = [
  '#4f46e5',
  '#38bdf8',
  '#10b981',
  '#f43f5e',
  '#f59e0b',
  '#000000',
];

interface SliderRowProps {
  label: string;
  displayValue: string | number;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (next: number) => void;
}

function SliderRow({
  label,
  displayValue,
  value,
  min,
  max,
  step,
  onChange,
}: SliderRowProps) {
  return (
    <div>
      <div className="rg-field-header">
        <span>{label}</span>
        <code className="rg-field-code">{displayValue}</code>
      </div>
      <input
        type="range"
        className="rg-range-input"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

/**
 * [EN] Right-top EdgeBar Mesh Inspector panel with `Geometry` (TorusKnot) and `Material` (PhongMaterial) tabs.
 * [KO] `Geometry`(TorusKnot)와 `Material`(PhongMaterial) 탭을 제공하는 우측 상단 Mesh 인스펙터 패널입니다.
 */
export default function MeshInspectorPanel(
  _props: RedDokiaViewRenderProps
) {
  const studio = useStudioState();
  const [activeTab, setActiveTab] = useState<'geometry' | 'material'>(
    'geometry'
  );

  return (
    <div className="rg-panel-root">
      <div className="rg-subtabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'geometry'}
          className={`rg-subtab-btn${
            activeTab === 'geometry' ? ' rg-subtab-btn--active' : ''
          }`}
          onClick={() => setActiveTab('geometry')}
        >
          <span className="rg-subtab-dot" />
          <span>Geometry</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'material'}
          className={`rg-subtab-btn${
            activeTab === 'material' ? ' rg-subtab-btn--active' : ''
          }`}
          onClick={() => setActiveTab('material')}
        >
          <span className="rg-subtab-dot" />
          <span>Material</span>
        </button>
      </div>

      {activeTab === 'geometry' ? (
        <div className="rg-card">
          <div className="rg-section-heading">TorusKnot Geometry</div>
          <SliderRow
            label="Radius"
            displayValue={studio.knotRadius.toFixed(2)}
            value={studio.knotRadius}
            min={0.8}
            max={2.4}
            step={0.05}
            onChange={(knotRadius) => updateStudioState({ knotRadius })}
          />
          <SliderRow
            label="Tube Radius"
            displayValue={studio.knotTube.toFixed(2)}
            value={studio.knotTube}
            min={0.15}
            max={0.85}
            step={0.02}
            onChange={(knotTube) => updateStudioState({ knotTube })}
          />
          <SliderRow
            label="P (Axis Windings)"
            displayValue={studio.knotP}
            value={studio.knotP}
            min={1}
            max={8}
            step={1}
            onChange={(knotP) => updateStudioState({ knotP })}
          />
          <SliderRow
            label="Q (Circle Windings)"
            displayValue={studio.knotQ}
            value={studio.knotQ}
            min={1}
            max={9}
            step={1}
            onChange={(knotQ) => updateStudioState({ knotQ })}
          />
          <SliderRow
            label="Tubular Segments"
            displayValue={studio.knotTubularSegments}
            value={studio.knotTubularSegments}
            min={24}
            max={200}
            step={8}
            onChange={(knotTubularSegments) =>
              updateStudioState({ knotTubularSegments })
            }
          />
          <SliderRow
            label="Radial Segments"
            displayValue={studio.knotRadialSegments}
            value={studio.knotRadialSegments}
            min={6}
            max={64}
            step={2}
            onChange={(knotRadialSegments) =>
              updateStudioState({ knotRadialSegments })
            }
          />
        </div>
      ) : (
        <div className="rg-card">
          <div className="rg-section-heading">PhongMaterial Properties</div>

          <div>
            <div className="rg-field-header">
              <span>Diffuse Color</span>
              <code className="rg-field-code">{studio.primaryColor}</code>
            </div>
            <div className="rg-swatch-list">
              {DIFFUSE_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Set diffuse color ${hex}`}
                  className={`rg-swatch-btn${
                    studio.primaryColor === hex ? ' rg-swatch-btn--active' : ''
                  }`}
                  style={{ background: hex }}
                  onClick={() => updateStudioState({ primaryColor: hex })}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="rg-field-header">
              <span>Emissive Color</span>
              <code className="rg-field-code">{studio.emissiveColor}</code>
            </div>
            <div className="rg-swatch-list">
              {EMISSIVE_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Set emissive color ${hex}`}
                  className={`rg-swatch-btn${
                    studio.emissiveColor === hex ? ' rg-swatch-btn--active' : ''
                  }`}
                  style={{ background: hex }}
                  onClick={() => updateStudioState({ emissiveColor: hex })}
                />
              ))}
            </div>
          </div>

          <SliderRow
            label="Emissive Strength"
            displayValue={studio.emissiveStrength.toFixed(2)}
            value={studio.emissiveStrength}
            min={0}
            max={2}
            step={0.05}
            onChange={(emissiveStrength) =>
              updateStudioState({ emissiveStrength })
            }
          />
          <SliderRow
            label="Metallic"
            displayValue={studio.metallic.toFixed(2)}
            value={studio.metallic}
            min={0}
            max={1}
            step={0.02}
            onChange={(metallic) => updateStudioState({ metallic })}
          />
          <SliderRow
            label="Roughness"
            displayValue={studio.roughness.toFixed(2)}
            value={studio.roughness}
            min={0}
            max={1}
            step={0.02}
            onChange={(roughness) => updateStudioState({ roughness })}
          />
          <SliderRow
            label="Opacity"
            displayValue={`${Math.round(studio.opacity * 100)}%`}
            value={studio.opacity}
            min={0.15}
            max={1}
            step={0.05}
            onChange={(opacity) => updateStudioState({ opacity })}
          />
        </div>
      )}
    </div>
  );
}

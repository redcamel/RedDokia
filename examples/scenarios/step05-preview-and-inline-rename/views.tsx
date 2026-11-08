import React from 'react';
import { Edit3, FileCode2, FolderTree, Pin, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

const CANDIDATE_FILES = [
  { id: 'cand-shader', name: 'ShadowPass.wgsl', badge: 'WGSL' },
  { id: 'cand-camera', name: 'OrbitCamera.ts', badge: 'TS' },
  { id: 'cand-physics', name: 'RigidBodySolver.ts', badge: 'TS' },
  { id: 'cand-audio', name: 'SpatialAudioNode.ts', badge: 'TS' }
];

export const step05Views: RedDokiaViewSchema[] = [
  {
    id: 'preview-file-list',
    title: 'Explorer (Single vs Double Click)',
    icon: FolderTree,
    closable: false,
    render: ({ controller }) => (
      <div className="p-3 text-[12.5px] space-y-2.5 select-none">
        <div className="p-2.5 rounded-lg bg-[#00CDD7]/12 border border-[#00CDD7]/30 text-[11.5px] leading-[1.55] text-[var(--rd-text-main)]">
          • <b>단일 클릭</b>: 우측에 이탤릭 프리뷰 탭(<i>Italic</i>)으로 제자리 교체 열기<br />
          • <b>더블 클릭</b>: 정식 탭으로 즉시 고정(Promote)
        </div>
        <div className="space-y-1">
          {CANDIDATE_FILES.map(f => (
            <div
              key={f.id}
              onClick={() =>
                controller.openView(f.id, {
                  templateId: 'preview-sample-item',
                  title: f.name,
                  badge: f.badge,
                  preview: true,
                  renamable: true,
                  targetGroupId: 'preview-doc-stage'
                })
              }
              onDoubleClick={() => {
                controller.openView(f.id, {
                  templateId: 'preview-sample-item',
                  title: f.name,
                  badge: f.badge,
                  preview: false,
                  renamable: true,
                  targetGroupId: 'preview-doc-stage'
                });
                controller.promotePreviewView(f.id);
              }}
              className="px-2.5 py-2 rounded-[6px] bg-[var(--rd-group-header-bg)]/70 hover:bg-[#3574F0]/20 border border-[var(--rd-border)] flex items-center justify-between cursor-pointer transition-colors"
            >
              <span className="font-mono text-[12px] truncate">{f.name}</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#3574F0]/20 text-[#70A7FF]">
                {f.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'preview-main-guide',
    title: 'Preview & Rename Guide',
    icon: Sparkles,
    closable: false,
    renamable: true,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 05"
          specBadge="SPEC 33 · Preview & Rename"
          title="이탤릭 프리뷰 탭 (preview: true) & 인라인 탭 이름 변경 (F2)"
          atomicFeature="preview · promotePreviewView · renamable · renameView"
          description="VS Code / JetBrains와 동일하게 탐색기에서 파일을 단일 클릭하면 이탤릭체 프리뷰 탭 하나만 재사용되어 탭이 수십 개로 불어나는 현상을 막아줍니다. 탭을 더블클릭하거나 내용이 수정(dirty)되면 즉시 정식 탭으로 승격되며, F2 또는 더블클릭으로 탭 이름을 인라인 변경할 수 있습니다."
          apiTags={[
            'preview: true',
            'promotePreviewView(id)',
            'renamable: true',
            'renameView(id, title)'
          ]}
          missions={[
            '좌측 리스트의 파일 4개를 차례대로 "단일 클릭"하여 우측의 이탤릭 프리뷰 탭이 새 탭을 늘리지 않고 제자리에서 교체되는 것을 확인해 보세요.',
            '프리뷰 탭이나 좌측 파일을 "더블클릭"하여 이탤릭체가 풀리고 정식 탭으로 승격되는 것을 확인해 보세요.',
            '상단 탭 위에서 더블클릭하거나 F2 키를 눌러 탭 제목을 직접 인라인 수정(Enter 확정 / Esc 취소)해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                controller.renameView(
                  'preview-main-guide',
                  `Renamed_At_${new Date().toLocaleTimeString()}.tsx`
                )
              }
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>API로 현재 탭 이름 즉시 변경 (renameView)</span>
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'preview-sample-item',
    title: 'InitialPreview.ts',
    icon: FileCode2,
    preview: true,
    renamable: true,
    render: ({ viewId, viewSpec, controller }) => {
      const title = viewSpec?.title || viewId;
      return (
        <div className="p-4 space-y-3 text-[13px]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--rd-border)]">
            <div className="font-mono font-semibold text-[#00CDD7]">
              현재 파일: {title}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => controller.promotePreviewView(viewId)}
                className="h-7 px-2.5 rounded bg-[#3574F0]/20 border border-[#3574F0]/40 text-[#70A7FF] text-[11.5px] flex items-center gap-1"
              >
                <Pin className="w-3 h-3" />
                <span>정식 탭으로 승격 (promotePreviewView)</span>
              </button>
              <button
                type="button"
                onClick={() => controller.setViewDirty(viewId, true)}
                className="h-7 px-2.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11.5px]"
              >
                내용 수정 (dirty: true → 자동 정식 탭 승격)
              </button>
            </div>
          </div>
          <p className="text-[var(--rd-text-muted)] leading-[1.65]">
            이 탭이 이탤릭체(Preview) 상태일 때 좌측 파일 목록에서 다른 항목을 단일 클릭하면 이 탭 슬롯이 그대로 교체됩니다. 상단 탭을 더블클릭하거나 <code>F2</code>를 누르면 인라인 이름 변경 모드로 진입합니다.
          </p>
        </div>
      );
    }
  }
];

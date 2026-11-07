import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function EditableDocView({
  viewId,
  params,
  controller
}: RedDokiaViewRenderProps) {
  const filename = (params?.filename as string) || viewId;
  const [content, setContent] = useState(
    (params?.initialText as string) || ''
  );

  const state = controller.getLayoutState();
  const runtimePatch = state.runtimeViews?.[viewId];
  const isDirty = runtimePatch?.dirty ?? viewId === 'doc-dirty';
  const isPinned = runtimePatch?.pinned ?? viewId === 'doc-pinned';

  return (
    <div className="p-4 h-full flex flex-col justify-between bg-[#15171C] text-xs">
      <div className="flex items-center justify-between border-b border-[#2B2D30] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-white">{filename}</span>
          {isDirty && (
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px]">
              ● UNSAVED (dirty)
            </span>
          )}
          {isPinned && (
            <span className="px-1.5 py-0.5 rounded bg-[#3574F0]/20 text-[#56A8F5] font-mono text-[10px]">
              📌 PINNED
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => controller.togglePinView(viewId)}
            className="px-2.5 py-1 rounded bg-[#25262A] hover:bg-[#3574F0] text-white font-medium transition-colors"
          >
            {isPinned ? '핀 해제 (Unpin)' : '핀 고정 (Pin)'}
          </button>
          <button
            type="button"
            onClick={() => controller.setViewDirty(viewId, !isDirty)}
            className="px-2.5 py-1 rounded bg-[#25262A] hover:bg-amber-500/30 text-amber-200 font-medium transition-colors"
          >
            {isDirty ? '저장 완료 (dirty: false)' : '수정됨 표시 (dirty: true)'}
          </button>
        </div>
      </div>

      <textarea
        value={content}
        onChange={e => {
          setContent(e.target.value);
          controller.setViewDirty(viewId, true);
        }}
        className="my-3 flex-1 w-full p-3 rounded-xl bg-[#0E1014] border border-[#2B2D30] font-mono text-[12px] text-[#DFE1E5] focus:outline-none focus:border-[#3574F0] resize-none"
      />

      <div className="text-[11px] text-[#868A91] flex items-center justify-between">
        <span>
          탭을 우클릭하여 컨텍스트 메뉴에서도 <strong>탭 고정 / 해제</strong> 및 <strong>다른 탭 모두 닫기</strong>를 테스트해 보세요.
        </span>
      </div>
    </div>
  );
}

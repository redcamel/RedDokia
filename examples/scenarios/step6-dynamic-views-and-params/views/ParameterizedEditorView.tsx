import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function ParameterizedEditorView({
  viewId,
  params,
  controller
}: RedDokiaViewRenderProps) {
  const filePath = (params?.filePath as string) || 'unknown';
  const language = (params?.language as string) || 'PlainText';
  const [code, setCode] = useState((params?.code as string) || '');
  const [customTitle, setCustomTitle] = useState('');

  return (
    <div className="p-4 h-full flex flex-col justify-between bg-[#14161B] text-xs">
      <div className="space-y-2 border-b border-[#2B2D30] pb-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#3574F0]/20 text-[#56A8F5]">
              viewId: {viewId}
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 ml-1.5">
              lang: {language}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#868A91]">{filePath}</span>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={customTitle}
            onChange={e => setCustomTitle(e.target.value)}
            placeholder="새 탭 이름 입력..."
            className="px-2.5 py-1 rounded bg-[#1E1F22] border border-[#393B40] text-white font-mono text-[11px]"
          />
          <button
            type="button"
            onClick={() => {
              if (!customTitle.trim()) return;
              controller.updateView(viewId, {
                title: customTitle.trim(),
                badge: 'RENAMED'
              });
              setCustomTitle('');
            }}
            className="px-2.5 py-1 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-white font-medium transition-colors"
          >
            controller.updateView로 탭 이름 변경
          </button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={e => setCode(e.target.value)}
        className="my-3 flex-1 w-full p-3 rounded-xl bg-[#0D0F13] border border-[#2B2D30] font-mono text-[12px] text-emerald-300 focus:outline-none focus:border-[#00CDD7] resize-none"
      />

      <div className="p-2.5 rounded-lg bg-[#1E1F22] border border-[#2B2D30] font-mono text-[11px] text-[#A8ADBD]">
        주입된 <code className="text-cyan-300">props.params</code>: {JSON.stringify({ filePath, language })}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function JsonSnapshotInspectorView({ controller }: RedDokiaViewRenderProps) {
  const [jsonText, setJsonText] = useState(() => controller.exportLayoutJson());
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="p-4 h-full flex flex-col justify-between bg-[#14161B] text-xs">
      <div className="flex items-center justify-between border-b border-[#2B2D30] pb-2.5">
        <div>
          <span className="font-mono font-bold text-white">
            Layout Tree JSON 직렬화 / 복원 테스트
          </span>
          {status && (
            <span className="ml-2 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
              {status}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setJsonText(controller.exportLayoutJson());
              setStatus('현재 트리 스냅샷 추출됨');
            }}
            className="px-2.5 py-1 rounded bg-[#25262A] hover:bg-[#3574F0] text-white font-medium"
          >
            Export JSON 갱신
          </button>
          <button
            type="button"
            onClick={() => {
              const ok = controller.importLayoutJson(jsonText);
              setStatus(ok ? 'JSON 복원 및 고아 뷰 정화 완료' : '유효하지 않은 JSON');
            }}
            className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
          >
            Import JSON 적용
          </button>
        </div>
      </div>

      <textarea
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        className="my-3 flex-1 w-full p-3 rounded-xl bg-[#0D0F13] border border-[#2B2D30] font-mono text-[11px] text-cyan-300 focus:outline-none focus:border-[#3574F0] resize-none"
      />

      <div className="text-[11px] text-[#868A91]">
        팁: 위 JSON의 <code className="text-amber-300">"views"</code> 배열에 존재하지 않는 유령 ID(<code className="text-amber-300">"ghost-view-999"</code>)를 넣어도 <code className="text-cyan-300">reconcileRestoredTree</code>가 자동으로 걸러냅니다.
      </div>
    </div>
  );
}

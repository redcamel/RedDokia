import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function PersistenceAndResizeGuideView({
  width,
  height,
  params,
  controller
}: RedDokiaViewRenderProps) {
  const resizeLog = (params?.lastResizeEvent as string) || '가운데 Sash를 드래그하면 onViewResize 이벤트가 실시간 수신됩니다.';
  const currentVersion = (params?.storageVersion as string) || '1';

  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
            STEP 9 · 120FPS RESIZE & STORAGE VERSION (SPEC 05)
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            Zero-Allocation onViewResize 콜백 & storageVersion 정합성 보정
          </h2>
        </div>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="px-2.5 py-1 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-white font-medium"
        >
          초기화
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-[#25262A] border border-[#393B40]">
          <div className="text-[11px] text-[#868A91]">현재 패널 실시간 픽셀 해상도</div>
          <div className="text-2xl font-mono font-black text-[#00CDD7] mt-1">
            {width} × {height}px
          </div>
          <div className="text-[11px] font-mono text-emerald-300 mt-1 truncate">
            {resizeLog}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#25262A] border border-[#393B40]">
          <div className="text-[11px] text-[#868A91]">현재 스토리지 버전 (SPEC 05)</div>
          <div className="text-2xl font-mono font-black text-amber-300 mt-1">
            storageVersion: "{currentVersion}"
          </div>
          <div className="text-[11px] text-[#A8ADBD] mt-1">
            버전 변경 시 구버전 캐시 자동 폐기 & 고아 뷰(<code className="text-cyan-300">reconcileRestoredTree</code>) 자동 제거
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
        <div className="text-emerald-400 font-semibold mb-1">// index.tsx (onViewResize & storageVersion 설정)</div>
        <pre className="text-slate-300">{`<RedDokiaWorkbench
  storageKey="reddokia-step9-v2"
  storageVersion="2.0"
  views={STEP9_VIEWS}
  defaultLayout={STEP9_LAYOUT}
  onViewResize={evt => {
    // 120fps Sash 드래그 중 GC 부하 없이 재사용 이벤트 객체로 전달됨
    console.log(evt.viewId, evt.width, evt.height);
  }}
/>`}</pre>
      </div>
    </div>
  );
}

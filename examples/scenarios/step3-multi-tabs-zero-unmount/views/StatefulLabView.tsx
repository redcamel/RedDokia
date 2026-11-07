import React, { useEffect, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function StatefulLabView({
  viewId,
  groupId,
  params
}: RedDokiaViewRenderProps) {
  const [ticks, setTicks] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [note, setNote] = useState(
    '이 텍스트를 수정한 뒤 탭을 드래그하여 아래쪽이나 왼쪽으로 분할 드롭해 보세요!'
  );
  const [mountTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => setTicks(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const label = (params?.label as string) || viewId;

  return (
    <div className="p-5 h-full flex flex-col justify-between bg-[#16181D] text-xs">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
            ZERO-UNMOUNT VERIFIED · 최초 마운트: {mountTime}
          </span>
          <span className="font-mono text-[11px] text-[#868A91]">
            현재 호스트 그룹: <strong className="text-white">{groupId}</strong>
          </span>
        </div>

        <h3 className="text-base font-bold text-white">{label}</h3>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-[#25262A] border border-[#393B40]">
            <div className="text-[11px] text-[#868A91]">연속 가동 시간 (초)</div>
            <div className="text-2xl font-mono font-black text-[#00CDD7] mt-1">
              {ticks}s
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#25262A] border border-[#393B40] flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[#868A91]">로컬 카운터 상태</div>
              <div className="text-2xl font-mono font-black text-amber-300 mt-1">
                {clicks}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setClicks(c => c + 1)}
              className="px-3 py-1.5 rounded-lg bg-[#3574F0] hover:bg-[#3574F0]/90 text-white font-semibold"
            >
              +1 증가
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] text-[#868A91] block">
            로컬 React input 상태 (탭 이동 후에도 유지됨):
          </label>
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#0F1115] border border-[#393B40] text-white focus:outline-none focus:border-[#00CDD7]"
          />
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#25262A]/60 border border-[#393B40] text-[11px] text-[#A8ADBD]">
        팁: 상단 탭 헤더를 잡고 그룹 하단/우측으로 드래그하여 새 분할 그룹으로 떼어내도 위 스톱워치(<code className="text-cyan-300">{ticks}s</code>)와 카운터는 0으로 리셋되지 않습니다.
      </div>
    </div>
  );
}

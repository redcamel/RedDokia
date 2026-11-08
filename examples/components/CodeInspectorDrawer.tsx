import React, { useState } from 'react';
import { Check, Code2, Copy, FileCode2, X } from 'lucide-react';

export interface StepSourceFiles {
  layoutTs: string;
  viewsTsx: string;
  indexTsx: string;
}

export interface CodeInspectorDrawerProps {
  open: boolean;
  onClose: () => void;
  stepTitle: string;
  atomicFeature: string;
  files: StepSourceFiles;
}

type FileTabKey = 'layout.ts' | 'views.tsx' | 'index.tsx';

export const CodeInspectorDrawer: React.FC<CodeInspectorDrawerProps> = ({
  open,
  onClose,
  stepTitle,
  atomicFeature,
  files
}) => {
  const [activeTab, setActiveTab] = useState<FileTabKey>('layout.ts');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const currentCode =
    activeTab === 'layout.ts'
      ? files.layoutTs
      : activeTab === 'views.tsx'
        ? files.viewsTsx
        : files.indexTsx;

  const lineCount = currentCode.trim().split('\n').length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="w-[460px] max-w-[45vw] h-full bg-[#101217] border-l border-[#262930] flex flex-col shrink-0 z-30 shadow-2xl">
      {/* Header */}
      <div className="h-10 px-3.5 bg-[#15171D] border-b border-[#262930] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Code2 className="w-3.5 h-3.5 text-[#00CDD7] shrink-0" />
          <div className="truncate flex items-center gap-2">
            <span className="text-[12.5px] font-semibold text-[#F1F3F7] truncate">
              {stepTitle}
            </span>
            <span className="text-[11px] font-mono text-[#00CDD7] truncate">
              {atomicFeature}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          title="코드 인스펙터 닫기"
          className="w-6 h-6 rounded-[5px] flex items-center justify-center hover:bg-[#262932] text-[#8E939E] hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* File Tabs & Copy Button */}
      <div className="h-9 px-3 bg-[#12141A] border-b border-[#262930] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1 p-0.5 rounded-[7px] bg-[#181B22] border border-[#262930]">
          {(['layout.ts', 'views.tsx', 'index.tsx'] as FileTabKey[]).map(tab => {
            const isTabActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`h-6 px-2 rounded-[5px] text-[11.5px] font-mono flex items-center gap-1.5 transition-all ${
                  isTabActive
                    ? 'bg-[#3574F0] text-white font-semibold shadow-xs'
                    : 'text-[#8E939E] hover:text-[#E6E8EC]'
                }`}
              >
                <FileCode2 className="w-3 h-3" />
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono tabular-nums text-[#707580]">
            {lineCount}L
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className={`h-6 px-2 rounded-[5px] text-[11.5px] font-medium flex items-center gap-1 border transition-all ${
              copied
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                : 'bg-[#181B22] hover:bg-[#232731] border-[#2B2E37] text-[#DFE1E5]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Source Code Content */}
      <div className="flex-1 min-h-0 overflow-auto p-3.5 font-mono text-[12px] leading-[1.65] bg-[#0B0C0F] text-[#E3E6ED] select-text">
        <pre className="whitespace-pre overflow-x-auto">
          <code>{currentCode.trim()}</code>
        </pre>
      </div>
    </div>
  );
};

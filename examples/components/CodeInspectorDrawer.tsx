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
    <div className="w-[480px] max-w-[45vw] h-full bg-[#111317] border-l border-[#2B2D30] flex flex-col shrink-0 z-30 shadow-2xl">
      {/* Header */}
      <div className="h-11 px-4 bg-[#181A1F] border-b border-[#2B2D30] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Code2 className="w-4 h-4 text-[#00CDD7] shrink-0" />
          <div className="truncate">
            <span className="text-[13.5px] font-bold text-[#DFE1E5]">
              {stepTitle}
            </span>
            <span className="ml-2 text-[11.5px] font-mono text-[#00CDD7]">
              ({atomicFeature})
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          title="코드 인스펙터 닫기"
          className="p-1 rounded hover:bg-[#2B2D30] text-[#868A91] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* File Tabs & Copy Button */}
      <div className="h-10 px-3.5 bg-[#14161B] border-b border-[#2B2D30] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5">
          {(['layout.ts', 'views.tsx', 'index.tsx'] as FileTabKey[]).map(tab => {
            const isTabActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-2.5 py-1 rounded-md text-[12px] font-mono flex items-center gap-1.5 transition-all ${
                  isTabActive
                    ? 'bg-[#3574F0] text-white font-semibold shadow-sm'
                    : 'text-[#868A91] hover:text-[#DFE1E5] hover:bg-[#2B2D30]/60'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-[11.5px] font-mono text-[#6F737A]">
            {lineCount} lines
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className={`px-2.5 py-1 rounded-md text-[12px] font-medium flex items-center gap-1.5 border transition-all ${
              copied
                ? 'bg-[#57965C]/20 border-[#57965C] text-[#73C991]'
                : 'bg-[#1E1F22] hover:bg-[#2B2D30] border-[#393B40] text-[#DFE1E5]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Source Code Content */}
      <div className="flex-1 min-h-0 overflow-auto p-4 font-mono text-[12.5px] leading-[1.65] bg-[#0B0C0F] text-[#DFE1E5] select-text">
        <pre className="whitespace-pre overflow-x-auto">
          <code>{currentCode.trim()}</code>
        </pre>
      </div>
    </div>
  );
};

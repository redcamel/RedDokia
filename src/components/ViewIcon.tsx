import React from 'react';
import {
  Box,
  Code2,
  Cpu,
  FileCode,
  FolderTree,
  Frame,
  GitBranch,
  Globe,
  Layout,
  ListTree,
  Sparkles,
  Terminal
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FolderTree,
  GitBranch,
  ListTree,
  FileCode,
  Code2,
  Globe,
  Frame,
  Terminal,
  Cpu,
  Sparkles,
  Box,
  Layout
};

export interface ViewIconProps {
  name?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  className?: string;
}

export function ViewIcon({ name, className = 'w-4 h-4' }: ViewIconProps) {
  if (!name) {
    return <Layout className={className} />;
  }
  if (typeof name === 'string') {
    const Comp = ICON_MAP[name] || Layout;
    return <Comp className={className} />;
  }
  if (React.isValidElement(name)) {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        {name}
      </span>
    );
  }
  if (
    typeof name === 'function' ||
    (typeof name === 'object' && name !== null && '$$typeof' in name)
  ) {
    const CustomIcon = name as React.ComponentType<{ className?: string }>;
    return <CustomIcon className={className} />;
  }
  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      {name as React.ReactNode}
    </span>
  );
}

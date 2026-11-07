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
  name?: string | React.ReactNode;
  className?: string;
}

export function ViewIcon({ name, className = 'w-4 h-4' }: ViewIconProps) {
  if (name && typeof name !== 'string') {
    return <span className={`inline-flex items-center justify-center ${className}`}>{name}</span>;
  }
  const Comp = (typeof name === 'string' && ICON_MAP[name]) || Layout;
  return <Comp className={className} />;
}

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

/**
 * 전달된 아이콘 값이 유효한 문자열 식별자, React 엘리먼트, 함수형 컴포넌트,
 * 또는 React 특수 컴포넌트 객체(`forwardRef`, `memo` 등 `$$typeof: symbol`)인지 검증합니다.
 * JSON 직렬화/역직렬화로 손상된 빈 객체(`{}`) 등을 걸러냅니다.
 */
export function isValidViewIconValue(name: unknown): boolean {
  if (!name) return false;
  if (typeof name === 'string') return name.trim().length > 0;
  if ( typeof name === 'function') return true;
  if (React.isValidElement(name)) return true;
  if (
    typeof name === 'object' &&
    name !== null &&
    '$$typeof' in name &&
    typeof (name as { $$typeof?: unknown }).$$typeof === 'symbol'
  ) {
    return true;
  }
  return false;
}

export function ViewIcon({ name, className = 'rd-icon-md' }: ViewIconProps) {
  if (!name || !isValidViewIconValue(name)) {
    return <Layout className={className} />;
  }
  if (typeof name === 'string') {
    const Comp = ICON_MAP[name] || Layout;
    return <Comp className={className} />;
  }
  if (React.isValidElement(name)) {
    return (
      <span className={`rd-icon-wrap ${className}`}>
        {name}
      </span>
    );
  }
  if (
    typeof name === 'function' ||
    (typeof name === 'object' &&
      name !== null &&
      '$$typeof' in name &&
      typeof (name as { $$typeof?: unknown }).$$typeof === 'symbol')
  ) {
    const CustomIcon = name as React.ComponentType<{ className?: string }>;
    return <CustomIcon className={className} />;
  }
  return <Layout className={className} />;
}

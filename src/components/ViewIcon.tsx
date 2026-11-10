import React from 'react';
import {
  Activity,
  AlertCircle,
  AppWindow,
  BarChart2,
  Bell,
  BookOpen,
  Bot,
  Box,
  Bug,
  CheckCircle2,
  Clock,
  Code2,
  Columns,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCode,
  FileText,
  Filter,
  Flame,
  FolderTree,
  Frame,
  Gauge,
  GitBranch,
  Globe,
  History,
  Image,
  Layers,
  Layout,
  ListTree,
  Lock,
  Maximize2,
  MessageSquare,
  Monitor,
  Package,
  Palette,
  PanelBottom,
  PanelLeft,
  PanelRight,
  Play,
  Puzzle,
  Redo2,
  RotateCcw,
  Rows,
  Search,
  Server,
  Settings,
  Shield,
  Sliders,
  Sparkles,
  Table,
  Terminal,
  Undo2,
  Wand2,
  Wrench,
  Zap
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  AlertCircle,
  AppWindow,
  BarChart2,
  Bell,
  BookOpen,
  Bot,
  Box,
  Bug,
  CheckCircle2,
  Clock,
  Code2,
  Columns,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCode,
  FileText,
  Filter,
  Flame,
  FolderTree,
  Frame,
  Gauge,
  GitBranch,
  Globe,
  History,
  Image,
  Layers,
  Layout,
  ListTree,
  Lock,
  Maximize2,
  MessageSquare,
  Monitor,
  Package,
  Palette,
  PanelBottom,
  PanelLeft,
  PanelRight,
  Play,
  Puzzle,
  Redo2,
  RotateCcw,
  Rows,
  Search,
  Server,
  Settings,
  Shield,
  Sliders,
  Sparkles,
  Table,
  Terminal,
  Undo2,
  Wand2,
  Wrench,
  Zap
};

/**
 * Props for the {@link ViewIcon} component.
 * @ko {@link ViewIcon} 컴포넌트에 전달되는 속성 인터페이스입니다.
 */
export interface ViewIconProps {
  /**
   * Built-in Lucide icon name, custom React element, or React icon component type.
   * @ko 내장 Lucide 아이콘 이름 문자열, 커스텀 React 엘리먼트 또는 React 아이콘 컴포넌트 타입입니다.
   */
  name?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  /**
   * CSS class name applied to the rendered icon element.
   * @ko 렌더링되는 아이콘 엘리먼트에 적용할 CSS 클래스명입니다.
   */
  className?: string;
}

/**
 * Checks whether an arbitrary icon prop value can be rendered as a valid view icon.
 * @ko 전달된 아이콘 값이 유효한 뷰 아이콘으로 렌더링 가능한지 검사합니다.
 *
 * @param name - Candidate icon value (string key, React element, function component, or `forwardRef`/`memo` descriptor).
 * @ko @param name - 검사할 아이콘 후보 값(문자열 키, React 엘리먼트, 함수형 컴포넌트 또는 `forwardRef`/`memo` 객체)입니다.
 * @returns `true` if `name` is a non-empty icon key, valid React element, or renderable component type.
 * @ko @returns 비어 있지 않은 아이콘 키이거나 유효한 React 엘리먼트·컴포넌트 타입이면 `true`를 반환합니다.
 */
export function isValidViewIconValue(name: unknown): boolean {
  if (!name) return false;
  if (typeof name === 'string') return name.trim().length > 0;
  if (typeof name === 'function') return true;
  if (React.isValidElement(name)) return true;
  // Support React.forwardRef / React.memo exotic component objects.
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

/**
 * Resolves and renders a view or command icon from a built-in Lucide icon name, React element, or custom component.
 * @ko 내장 Lucide 아이콘 이름, React 엘리먼트 또는 커스텀 컴포넌트를 해석하여 아이콘으로 렌더링하는 컴포넌트입니다.
 *
 * @remarks
 * Falls back to the default `Layout` icon whenever `name` is omitted or does not match a registered icon key.
 * @ko @remarks
 * `name`이 생략되었거나 등록되지 않은 문자열 키인 경우 기본 `Layout` 아이콘으로 안전하게 대체 렌더링합니다.
 *
 * @param props - Icon descriptor and optional sizing/theming CSS class.
 * @ko @param props - 아이콘 식별 값과 선택적 크기·테마 CSS 클래스 속성입니다.
 * @returns Rendered icon React element.
 * @ko @returns 렌더링된 아이콘 React 엘리먼트를 반환합니다.
 */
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

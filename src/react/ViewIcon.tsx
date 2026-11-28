import React from 'react';
import {
  isImageUrlIconString,
  isInlineSvgIconString,
  REDDOKIA_SVG_ICONS,
} from '../core/icons/svgRegistry';
import type { RedDokiaIconValue } from '../core/types';

/**
 * Props for the {@link ViewIcon} component.
 *
 * @ko {@link ViewIcon} 컴포넌트의 속성 인터페이스입니다.
 */
interface ViewIconProps {
  name?: RedDokiaIconValue | React.ReactNode | string | null;
  className?: string;
}

// Checks whether a non-primitive value is a React forwardRef or memo component.
function isReactComponentObject(
  val: unknown
): val is React.ComponentType<{ className?: string }> {
  if (typeof val !== 'object' || val === null) return false;
  if (React.isValidElement(val)) return false;
  const candidate = val as { $$typeof?: symbol };
  return Boolean(candidate.$$typeof);
}

/**
 * Renders a view icon from a built-in `REDDOKIA_SVG_ICONS` name, image URL, inline SVG string, React component, or `ReactNode`.
 *
 * @ko 내장 아이콘 이름(`REDDOKIA_SVG_ICONS`), 이미지 URL, 인라인 SVG 문자열, React 아이콘 컴포넌트 또는 `ReactNode`를 아이콘으로 렌더링합니다.
 */
export const ViewIcon: React.FC<ViewIconProps> = ({
  name,
  className = 'rd-view-svg-icon',
}) => {
  if (name === null || name === undefined || name === false || name === true) {
    return null;
  }

  if (typeof name === 'string') {
    const trimmed = name.trim();
    const nodes = REDDOKIA_SVG_ICONS[trimmed];
    if (nodes) {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          {nodes.map(([tag, attrs], idx) =>
            React.createElement(tag, { ...attrs, key: idx })
          )}
        </svg>
      );
    }
    if (isImageUrlIconString(trimmed)) {
      return (
        <img
          src={trimmed}
          alt=""
          draggable={false}
          aria-hidden="true"
          className={className}
        />
      );
    }
    if (isInlineSvgIconString(trimmed)) {
      const cleanSvg = trimmed
        .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
        .replace(/\son[a-z]+\s*=\s*(['"]).*?\1/gi, '');
      return (
        <span
          className={`rd-icon-wrap ${className}`}
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: cleanSvg }}
        />
      );
    }
    return <span className={className} aria-hidden="true" />;
  }

  if (typeof name === 'function') {
    const CustomIcon = name as React.ComponentType<{ className?: string }>;
    return <CustomIcon className={className} />;
  }

  if (isReactComponentObject(name)) {
    const CustomForwardIcon = name;
    return <CustomForwardIcon className={className} />;
  }

  if (React.isValidElement<{ className?: string }>(name)) {
    const existingClass = name.props.className;
    const mergedClass = existingClass ? `${existingClass} ${className}` : className;
    return React.cloneElement(name, { className: mergedClass });
  }

  return <span className={className} aria-hidden="true" />;
};

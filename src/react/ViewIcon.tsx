import React from 'react';
import {
  isImageUrlIconString,
  isInlineSvgIconString,
  REDDOKIA_SVG_ICONS,
} from '../core/icons/svgRegistry';
import type { RedDokiaIconValue } from '../core/types';

/**
 * Props for the {@link ViewIcon} component.
 * @ko {@link ViewIcon} 컴포넌트의 속성 인터페이스입니다.
 */
interface ViewIconProps {
  name?: RedDokiaIconValue | React.ReactNode | string | null;
  className?: string;
}

/**
 * Checks if a non-primitive object is a React forwardRef / memo component (such as custom icon components).
 */
function isReactComponentObject(
  val: unknown
): val is React.ComponentType<{ className?: string }> {
  if (typeof val !== 'object' || val === null) return false;
  if (React.isValidElement(val)) return false;
  const candidate = val as { $$typeof?: symbol };
  return Boolean(candidate.$$typeof);
}

/**
 * Renders a view icon from a built-in icon name, React component, or custom ReactNode.
 * Uses the zero-dependency internal `REDDOKIA_SVG_ICONS` registry for built-in string icon names.
 *
 * @ko 내장 아이콘 이름(`REDDOKIA_SVG_ICONS`), 커스텀 React 아이콘 컴포넌트, 또는 `ReactNode`를 받아 아이콘을 렌더링합니다.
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

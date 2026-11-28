/**
 * Zero-dependency built-in SVG stroke icon registry and DOM factory for RedDokia.
 *
 * @ko 외부 아이콘 패키지 의존성 없이 RedDokia 워크벤치 크롬 및 뷰 탭에서 사용하는 내장 SVG 스트로크 아이콘 레지스트리 및 DOM 생성 유틸리티입니다.
 */

/**
 * Single SVG child primitive tuple `[tagName, attributes]`.
 *
 * @ko 단일 SVG 자식 프리미티브 튜플 `[태그명, 속성_레코드]` 타입입니다.
 */
type RedDokiaSvgChildNode = readonly [tag: string, attrs: Readonly<Record<string, string>>];

/**
 * Strongly-typed constant map of all built-in RedDokia SVG icon names.
 * Use `RedDokiaIcons.FolderTree`, `RedDokiaIcons.Terminal`, etc. in `views` and context menus for full IDE autocomplete and type safety.
 *
 * @ko RedDokia에 내장된 전체 SVG 아이콘 이름 상수 객체입니다. `views` 및 컨텍스트 메뉴 등에서 `RedDokiaIcons.FolderTree`, `RedDokiaIcons.Terminal` 형태로 사용하면 IDE 자동완성과 타입 안전성을 보장받을 수 있습니다.
 */
export const RedDokiaIcons = {
  Activity: 'Activity',
  AlertCircle: 'AlertCircle',
  AppWindow: 'AppWindow',
  ArrowRightToLine: 'ArrowRightToLine',
  Box: 'Box',
  Check: 'Check',
  CheckCircle2: 'CheckCircle2',
  ChevronDown: 'ChevronDown',
  ChevronRight: 'ChevronRight',
  ChevronUp: 'ChevronUp',
  Code2: 'Code2',
  Columns: 'Columns',
  Compass: 'Compass',
  Database: 'Database',
  EdgeSlotBottomLeft: 'EdgeSlotBottomLeft',
  EdgeSlotBottomRight: 'EdgeSlotBottomRight',
  EdgeSlotLeftBottom: 'EdgeSlotLeftBottom',
  EdgeSlotLeftTop: 'EdgeSlotLeftTop',
  EdgeSlotRightBottom: 'EdgeSlotRightBottom',
  EdgeSlotRightTop: 'EdgeSlotRightTop',
  ExternalLink: 'ExternalLink',
  FileCode: 'FileCode',
  FileText: 'FileText',
  Flame: 'Flame',
  FolderTree: 'FolderTree',
  Frame: 'Frame',
  GitBranch: 'GitBranch',
  Layers: 'Layers',
  Layout: 'Layout',
  ListTree: 'ListTree',
  Lock: 'Lock',
  Maximize2: 'Maximize2',
  Minimize2: 'Minimize2',
  Minus: 'Minus',
  Monitor: 'Monitor',
  Palette: 'Palette',
  Pin: 'Pin',
  PinOff: 'PinOff',
  RotateCcw: 'RotateCcw',
  Rows: 'Rows',
  Search: 'Search',
  Shield: 'Shield',
  Sliders: 'Sliders',
  Sparkles: 'Sparkles',
  Terminal: 'Terminal',
  Trash2: 'Trash2',
  Unlock: 'Unlock',
  X: 'X',
  XCircle: 'XCircle',
} as const;

/**
 * Union type of all built-in RedDokia SVG icon names (`keyof typeof RedDokiaIcons`).
 *
 * @ko RedDokia에 내장된 모든 SVG 아이콘 이름의 유니온 타입입니다.
 */
export type RedDokiaIconName =
  (typeof RedDokiaIcons)[keyof typeof RedDokiaIcons];

/**
 * Complete built-in SVG icon geometry dictionary (49 curated workbench & chrome icons).
 *
 * @ko 49종 내장 SVG 아이콘(워크벤치 크롬 및 기본 뷰 아이콘)의 벡터 지오메트리 사전입니다.
 */
export const REDDOKIA_SVG_ICONS: Readonly<Record<string, readonly RedDokiaSvgChildNode[]>> = {
  "Activity": [
    [
      "path",
      {
        "d": "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
      }
    ]
  ],
  "AlertCircle": [
    [
      "circle",
      {
        "cx": "12",
        "cy": "12",
        "r": "10"
      }
    ],
    [
      "line",
      {
        "x1": "12",
        "x2": "12",
        "y1": "8",
        "y2": "12"
      }
    ],
    [
      "line",
      {
        "x1": "12",
        "x2": "12.01",
        "y1": "16",
        "y2": "16"
      }
    ]
  ],
  "AppWindow": [
    [
      "rect",
      {
        "x": "2",
        "y": "4",
        "width": "20",
        "height": "16",
        "rx": "2"
      }
    ],
    [
      "path",
      {
        "d": "M10 4v4"
      }
    ],
    [
      "path",
      {
        "d": "M2 8h20"
      }
    ],
    [
      "path",
      {
        "d": "M6 4v4"
      }
    ]
  ],
  "ArrowRightToLine": [
    [
      "path",
      {
        "d": "M17 12H3"
      }
    ],
    [
      "path",
      {
        "d": "m11 18 6-6-6-6"
      }
    ],
    [
      "path",
      {
        "d": "M21 5v14"
      }
    ]
  ],
  "Box": [
    [
      "path",
      {
        "d": "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
      }
    ],
    [
      "path",
      {
        "d": "m3.3 7 8.7 5 8.7-5"
      }
    ],
    [
      "path",
      {
        "d": "M12 22V12"
      }
    ]
  ],
  "Check": [
    [
      "path",
      {
        "d": "M20 6 9 17l-5-5"
      }
    ]
  ],
  "CheckCircle2": [
    [
      "circle",
      {
        "cx": "12",
        "cy": "12",
        "r": "10"
      }
    ],
    [
      "path",
      {
        "d": "m16 9-5.5 5.5L8 12"
      }
    ]
  ],
  "ChevronDown": [
    [
      "path",
      {
        "d": "m6 9 6 6 6-6"
      }
    ]
  ],
  "ChevronRight": [
    [
      "path",
      {
        "d": "m9 18 6-6-6-6"
      }
    ]
  ],
  "ChevronUp": [
    [
      "path",
      {
        "d": "m18 15-6-6-6 6"
      }
    ]
  ],
  "Code2": [
    [
      "path",
      {
        "d": "m18 16 4-4-4-4"
      }
    ],
    [
      "path",
      {
        "d": "m6 8-4 4 4 4"
      }
    ],
    [
      "path",
      {
        "d": "m14.5 4-5 16"
      }
    ]
  ],
  "Columns": [
    [
      "rect",
      {
        "width": "18",
        "height": "18",
        "x": "3",
        "y": "3",
        "rx": "2"
      }
    ],
    [
      "path",
      {
        "d": "M12 3v18"
      }
    ]
  ],
  "Compass": [
    [
      "circle",
      {
        "cx": "12",
        "cy": "12",
        "r": "10"
      }
    ],
    [
      "path",
      {
        "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
      }
    ]
  ],
  "Database": [
    [
      "ellipse",
      {
        "cx": "12",
        "cy": "5",
        "rx": "9",
        "ry": "3"
      }
    ],
    [
      "path",
      {
        "d": "M3 5V19A9 3 0 0 0 21 19V5"
      }
    ],
    [
      "path",
      {
        "d": "M3 12A9 3 0 0 0 21 12"
      }
    ]
  ],
  "EdgeSlotLeftTop": [
    ["rect", { "x": "3", "y": "3", "width": "18", "height": "18", "rx": "3" }],
    ["rect", { "x": "5.5", "y": "5.5", "width": "5", "height": "7.5", "rx": "1", "fill": "currentColor", "stroke": "none" }]
  ],
  "EdgeSlotLeftBottom": [
    ["rect", { "x": "3", "y": "3", "width": "18", "height": "18", "rx": "3" }],
    ["rect", { "x": "5.5", "y": "11", "width": "5", "height": "7.5", "rx": "1", "fill": "currentColor", "stroke": "none" }]
  ],
  "EdgeSlotBottomLeft": [
    ["rect", { "x": "3", "y": "3", "width": "18", "height": "18", "rx": "3" }],
    ["rect", { "x": "5.5", "y": "13.5", "width": "7.5", "height": "5", "rx": "1", "fill": "currentColor", "stroke": "none" }]
  ],
  "EdgeSlotBottomRight": [
    ["rect", { "x": "3", "y": "3", "width": "18", "height": "18", "rx": "3" }],
    ["rect", { "x": "11", "y": "13.5", "width": "7.5", "height": "5", "rx": "1", "fill": "currentColor", "stroke": "none" }]
  ],
  "EdgeSlotRightBottom": [
    ["rect", { "x": "3", "y": "3", "width": "18", "height": "18", "rx": "3" }],
    ["rect", { "x": "13.5", "y": "11", "width": "5", "height": "7.5", "rx": "1", "fill": "currentColor", "stroke": "none" }]
  ],
  "EdgeSlotRightTop": [
    ["rect", { "x": "3", "y": "3", "width": "18", "height": "18", "rx": "3" }],
    ["rect", { "x": "13.5", "y": "5.5", "width": "5", "height": "7.5", "rx": "1", "fill": "currentColor", "stroke": "none" }]
  ],
  "ExternalLink": [
    [
      "path",
      {
        "d": "M15 3h6v6"
      }
    ],
    [
      "path",
      {
        "d": "M10 14 21 3"
      }
    ],
    [
      "path",
      {
        "d": "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
      }
    ]
  ],
  "FileCode": [
    [
      "path",
      {
        "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
      }
    ],
    [
      "path",
      {
        "d": "M14 2v5a1 1 0 0 0 1 1h5"
      }
    ],
    [
      "path",
      {
        "d": "M10 12.5 8 15l2 2.5"
      }
    ],
    [
      "path",
      {
        "d": "m14 12.5 2 2.5-2 2.5"
      }
    ]
  ],
  "FileText": [
    [
      "path",
      {
        "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
      }
    ],
    [
      "path",
      {
        "d": "M14 2v5a1 1 0 0 0 1 1h5"
      }
    ],
    [
      "path",
      {
        "d": "M10 9H8"
      }
    ],
    [
      "path",
      {
        "d": "M16 13H8"
      }
    ],
    [
      "path",
      {
        "d": "M16 17H8"
      }
    ]
  ],
  "Flame": [
    [
      "path",
      {
        "d": "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
      }
    ]
  ],
  "FolderTree": [
    [
      "path",
      {
        "d": "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"
      }
    ],
    [
      "path",
      {
        "d": "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"
      }
    ],
    [
      "path",
      {
        "d": "M3 5a2 2 0 0 0 2 2h3"
      }
    ],
    [
      "path",
      {
        "d": "M3 3v13a2 2 0 0 0 2 2h3"
      }
    ]
  ],
  "Frame": [
    [
      "line",
      {
        "x1": "22",
        "x2": "2",
        "y1": "6",
        "y2": "6"
      }
    ],
    [
      "line",
      {
        "x1": "22",
        "x2": "2",
        "y1": "18",
        "y2": "18"
      }
    ],
    [
      "line",
      {
        "x1": "6",
        "x2": "6",
        "y1": "2",
        "y2": "22"
      }
    ],
    [
      "line",
      {
        "x1": "18",
        "x2": "18",
        "y1": "2",
        "y2": "22"
      }
    ]
  ],
  "GitBranch": [
    [
      "path",
      {
        "d": "M15 6a9 9 0 0 0-9 9V3"
      }
    ],
    [
      "circle",
      {
        "cx": "18",
        "cy": "6",
        "r": "3"
      }
    ],
    [
      "circle",
      {
        "cx": "6",
        "cy": "18",
        "r": "3"
      }
    ]
  ],
  "Layers": [
    [
      "path",
      {
        "d": "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
      }
    ],
    [
      "path",
      {
        "d": "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
      }
    ],
    [
      "path",
      {
        "d": "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
      }
    ]
  ],
  "Layout": [
    [
      "rect",
      {
        "width": "18",
        "height": "18",
        "x": "3",
        "y": "3",
        "rx": "2"
      }
    ],
    [
      "path",
      {
        "d": "M3 9h18"
      }
    ],
    [
      "path",
      {
        "d": "M9 21V9"
      }
    ]
  ],
  "ListTree": [
    [
      "path",
      {
        "d": "M8 5h13"
      }
    ],
    [
      "path",
      {
        "d": "M13 12h8"
      }
    ],
    [
      "path",
      {
        "d": "M13 19h8"
      }
    ],
    [
      "path",
      {
        "d": "M3 10a2 2 0 0 0 2 2h3"
      }
    ],
    [
      "path",
      {
        "d": "M3 5v12a2 2 0 0 0 2 2h3"
      }
    ]
  ],
  "Lock": [
    [
      "rect",
      {
        "width": "18",
        "height": "11",
        "x": "3",
        "y": "11",
        "rx": "2",
        "ry": "2"
      }
    ],
    [
      "path",
      {
        "d": "M7 11V7a5 5 0 0 1 10 0v4"
      }
    ]
  ],
  "Maximize2": [
    [
      "path",
      {
        "d": "M15 3h6v6"
      }
    ],
    [
      "path",
      {
        "d": "m21 3-7 7"
      }
    ],
    [
      "path",
      {
        "d": "m3 21 7-7"
      }
    ],
    [
      "path",
      {
        "d": "M9 21H3v-6"
      }
    ]
  ],
  "Minimize2": [
    [
      "path",
      {
        "d": "m14 10 7-7"
      }
    ],
    [
      "path",
      {
        "d": "M20 10h-6V4"
      }
    ],
    [
      "path",
      {
        "d": "m3 21 7-7"
      }
    ],
    [
      "path",
      {
        "d": "M4 14h6v6"
      }
    ]
  ],
  "Minus": [
    [
      "path",
      {
        "d": "M5 12h14"
      }
    ]
  ],
  "Monitor": [
    [
      "rect",
      {
        "width": "20",
        "height": "14",
        "x": "2",
        "y": "3",
        "rx": "2"
      }
    ],
    [
      "line",
      {
        "x1": "8",
        "x2": "16",
        "y1": "21",
        "y2": "21"
      }
    ],
    [
      "line",
      {
        "x1": "12",
        "x2": "12",
        "y1": "17",
        "y2": "21"
      }
    ]
  ],
  "Palette": [
    [
      "path",
      {
        "d": "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
      }
    ],
    [
      "circle",
      {
        "cx": "13.5",
        "cy": "6.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ],
    [
      "circle",
      {
        "cx": "17.5",
        "cy": "10.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ],
    [
      "circle",
      {
        "cx": "6.5",
        "cy": "12.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ],
    [
      "circle",
      {
        "cx": "8.5",
        "cy": "7.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ]
  ],
  "Pin": [
    [
      "path",
      {
        "d": "M12 17v5"
      }
    ],
    [
      "path",
      {
        "d": "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"
      }
    ]
  ],
  "PinOff": [
    [
      "path",
      {
        "d": "M12 17v5"
      }
    ],
    [
      "path",
      {
        "d": "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"
      }
    ],
    [
      "path",
      {
        "d": "m2 2 20 20"
      }
    ],
    [
      "path",
      {
        "d": "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"
      }
    ]
  ],
  "RotateCcw": [
    [
      "path",
      {
        "d": "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
      }
    ],
    [
      "path",
      {
        "d": "M3 3v5h5"
      }
    ]
  ],
  "Rows": [
    [
      "rect",
      {
        "width": "18",
        "height": "18",
        "x": "3",
        "y": "3",
        "rx": "2"
      }
    ],
    [
      "path",
      {
        "d": "M3 12h18"
      }
    ]
  ],
  "Search": [
    [
      "path",
      {
        "d": "m21 21-4.34-4.34"
      }
    ],
    [
      "circle",
      {
        "cx": "11",
        "cy": "11",
        "r": "8"
      }
    ]
  ],
  "Shield": [
    [
      "path",
      {
        "d": "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
      }
    ]
  ],
  "Sliders": [
    [
      "path",
      {
        "d": "M10 8h4"
      }
    ],
    [
      "path",
      {
        "d": "M12 21v-9"
      }
    ],
    [
      "path",
      {
        "d": "M12 8V3"
      }
    ],
    [
      "path",
      {
        "d": "M17 16h4"
      }
    ],
    [
      "path",
      {
        "d": "M19 12V3"
      }
    ],
    [
      "path",
      {
        "d": "M19 21v-5"
      }
    ],
    [
      "path",
      {
        "d": "M3 14h4"
      }
    ],
    [
      "path",
      {
        "d": "M5 10V3"
      }
    ],
    [
      "path",
      {
        "d": "M5 21v-7"
      }
    ]
  ],
  "Sparkles": [
    [
      "path",
      {
        "d": "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
      }
    ],
    [
      "path",
      {
        "d": "M20 2v4"
      }
    ],
    [
      "path",
      {
        "d": "M22 4h-4"
      }
    ],
    [
      "circle",
      {
        "cx": "4",
        "cy": "20",
        "r": "2"
      }
    ]
  ],
  "Terminal": [
    [
      "path",
      {
        "d": "M12 19h8"
      }
    ],
    [
      "path",
      {
        "d": "m4 17 6-6-6-6"
      }
    ]
  ],
  "Trash2": [
    [
      "path",
      {
        "d": "M10 11v6"
      }
    ],
    [
      "path",
      {
        "d": "M14 11v6"
      }
    ],
    [
      "path",
      {
        "d": "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"
      }
    ],
    [
      "path",
      {
        "d": "M3 6h18"
      }
    ],
    [
      "path",
      {
        "d": "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
      }
    ]
  ],
  "Unlock": [
    [
      "rect",
      {
        "width": "18",
        "height": "11",
        "x": "3",
        "y": "11",
        "rx": "2",
        "ry": "2"
      }
    ],
    [
      "path",
      {
        "d": "M7 11V7a5 5 0 0 1 9.9-1"
      }
    ]
  ],
  "X": [
    [
      "path",
      {
        "d": "M18 6 6 18"
      }
    ],
    [
      "path",
      {
        "d": "m6 6 12 12"
      }
    ]
  ],
  "XCircle": [
    [
      "circle",
      {
        "cx": "12",
        "cy": "12",
        "r": "10"
      }
    ],
    [
      "path",
      {
        "d": "m15 9-6 6"
      }
    ],
    [
      "path",
      {
        "d": "m9 9 6 6"
      }
    ]
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Official built-in RedDokia brand favicon SVG markup used in default empty-contents state.
 * @ko 기본 빈 작업 영역(`emptyContents` 미지정 시)에 표시되는 RedDokia 공식 파비콘 SVG 마크업입니다.
 */
export const REDDOKIA_FAVICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="rd-dock" x1="2" y1="8" x2="60" y2="62" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#4A608A"/><stop offset="100%" stop-color="#2D3C59"/></linearGradient><linearGradient id="rd-portal" x1="26" y1="2" x2="62" y2="38" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FF4747"/><stop offset="100%" stop-color="#FD9466"/></linearGradient></defs><path d="M2 17C2 12.0294 6.02944 8 11 8H32V30C32 32.7614 34.2386 35 37 35H60V53C60 57.9706 55.9706 62 51 62H11C6.02944 62 2 57.9706 2 53V17Z" fill="url(#rd-dock)" stroke="#647EB0" stroke-width="3"/><path d="M13 42V51H22" stroke="#CBD5E1" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="23" y="5" width="38" height="38" rx="10.5" fill="#090C14" fill-opacity="0.5"/><rect x="26" y="2" width="36" height="36" rx="9.5" fill="url(#rd-portal)"/><rect x="27" y="3" width="34" height="34" rx="8.5" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="2"/><rect x="33.5" y="9.5" width="15.5" height="5" rx="2.5" fill="#FFFFFF" fill-opacity="0.95"/></svg>';

const IMAGE_PATH_EXT_RE = /\.(?:svg|png|webp|jpe?g|gif|avif|ico)(?:[?#].*)?$/i;

/**
 * Checks whether a string looks like an external/relative image or SVG file path / URL / Data URI.
 *
 * @ko 문자열이 이미지 또는 SVG 파일 경로(`/icon.svg`, `./a.png`, `https://...`, `data:image/...`)인지 판별합니다.
 */
export function isImageUrlIconString(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('blob:')
  ) {
    return true;
  }
  return IMAGE_PATH_EXT_RE.test(trimmed);
}

/**
 * Checks whether a string is raw inline `<svg>...</svg>` markup.
 *
 * @ko 문자열이 인라인 `<svg>...</svg>` 마크업인지 판별합니다.
 */
export function isInlineSvgIconString(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.startsWith('<svg') &&
    trimmed.toLowerCase().endsWith('</svg>')
  );
}

/**
 * Checks whether a given value is a valid built-in icon name, SVG/image path, inline `<svg>` string, or renderable icon input.
 *
 * @param value - Icon value candidate to inspect
 * @returns True if the value can be rendered as a RedDokia icon
 * @ko 주어진 값이 유효한 내장 아이콘 상수, SVG/이미지 경로, 인라인 `<svg>` 문자열 또는 렌더링 가능한 아이콘 값인지 판별합니다.
 */
export function isValidViewIconValue(value: unknown): boolean {
  if (value === null || value === undefined || value === false || value === true) {
    return false;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return false;
    return (
      Object.prototype.hasOwnProperty.call(REDDOKIA_SVG_ICONS, trimmed) ||
      isImageUrlIconString(trimmed) ||
      isInlineSvgIconString(trimmed)
    );
  }
  if (typeof value === 'function') {
    return true;
  }
  if (typeof value === 'object') {
    if (typeof Node !== 'undefined' && value instanceof Node) {
      return true;
    }
    const candidate = value as { $$typeof?: symbol };
    return Boolean(candidate.$$typeof);
  }
  return false;
}

const _svgTemplateCache = new WeakMap<Document, Map<string, SVGSVGElement>>();

function getDocSvgCache(doc: Document): Map<string, SVGSVGElement> {
  let cache = _svgTemplateCache.get(doc);
  if (!cache) {
    cache = new Map<string, SVGSVGElement>();
    _svgTemplateCache.set(doc, cache);
  }
  return cache;
}

/**
 * Creates an `<svg>` or `<img>` DOM element from a built-in `RedDokiaIcons` name, an SVG/image URL path (`'/path/to/icon.svg'`), or raw inline `<svg>...</svg>` markup.
 * @ko 내장 `RedDokiaIcons` 이름, SVG/이미지 파일 경로(`'/path/to/icon.svg'`), 또는 인라인 `<svg>...</svg>` 문자열로부터 표준 DOM 엘리먼트를 생성하여 반환합니다.
 *
 * @param name - Built-in icon key in `REDDOKIA_SVG_ICONS`, file URL/path, or inline `<svg>` string.
 * @ko @param name - `REDDOKIA_SVG_ICONS` 내장 아이콘 키, 이미지/SVG 경로, 또는 인라인 `<svg>` 문자열.
 * @param className - Optional CSS class name for the element.
 * @ko @param className - 생성될 엘리먼트에 적용할 CSS 클래스명.
 * @param doc - Optional owner Document (defaults to global `document`, or pop-out window document).
 * @ko @param doc - 엘리먼트를 생성할 대상 Document (기본값 전역 `document`, 팝아웃 창 지원).
 * @returns Constructed `SVGSVGElement` / `HTMLImageElement`, or `null` if not renderable.
 * @ko @returns 생성된 `SVGSVGElement` 또는 `HTMLImageElement` (렌더링 불가 시 `null`).
 */
export function createSvgIconElement(
  name: string,
  className = 'rd-view-svg-icon',
  doc?: Document
): SVGSVGElement | HTMLImageElement | null {
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : undefined);
  if (!targetDoc) return null;

  const trimmed = name.trim();
  const nodes = REDDOKIA_SVG_ICONS[trimmed];
  if (nodes) {
    const cache = getDocSvgCache(targetDoc);
    let template = cache.get(trimmed);
    if (!template) {
      template = targetDoc.createElementNS(SVG_NS, 'svg');
      template.setAttribute('xmlns', SVG_NS);
      template.setAttribute('width', '24');
      template.setAttribute('height', '24');
      template.setAttribute('viewBox', '0 0 24 24');
      template.setAttribute('fill', 'none');
      template.setAttribute('stroke', 'currentColor');
      template.setAttribute('stroke-width', '2');
      template.setAttribute('stroke-linecap', 'round');
      template.setAttribute('stroke-linejoin', 'round');
      template.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < nodes.length; i++) {
        const [tag, attrs] = nodes[i];
        const child = targetDoc.createElementNS(SVG_NS, tag);
        for (const attrName in attrs) {
          child.setAttribute(attrName, attrs[attrName]);
        }
        template.appendChild(child);
      }
      cache.set(trimmed, template);
    }
    const svg = template.cloneNode(true) as SVGSVGElement;
    if (className) {
      svg.setAttribute('class', className);
    }
    return svg;
  }

  if (isInlineSvgIconString(trimmed)) {
    const cache = getDocSvgCache(targetDoc);
    const cacheKey = `inline:${trimmed}`;
    let template = cache.get(cacheKey);
    if (!template) {
      const tpl = targetDoc.createElement('template');
      tpl.innerHTML = trimmed;
      const parsedSvg = tpl.content.querySelector('svg');
      if (!parsedSvg) return null;
      parsedSvg.querySelectorAll('script, foreignObject').forEach((el) => el.remove());
      const allEls = [parsedSvg, ...Array.from(parsedSvg.querySelectorAll('*'))];
      for (let i = 0; i < allEls.length; i++) {
        const el = allEls[i];
        for (const attr of Array.from(el.attributes)) {
          if (attr.name.toLowerCase().startsWith('on')) {
            el.removeAttribute(attr.name);
          }
        }
      }
      parsedSvg.setAttribute('aria-hidden', 'true');
      cache.set(cacheKey, parsedSvg);
      template = parsedSvg;
    }
    const svg = template.cloneNode(true) as SVGSVGElement;
    if (className) {
      const prevClass = svg.getAttribute('class');
      svg.setAttribute(
        'class',
        prevClass ? `${prevClass} ${className}` : className
      );
    }
    return svg;
  }

  if (isImageUrlIconString(trimmed)) {
    const img = targetDoc.createElement('img');
    img.src = trimmed;
    img.alt = '';
    img.draggable = false;
    img.setAttribute('aria-hidden', 'true');
    if (className) {
      img.className = className;
    }
    return img;
  }

  return null;
}

/**
 * Returns raw `<svg>...</svg>` markup string for a built-in `RedDokiaIcons` name or inline SVG string.
 *
 * @param name - Built-in icon key in `RedDokiaIcons` or inline `<svg>` string
 * @param size - Width and height in pixels (default: `16`)
 * @returns SVG markup string, or `''` if the icon name is not found
 * @ko 내장 `RedDokiaIcons` 이름(또는 인라인 `<svg>` 문자열)에 해당하는 `<svg>...</svg>` 마크업 문자열을 반환합니다.
 */
export function getRedDokiaIconSvg(
  name: RedDokiaIconName | string,
  size = 16
): string {
  const trimmed = name.trim();
  const nodes = REDDOKIA_SVG_ICONS[trimmed];
  if (nodes) {
    let childrenHtml = '';
    for (let i = 0; i < nodes.length; i++) {
      const [tag, attrs] = nodes[i];
      let attrStr = '';
      for (const [attrName, attrVal] of Object.entries(attrs)) {
        attrStr += ` ${attrName}="${attrVal}"`;
      }
      childrenHtml += `<${tag}${attrStr}/>`;
    }
    return `<svg xmlns="${SVG_NS}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${childrenHtml}</svg>`;
  }
  if (isInlineSvgIconString(trimmed)) {
    return trimmed;
  }
  return '';
}


# RedDokia

웹 IDE, 3D 에디터, 데이터 워크벤치를 위한 **웹 도킹 레이아웃 라이브러리**입니다.

---

## 주요 특징

- **자유로운 패널 배치**: 드래그 앤 드롭을 통한 화면 분할(Split), 탭 이동, 사이드바 접기/펼치기, Slide-Over 드로어를 지원합니다.
- **플로팅 및 멀티 모니터 팝아웃**: 패널을 화면 위 플로팅 창이나 별도의 브라우저 팝아웃 창으로 분리하고 다시 도킹할 수 있습니다.
- **상태 유지**: 패널을 이동하거나 분리해도 내부 화면(3D 캔버스, 영상, 터미널 등)이 초기화되지 않고 그대로 유지됩니다.
- **유연한 구성**: 상·하·좌·우 툴바와 커맨드 팔레트가 포함된 전체 워크벤치(`<RedDokiaWorkbench />`)와 도킹 그리드 단독 컴포넌트(`<RedDokiaGrid />`)를 모두 제공합니다.
- **테마 및 다국어 기본 제공**: 다크/라이트 4종 기본 테마와 한국어/영어 다국어를 지원합니다.

---

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 라이브러리 빌드 (dist/)
npm run build:lib

# 테스트 실행
npm test

# 전체 프로덕션 빌드
npm run build
```

---

## 빠른 시작 (4-File 구조)

RedDokia는 레이아웃 정의(`layout.ts`), 뷰 레지스트리(`views.ts`), 패널 UI(`panels.tsx`), 워크벤치 조립(`index.tsx`)을 분리하는 4-File 구조를 권장합니다.

### 1. `layout.ts` — 레이아웃 트리 정의

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 260, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport'] },
    { edgeSlot: 'right-top', size: 300, views: ['inspector'] }
  ]
};
```

### 2. `views.ts` — 뷰 메타데이터 레지스트리

```ts
import type { RedDokiaViewSchema } from 'reddokia';
import { HierarchyPanel, ViewportPanel, InspectorPanel } from './panels';

export const views: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', minWidth: 220, component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', minWidth: 400, component: ViewportPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', minWidth: 260, component: InspectorPanel }
];
```

### 3. `panels.tsx` — 패널 UI 컴포넌트

```tsx
import React from 'react';
import type { RedDokiaPanelProps } from 'reddokia';

export const HierarchyPanel: React.FC<RedDokiaPanelProps> = () => <div>Hierarchy</div>;
export const ViewportPanel: React.FC<RedDokiaPanelProps> = () => <div>3D Viewport</div>;
export const InspectorPanel: React.FC<RedDokiaPanelProps> = () => <div>Inspector</div>;
```

### 4. `index.tsx` — 워크벤치 엔트리

```tsx
import React, { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from 'reddokia';
import 'reddokia/style.css';
import { layout } from './layout';
import { views } from './views';

export function App() {
  const controllerRef = useRef<RedDokiaController | null>(null);

  return (
    <RedDokiaWorkbench
      ref={controllerRef}
      title="RedDokia Studio"
      locale="ko"
      views={views}
      defaultLayout={layout}
    />
  );
}
```

---

## 주요 API (`RedDokiaController`)

`ref`를 통해 워크벤치 상태를 프로그래밍 방식으로 제어할 수 있습니다.

| 메서드 | 설명 |
| :--- | :--- |
| `openView(viewId, options?)` | 뷰 열기 및 포커스 활성화 |
| `closeView(viewId)` | 뷰 닫기 |
| `splitGroup(groupId, direction, newViewId?)` | 그룹 수평/수직 분할 |
| `floatView(viewId, rect?)` / `floatGroup(groupId, rect?)` | 탭 또는 그룹을 플로팅 창으로 분리 |
| `redockFloatingGroup(floatingId)` | 플로팅 창을 그리드로 복귀 |
| `popoutView(viewId)` / `popoutGroup(groupId)` | 브라우저 팝아웃 창으로 분리 |
| `dockBackPopoutView(viewId)` | 팝아웃 창을 워크벤치로 복귀 |
| `toggleMaximizeGroup(groupId)` | 그룹 최대화(Zen Mode) 토글 |
| `setGroupOptions(groupId, { showHeader, locked })` | 그룹 헤더 표시 및 잠금 상태 변경 |
| `saveLayout()` / `loadLayout(serialized)` | 레이아웃 직렬화 저장 및 복원 |
| `undoLayout()` / `redoLayout()` | 레이아웃 구조 변경 실행 취소 / 다시 실행 |
| `setTheme(themeId)` / `setLocale(locale)` | 테마 및 언어(`'ko' \| 'en'`) 변경 |

---

## 기본 단축키

| 단축키 | 동작 |
| :--- | :--- |
| `Ctrl/Cmd + K` 또는 `Ctrl/Cmd + Shift + P` | 커맨드 팔레트 열기 |
| `Alt + Shift + F` | 활성 그룹 최대화(Zen Mode) 토글 |
| `Alt + Arrow (←/→/↑/↓)` | 인접 도킹 그룹으로 포커스 이동 |
| `Ctrl/Cmd + Z` / `Ctrl/Cmd + Y` | 레이아웃 구조 Undo / Redo |

---

## 문서 안내

상세한 아키텍처 및 API 명세는 `docs/` 디렉터리에서 확인할 수 있습니다.

- [01. Product Requirements (PRD)](docs/01_PRODUCT_REQUIREMENTS_PRD.md)
- [02. Core Engine Architecture](docs/02_CORE_ENGINE_ARCHITECTURE_SPEC.md)
- [03. Public API Reference](docs/03_PUBLIC_API_REFERENCE.md)
- [04. Theme & Styling Guide](docs/04_THEME_AND_STYLING_GUIDE.md)
- [05. Scenario & Integration Guide](docs/05_SCENARIO_AND_INTEGRATION_GUIDE.md)

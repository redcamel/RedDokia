# RedDokia (`reddokia`)

**현대적 웹 IDE, 3D WebGPU 스튜디오, AI 에이전트 워크벤치를 위한 초고성능 Zero-Unmount · Zero-Allocation · Zero-Tailwind 도킹 레이아웃 엔진**

---

## 핵심 아키텍처 강점 (`SPEC 01 ~ SPEC 73`)

1. **Zero-Tailwind 순수 `.rd-*` 스코프 CSS & CSS-First 테마 아키텍처 (`SPEC 18, 27, 39, 71, 72, 73`)**:
   - 외부 CSS 프레임워크(Tailwind 등) 의존성이 **0**이며, `dist/style.css` 단일 스타일시트만으로 동작합니다.
   - `.reddokia-root` 고우선순위 스코프 리셋과 `.rd-*` 고유 네임스페이스로 외부 호스트 애플리케이션의 전역 태그 스타일 침투 및 오염을 100% 차단합니다.
   - 다크(`ws-islands`, `ws-darcula`) 및 라이트(`ws-light`, `ws-classic-light`) 4종 기본 테마에 엘리베이션 그림자 토큰(`--rd-shadow-*`, Islands 입체형 vs Classic/Darcula 플랫형 분리)과 WCAG AA 시맨틱 컬러 토큰(`--rd-color-*`)이 분리되어 있으며, 50종 이상의 내장 `ViewIcon` 레지스트리, 전역 `:focus-visible` 키보드 접근성 포커스 링, 그리고 모던 슬림 스크롤바(`6px`)를 제공합니다 (`SPEC 71, 72, 73`).
2. **100% Cross-Window Zero-Unmount 단일 평면 뷰 포털 & 무손실 팝아웃 영속성 (`SPEC 10, 12, 20, 22, 34, 48, 52, 53, 56, 57, 58, 63, 65, 67, 72`)**:
   - 모든 뷰(`RedDokiaViewSpec`)가 영구 DOM 호스트(`viewHostElementsRef`) 기반 단일 `createPortal`과 절대 좌표(`zIndex`)로 투영됩니다.
   - 탭이 분할(Split), 그리드 이동, Slide-Over 드로어 전환, 플로팅(Floating) 윈도우 분리뿐 아니라 **멀티 모니터 OS 브라우저 팝아웃(`PopoutWindowPortal`, 단일 탭 `popoutView` 및 다중 탭 그룹 `popoutGroup`) 분리 및 복귀(`dockBackPopoutView`)를 거쳐도 React 언마운트가 단 1회도 발생하지 않아 WebGPU/WebGL `<canvas>`, `<iframe>`, 터미널 세션을 100% 보존**합니다.
   - 그리드 그룹 최대화(Zen Mode) 상태에서도 플로팅 창의 뷰 콘텐츠가 공존하며(`SPEC 56`), Headerless 모드(`showHeader: false`) 4면 라운드 코너 자동 클리핑(`data-reddokia-headerless`)과 플로팅 창 접기(`collapsed`)·최대화(`maximized`) 상태별 외곽선 곡률 동기화를 지원합니다 (`SPEC 72`).
3. **120fps Direct-DOM & Zero-Allocation 기하학/리사이즈 엔진 (`SPEC 13, 19, 37, 42, 46, 51, 56, 57, 72`)**:
   - 정적 `TypedArray` 스크래치 버퍼와 In-Place 객체 재사용으로 1D Sash, 2D 십자 코너(`Corner Intersection`), 플로팅 8방향 핸들, Slide-Over 드로어 리사이즈 중 가비지 컬렉션(GC) 할당을 원천 차단하며, 120fps 고속 드래그 중에도 Sash 액센트 가이드라인이 깜빡이지 않도록 `data-dragging="true"` 상태를 고정합니다 (`SPEC 72`).
   - 그룹·분할·개별 뷰 단위의 축별 픽셀 제약(`minWidth`, `maxWidth`, `minHeight`, `maxHeight`, `SPEC 42`), **뷰포트 리사이즈 시 픽셀 고정 사이드바(`fixed: true`, `SPEC 46`)**, 그리고 **접힌(`collapsed`) 형제 노드의 픽셀 스케일 자동 정규화(`SPEC 51`)**를 완벽히 지원합니다.
4. **촉각적 도킹 UX · 고급 플로팅 제어 & 방향성 네비게이션 (`SPEC 32, 33, 36, 41, 43, 46, 47, 48, 51, 52, 53, 56, 57, 59, 61, 71, 72`)**:
   - **5-Zone Visual Dock Compass & 실시간 픽셀 HUD**, **개별 탭 및 그룹 전체 Tear-Off Drag-to-Float (`floatView` / `floatGroup`, `SPEC 36, 46`)**, **다중 탭 플로팅 일괄 Re-dock (`redockFloatingGroup`, `SPEC 52`)**, **`Escape` 키 드래그 즉시 취소 (`SPEC 43`)**
   - **좌·우 EdgeBar 및 하단 StatusBar 개별 뷰 스마트 탭 전환, 빈 버킷 구분선 자동 정리 및 탭 드래그 중 점선 드롭 슬롯 가이드라인 (`SPEC 51, 59, 72`)**
   - **Headerless Chrome (`showHeader: false`) 및 드롭 잠금 (`locked: true`) 런타임 토글 (`setGroupOptions`, `SPEC 61, 63`)**, **비활성 탭의 숨겨진 닫기 버튼 오클릭(Ghost Click) 차단 (`pointer-events: none`, `SPEC 72`)**
   - **MRU(Most Recently Used) 탭 포커스 복원 스택**, **일괄 닫기 4종(`Close Others / Close to the Right / Close Saved / Close All`)**, **컨텍스트 메뉴 뷰포트 경계 자동 클램핑 및 단축키 배지 (`SPEC 53, 71`)**, **커맨드 팔레트 키보드 탐색 자동 스크롤 (`scrollIntoView`, `SPEC 72`)**, **순수 구조 변경만 기록하는 30단계 레이아웃 타임머신 (`SPEC 29, 56`)**
5. **선언형 4-File 역할 분리 표준 (`SPEC 70`) & 다국어(`i18n`) 내장 (`SPEC 44, 54`)**:
   - **`layout.ts`** (순수 `RedDokiaLayoutSchema` 트리) + **`views.ts`** (순수 `RedDokiaViewSchema[]` 메타데이터 레지스트리, `.ts` 확장자로 인라인 JSX 원천 분리) + **`panels.tsx`** (독립 UI 렌더 컴포넌트) + **`index.tsx`** (`<RedDokiaWorkbench />` 조립 엔트리)의 깔끔한 4-File 아키텍처를 지원합니다.
   - 풀스펙 IDE 쉘(`<RedDokiaWorkbench />`)과 순수 도킹 그리드 캔버스(`<RedDokiaGrid />`, `SPEC 54`), 그리고 런타임 한/영 다국어(`setLocale('ko' | 'en')`)를 내장하고 있습니다.

---

## 빠른 시작 (Quick Start)

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (라이브러리 + 문서 빌드 후 Vite 실행)
npm run dev

# 라이브러리 번들 빌드 (dist/)
npm run build:lib

# 단위 테스트 실행 (Vitest 17개 스위트, 71개 테스트)
npm test

# 전체 프로덕션 빌드 (dist/ + docs/ + dist-example/)
npm run build
```

### 선언형 4-File 아키텍처 예제 (`SPEC 70`)

```ts
// 1. layout.ts — 순수 레이아웃 트리 정의 (Zero-JSX)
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

```ts
// 2. views.ts — 순수 뷰 메타데이터 레지스트리 (.ts 확장자로 인라인 JSX 금지)
import type { RedDokiaViewSchema } from 'reddokia';
import { HierarchyPanel, ViewportPanel, InspectorPanel } from './panels';

export const views: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', minWidth: 220, component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', minWidth: 400, component: ViewportPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', minWidth: 260, component: InspectorPanel }
];
```

```tsx
// 3. index.tsx — 워크벤치 조립 엔트리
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

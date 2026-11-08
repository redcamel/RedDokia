# RedDokia (`reddokia`)

**현대적 웹 IDE, 3D WebGPU 스튜디오, AI 에이전트 워크벤치를 위한 초고성능 Zero-Unmount · Zero-Allocation · Zero-Tailwind 도킹 레이아웃 엔진**

---

## 핵심 아키텍처 강점 (`SPEC 01 ~ SPEC 59`)

1. **Zero-Tailwind 순수 `.rd-*` 스코프 CSS (`SPEC 39`)**:
   - 외부 CSS 프레임워크(Tailwind 등) 의존성이 **0**이며, `dist/style.css` (`~6.09 kB` gzip) 단일 스타일시트만으로 동작합니다.
   - 모든 내부 UI 클래스가 `.rd-*` 및 `.ws-themed-*` 네임스페이스로 격리되어 어떤 호스트 애플리케이션과도 스타일 충돌이 발생하지 않습니다.
2. **100% Cross-Window Zero-Unmount 단일 평면 뷰 포털 & 무손실 팝아웃 영속성 (`SPEC 10, 12, 20, 22, 34, 48, 52, 53, 56, 57, 58`)**:
   - 모든 뷰(`RedDokiaViewSpec`)가 영구 DOM 호스트(`viewHostElementsRef`) 기반 단일 `createPortal`과 절대 좌표(`zIndex`)로 투영됩니다.
   - 탭이 분할(Split), 그리드 이동, Slide-Over 드로어 전환, 플로팅(Floating) 윈도우 분리뿐 아니라 **멀티 모니터 OS 브라우저 팝아웃(`PopoutWindowPortal`) 분리 및 복귀(`dockBackPopoutView`)를 거쳐도 React 언마운트가 단 1회도 발생하지 않아 WebGPU/WebGL `<canvas>`, `<iframe>`, 터미널 세션을 100% 보존**합니다 (`SPEC 58`).
   - 그리드 그룹 최대화(Zen Mode) 상태에서도 플로팅 창의 뷰 콘텐츠가 사라지지 않고 공존하며(`SPEC 56`), 뷰 본문(`.rd-workbench__view-frame`) 클릭 시 그룹 활성화·플로팅 전면 승격·드로어 자동 닫기가 즉시 연동됩니다 (`SPEC 57`).
   - 드래그/리사이즈 중 `body[data-reddokia-dragging="true"]` 실드(`pointercancel`/`blur` 자동 해제 보장)가 `<iframe>` 및 외부 캔버스의 포인터 이벤트 가로채기를 자동 차단합니다 (`SPEC 53, 56`).
3. **120fps Direct-DOM & Zero-Allocation 기하학/리사이즈 엔진 (`SPEC 13, 19, 37, 42, 46, 51, 56, 57`)**:
   - 정적 `TypedArray` 스크래치 버퍼와 In-Place 객체 재사용으로 1D Sash, 2D 십자 코너(`Corner Intersection`), 플로팅 8방향 핸들(`frameZ + 2` 스태킹 분리 보장), Slide-Over 드로어 리사이즈 중 가비지 컬렉션(GC) 할당을 원천 차단합니다.
   - 그룹·분할·개별 뷰 단위의 축별 픽셀 제약(`minWidth`, `maxWidth`, `minHeight`, `maxHeight`, `SPEC 42`), **뷰포트 리사이즈 시 픽셀 고정 사이드바(`fixed: true`, `SPEC 46`)**, 그리고 **접힌(`collapsed`) 형제 노드의 픽셀 스케일 자동 정규화(`SPEC 51`)**를 완벽히 지원합니다.
4. **촉각적 도킹 UX · 고급 플로팅 제어 & 방향성 네비게이션 (`SPEC 32, 33, 36, 41, 43, 46, 47, 48, 51, 52, 53, 56, 57, 59`)**:
   - **5-Zone Visual Dock Compass & 실시간 픽셀 HUD**, **개별 탭 및 그룹 전체 Tear-Off Drag-to-Float (`floatView` / `floatGroup`, `SPEC 36, 46`)**, **다중 탭 플로팅 일괄 Re-dock (`redockFloatingGroup`, `SPEC 52`)**, **`Escape` 키 드래그 즉시 취소 (`SPEC 43`)**
   - **좌·우 EdgeBar 및 하단 StatusBar 개별 뷰 스마트 탭 전환(비활성 클릭 시 즉시 탭 전환, 활성 클릭 시 토글 접힘) & 드래그 도킹 (`SPEC 51, 59`)**
   - **플로팅 윈도우 Roll-up(타이틀바만 남기고 접기 및 실효 히트박스 반영) · 최대화 · `zOrder` `1..N` 정규화 · 다중 탭 오버플로우 드롭다운(`N ▾`) · Zero-Allocation 마그네틱 에지/상호 스냅 (`SPEC 47, 56, 57, 59`)**
   - **MRU(Most Recently Used) 탭 포커스 복원 스택**, **일괄 닫기 4종(`Close Others / Close to the Right / Close Saved / Close All`)**, **스마트 단일 탭 복제 분할(`onDuplicateView` / 자동 복제, `SPEC 52`)**, **컨텍스트 메뉴 뷰포트 경계 자동 클램핑 (`SPEC 53`)**, **순수 구조 변경만 기록하는 레이아웃 타임머신 (`isStructuralTreeChange`, `SPEC 56`)**
   - **활성 그룹 포커스 보더(`.rd-group--active`) 및 2D 기하학 기반 4방향(`Alt+←/→/↑/↓`) 인접 그룹 포커스 점프(`focusAdjacentGroup`) · 탭 이동(`moveActiveViewToAdjacentGroup`, `SPEC 48, 57`)**
5. **전체 IDE 워크벤치(`<RedDokiaWorkbench />`) & 경량 순수 그리드(`<RedDokiaGrid />`) 동시 제공 및 다국어(`i18n`) 내장 (`SPEC 44, 54, 59`)**:
   - 풀스펙 IDE 쉘(`<RedDokiaWorkbench />`)뿐 아니라 상하좌우 크롬을 제거한 순수 도킹 그리드 캔버스(`<RedDokiaGrid />`, `SPEC 54`)를 1급 컴포넌트로 제공하며, 상단바·탭 메뉴·하단 상태바까지 `locale="ko" | "en"` 다국어를 100% 지원합니다.

---

## 빠른 시작 (Quick Start)

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (라이브러리 + 문서 빌드 후 Vite 실행)
npm run dev

# 라이브러리 번들 빌드 (dist/)
npm run build:lib

# 단위 테스트 실행 (Vitest 13개 스위트, 55개 테스트)
npm test

# 전체 프로덕션 빌드 (dist/ + docs/ + dist-example/)
npm run build
```

```tsx
import React, { useRef } from 'react';
import {
  RedDokiaWorkbench,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaViewSpec
} from 'reddokia';
import 'reddokia/style.css';

const VIEWS: RedDokiaViewSpec[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', minWidth: 220, maxWidth: 420 },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', minWidth: 400 },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', minWidth: 260, maxWidth: 480 }
];

const DEFAULT_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 260, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport'] },
    { edgeSlot: 'right-top', size: 300, views: ['inspector'] }
  ]
};

export function App() {
  const controllerRef = useRef<RedDokiaController | null>(null);

  return (
    <RedDokiaWorkbench
      ref={controllerRef}
      title="RedDokia Studio"
      locale="en"
      views={VIEWS}
      defaultLayout={DEFAULT_LAYOUT}
    />
  );
}
```

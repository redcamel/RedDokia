# RedDokia 매뉴얼

**RedDokia**는 React 18/19 · Vue 3 · Svelte 5 · Vanilla TS 어디서든 단일 스키마로 사용하는 Zero-Dependency 도킹 워크벤치 엔진입니다.

```bash
npm install reddokia
```

<div class="rd-doc-hub-grid">
  <a class="rd-doc-hub-card" href="./guide/quick-start">
    <span class="rd-doc-hub-badge">START</span>
    <span class="rd-doc-hub-title">3분 빠른 시작</span>
    <span class="rd-doc-hub-desc">설치부터 첫 도킹 워크벤치 구성까지 바로 시작합니다.</span>
  </a>
  <a class="rd-doc-hub-card" href="../../examples/" target="_self">
    <span class="rd-doc-hub-badge">TUTORIALS</span>
    <span class="rd-doc-hub-title">20단계 라이브 튜토리얼</span>
    <span class="rd-doc-hub-desc">브라우저에서 기능을 직접 조작하고 4종 프레임워크 소스를 비교합니다.</span>
  </a>
  <a class="rd-doc-hub-card" href="./api/">
    <span class="rd-doc-hub-badge">API</span>
    <span class="rd-doc-hub-title">API 레퍼런스</span>
    <span class="rd-doc-hub-desc">컨트롤러, 스키마, 이벤트, 테마 토큰 명세를 확인합니다.</span>
  </a>
</div>

---

## 주요 기능

| 기능 | 요약 |
| :--- | :--- |
| **상태 보존 도킹** | 분할·플로팅·OS 팝아웃 시 DOM을 언마운트하지 않고 이동해 캔버스·비디오·입력 상태를 유지합니다. |
| **워크벤치 쉘** | 6-슬롯 `EdgeBar`, `TopBar`, `StatusBar`, 그룹 액션, 탭 컨텍스트 메뉴를 기본 제공합니다. |
| **테마 & 다국어** | `dark`/`light` 상속 기반 커스텀 테마(`themes`), CSS 토큰, `en`·`ko`·`ja` + 커스텀 로케일을 지원합니다. |
| **리사이즈 & 영속성** | 실시간 패널 크기 감지(`onViewResize`), `storageKey` 자동 저장, JSON 스냅샷 백업·복원을 제공합니다. |
| **Strict CSP** | `injectStyles: false` 정적 CSS 번들과 `styleNonce` 전파를 지원합니다. |

---

## 라이브 커리큘럼 (20단계 + 쇼케이스 4종)

### Track 1 · 코어 레이아웃 & 크기 제약 (`STEP 01–06`)

- <a href="../../examples/?step=quickstart" target="_self">STEP 01 · 빠른 시작</a>
- <a href="../../examples/?step=multi-tab-groups" target="_self">STEP 02 · 멀티 탭 그룹</a>
- <a href="../../examples/?step=row-and-col-splits" target="_self">STEP 03 · 행·열 중첩 분할</a>
- <a href="../../examples/?step=size-constraints" target="_self">STEP 04 · 크기 제약</a>
- <a href="../../examples/?step=empty-contents" target="_self">STEP 05 · 빈 영역 커스텀</a>
- <a href="../../examples/?step=locked-and-headerless" target="_self">STEP 06 · 잠금 &amp; 헤더리스</a>

### Track 2 · 워크벤치 쉘 & 플로팅·팝아웃 (`STEP 07–09`)

- <a href="../../examples/?step=edgebar-sidebars" target="_self">STEP 07 · 외곽 EdgeBar</a>
- <a href="../../examples/?step=shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a>
- <a href="../../examples/?step=floating-and-state-keepalive" target="_self">STEP 09 · 플로팅 · 팝아웃 &amp; Keep-Alive</a>

### Track 3 · 탭 & 그룹 인터랙션 (`STEP 10–13`)

- <a href="../../examples/?step=group-header-actions" target="_self">STEP 10 · 그룹 헤더 액션</a>
- <a href="../../examples/?step=tab-context-menus" target="_self">STEP 11 · 탭 컨텍스트 메뉴</a>
- <a href="../../examples/?step=tab-states-and-bulk-close" target="_self">STEP 12 · 탭 상태 &amp; 일괄 닫기</a>
- <a href="../../examples/?step=close-guard" target="_self">STEP 13 · 탭 닫기 가드</a>

### Track 4 · 테마 · 다국어 & 영속성 (`STEP 14–16`)

- <a href="../../examples/?step=themes-and-tokens" target="_self">STEP 14 · 테마 &amp; 디자인 토큰</a>
- <a href="../../examples/?step=i18n-and-locale" target="_self">STEP 15 · 다국어 &amp; 로케일</a>
- <a href="../../examples/?step=persistence" target="_self">STEP 16 · 자동 저장 &amp; JSON 스냅샷</a>

### Track 5 · 외부 리사이즈 · 제어 & DnD (`STEP 17–20`)

- <a href="../../examples/?step=view-resize-and-geometry" target="_self">STEP 17 · 외부 리사이즈 (onViewResize)</a>
- <a href="../../examples/?step=controller-and-dynamic-views" target="_self">STEP 18 · 외부에서 RedDokia 제어</a>
- <a href="../../examples/?step=native-file-drop" target="_self">STEP 19 · OS 로컬 파일 드롭 &amp; 미리보기 (onExternalNativeDrop)</a>
- <a href="../../examples/?step=external-drag-and-drop" target="_self">STEP 20 · 외부 위젯 팔레트 드래그 (startExternalDrag)</a>

### 실전 쇼케이스 (`SHOWCASE 01–04`)

- <a href="../../examples/?step=mini-canvas-editor" target="_self">SHOWCASE 01 · 미니 캔버스 에디터</a>
- <a href="../../examples/?step=markdown-note-ide" target="_self">SHOWCASE 02 · 마크다운 노트 IDE</a>
- <a href="../../examples/?step=redgpu-webgpu-studio" target="_self">SHOWCASE 03 · Simple 3D Studio - RedGPU (WebGPU Zero-Unmount)</a>
- <a href="../../examples/?step=threejs-3d-studio" target="_self">SHOWCASE 04 · Simple 3D Studio - Three.js (WebGL2 Zero-Unmount)</a>

---

## 추천 학습 경로

- [3분 빠른 시작](/ko/guide/quick-start) — React, Vue 3, Svelte 5, Vanilla TS 4종 코드로 바로 시작하기
- [테마 · 디자인 토큰 & 다국어](/ko/guide/theming-and-i18n) — 커스텀 `themes` 우선순위와 한/영/일 i18n 설정
- [API 레퍼런스](/ko/api/) — TypeDoc 기반 전체 타입·컨트롤러 명세

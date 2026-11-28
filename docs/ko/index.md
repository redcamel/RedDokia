# RedDokia 매뉴얼

**RedDokia**는 웹 IDE, 3D/WebGPU 에디터, 금융 트레이딩 터미널, BI 대시보드 등 **전문가용 풀스펙 워크벤치**를 위해 설계된 **Zero-Dependency 범용 도킹 레이아웃 엔진**입니다.

::: tip 4대 프레임워크 · 100% 동일 스키마
`layoutSchema`와 `viewsSchema`를 한 번 선언하면 **Vanilla TypeScript · React 18/19 · Vue 3 · Svelte 4/5**에서 수정 없이 그대로 동작합니다.
:::

---

## 핵심 아키텍처 & 기능

| 핵심 역량 | 주요 특징 |
| :--- | :--- |
| **Zero-Unmount 상태 보존 (Keep-Alive)** | 탭 이동·분할·플로팅 분리·OS 멀티 모니터 팝아웃 시 영구 호스트 DOM을 파괴하지 않고 리페어런팅(`Element.moveBefore` 지원)해 **WebGPU 캔버스·비디오·입력 상태를 100% 유지**합니다. |
| **올인원 워크벤치 쉘 내장** | 6-슬롯 `EdgeBar`(아이콘 우클릭 6슬롯 이동·라벨 토글 포함), `TopBar`, `StatusBar`, 전역/개별 `groupActions`, `tabContextMenu`, **28종 크롬 SVG 아이콘**(인라인 SVG·URL·컴포넌트 자유 지원)을 기본 제공합니다. |
| **선언형 커스텀 테마 & 토큰 우선순위** | `base: 'dark' \| 'light'` 상속 기반 커스텀 테마(`themes`) 등록과 `base → themeTokens → themes[id]` 우선순위를 지원하며 OS 팝아웃 창에도 자동 동기화됩니다. |
| **오픈 다국어 i18n (`en` · `ko` · `ja` + 커스텀)** | 3개국어를 기본 내장하고 `fr`, `zh-CN` 등 임의의 커스텀 언어 코드도 `setLocale()` 및 언어별 맵 `localeStrings`로 무제한 확장할 수 있습니다. |
| **120fps Zero-Allocation 코어** | TypedArray 지오메트리 솔버, 메모이제이션 스토어, 호스트 DOM(`element`)을 포함한 1프레임 배치 `onViewResize(events)` 콜백으로 고빈도 리사이즈 중 GC 부하를 최소화합니다. |
| **엔터프라이즈 Strict CSP** | `injectStyles: false` + 정적 `reddokia/style.css` 번들 및 팝아웃 창까지 전파되는 `styleNonce`를 공식 지원합니다. |

---

## 인터랙티브 플레이그라운드 커리큘럼 (20단계 + 쇼케이스 2종)

모든 튜토리얼 스텝은 **React · Vue 3 · Svelte 5 · Vanilla TS** 4종으로 즉시 전환하며 코드를 확인할 수 있습니다.

### Track 1 · 코어 레이아웃 & 크기 제약 (`STEP 01–06`)

- <a href="../../examples/#quickstart" target="_self">STEP 01 · 빠른 시작</a>
- <a href="../../examples/#multi-tab-groups" target="_self">STEP 02 · 멀티 탭 그룹</a>
- <a href="../../examples/#row-and-col-splits" target="_self">STEP 03 · 행·열 중첩 분할</a>
- <a href="../../examples/#size-constraints" target="_self">STEP 04 · 크기 제약</a>
- <a href="../../examples/#empty-contents" target="_self">STEP 05 · 빈 영역 커스텀</a>
- <a href="../../examples/#locked-and-headerless" target="_self">STEP 06 · 잠금 &amp; 헤더리스</a>

### Track 2 · 워크벤치 쉘 & 플로팅·팝아웃 (`STEP 07–09`)

- <a href="../../examples/#edgebar-sidebars" target="_self">STEP 07 · 외곽 EdgeBar</a>
- <a href="../../examples/#shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a>
- <a href="../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · 플로팅 · 팝아웃 &amp; Keep-Alive</a>

### Track 3 · 탭 & 그룹 인터랙션 (`STEP 10–13`)

- <a href="../../examples/#group-header-actions" target="_self">STEP 10 · 그룹 헤더 액션</a>
- <a href="../../examples/#tab-context-menus" target="_self">STEP 11 · 탭 컨텍스트 메뉴</a>
- <a href="../../examples/#tab-states-and-bulk-close" target="_self">STEP 12 · 탭 상태 &amp; 일괄 닫기</a>
- <a href="../../examples/#close-guard" target="_self">STEP 13 · 비동기 닫기 가드</a>

### Track 4 · 테마 · 다국어 & 영속성 (`STEP 14–16`)

- <a href="../../examples/#themes-and-tokens" target="_self">STEP 14 · 테마 &amp; 디자인 토큰</a>
- <a href="../../examples/#i18n-and-locale" target="_self">STEP 15 · 다국어 &amp; 로케일</a>
- <a href="../../examples/#persistence" target="_self">STEP 16 · 자동 저장 &amp; JSON 스냅샷</a>

### Track 5 · 외부 리사이즈 · 제어 & DnD (`STEP 17–20`)

- <a href="../../examples/#view-resize-and-geometry" target="_self">STEP 17 · 외부 리사이즈 (onViewResize)</a>
- <a href="../../examples/#controller-and-dynamic-views" target="_self">STEP 18 · 외부에서 RedDokia 제어</a>
- <a href="../../examples/#native-file-drop" target="_self">STEP 19 · OS 로컬 파일 드롭 &amp; 미리보기 (onExternalNativeDrop)</a>
- <a href="../../examples/#external-drag-and-drop" target="_self">STEP 20 · 외부 위젯 팔레트 드래그 (startExternalDrag)</a>

### 실전 쇼케이스 (`SHOWCASE 01–02`)

- <a href="../../examples/#mini-canvas-editor" target="_self">SHOWCASE 01 · 미니 캔버스 에디터</a>
- <a href="../../examples/#markdown-note-ide" target="_self">SHOWCASE 02 · 마크다운 노트 IDE</a>

---

## 추천 학습 경로

- [3분 빠른 시작](/ko/guide/quick-start) — React, Vue 3, Svelte 5, Vanilla TS 4종 코드로 바로 시작하기
- [테마 · 디자인 토큰 & 다국어](/ko/guide/theming-and-i18n) — 커스텀 `themes` 우선순위와 한/영/일 i18n 설정
- [API 레퍼런스](/ko/api/) — TypeDoc 기반 전체 타입·컨트롤러 명세

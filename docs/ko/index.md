# RedDokia 개요

**RedDokia**는 웹 IDE, 3D/WebGPU 에디터, 금융 트레이딩 터미널, BI 대시보드 등 **전문가용 풀스펙 워크벤치**를 위해 설계된 **Zero-Dependency 범용 도킹 레이아웃 엔진**입니다.

---

## 왜 RedDokia인가?

| 핵심 특성 | 설명 |
| :--- | :--- |
| **4대 프레임워크 100% 동일 스키마** | **Vanilla TypeScript · React 18/19 · Vue 3 · Svelte 4/5** 공식 어댑터 제공. `layoutSchema`와 `viewsSchema`를 프레임워크 간 수정 없이 그대로 재사용합니다. |
| **Zero-Unmount 상태 보존 (Keep-Alive)** | 탭 이동·분할·플로팅 분리·OS 멀티 모니터 팝아웃 시 DOM 노드를 파괴하지 않고 리페어런팅(Reparenting)하여 **WebGPU 캔버스·비디오·입력 폼 상태를 100% 유지**합니다. |
| **120fps Zero-Allocation 코어** | TypedArray 기반 지오메트리 솔버, 메모이제이션 스토어, 버퍼 재사용 드래그 엔진으로 고빈도 리사이즈·드래그 중 GC 부하를 최소화합니다. |
| **올인원 워크벤치 쉘 내장** | 6-슬롯 `EdgeBar`, `TopBar`, `StatusBar`, `groupActions`, 탭 우클릭 컨텍스트 메뉴, `49종` 내장 SVG 아이콘, 다크/라이트 테마 및 한/영 i18n을 별도 의존성 없이 제공합니다. |
| **엔터프라이즈 보안 (Strict CSP)** | `injectStyles: false` + `reddokia/style.css` 정적 번들 또는 `styleNonce` 주입을 공식 지원합니다. |

---

## 인터랙티브 플레이그라운드 바로가기

- <a href="../../examples/#quickstart" target="_self">STEP 01 · Hello World</a>
- <a href="../../examples/#controller-and-dynamic-views" target="_self">STEP 14 · 외부 컨트롤러 &amp; 동적 파라미터 탭</a>
- <a href="../../examples/#external-drag-and-drop" target="_self">STEP 15 · 외부 드래그(<code>startExternalDrag</code>) &amp; OS 파일 드롭(<code>onExternalNativeDrop</code>)</a>
- <a href="../../examples/#persistence" target="_self">STEP 19 · 자동 저장(<code>storageKey</code>) &amp; JSON 스냅샷</a>

---

## 다음 단계

- [3분 빠른 시작](/ko/guide/quick-start) — React, Vue, Svelte, Vanilla 4종 코드로 바로 시작하기
- [API 레퍼런스](/ko/api/) — TypeDoc 기반 전체 타입·컨트롤러 명세

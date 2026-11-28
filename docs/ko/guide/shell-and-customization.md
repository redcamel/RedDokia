# 워크벤치 쉘 · 테마 · 다국어

> 라이브 예제: <a href="../../../examples/#edgebar-sidebars" target="_self">STEP 07 · EdgeBar</a> · <a href="../../../examples/#shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a> · <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · 플로팅 &amp; 팝아웃</a> · <a href="../../../examples/#group-header-actions" target="_self">STEP 10 · 그룹 헤더 액션</a> · <a href="../../../examples/#tab-context-menus" target="_self">STEP 11 · 탭 컨텍스트 메뉴</a> · <a href="../../../examples/#themes-and-tokens" target="_self">STEP 18 · 테마 &amp; 디자인 토큰</a> · <a href="../../../examples/#i18n-and-locale" target="_self">STEP 19 · 다국어 &amp; 로케일</a>

---

## 1. 6-슬롯 `EdgeBar` · `TopBar` · `StatusBar`

- **6-슬롯 `EdgeBar`**: 좌/우 외곽 레일(`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom-left`, `bottom-right`)을 `edgeBar: true` 옵션만으로 활성화합니다. 아이콘 클릭으로 패널을 접고 펼칠 수 있으며, 아이콘을 드래그해 다른 슬롯이나 그리드로 직접 도킹할 수 있습니다.
- **`TopBar` & `StatusBar`**: 선언형 `menus`, `logoText`, `title`과 좌/우 커스텀 슬롯(`left`, `right`)을 내장합니다.

---

## 2. 그룹 헤더 커스텀 액션 (`groupActions`)

전역 `<RedDokia groupActions={...} />`로 모든 그룹 헤더 우측에 공통 액션 버튼을 배치하고, 특정 뷰가 활성 탭일 때만 전용 액션으로 교체하려면 `viewSchema.groupActions`를 정의합니다 (`templateId` 동적 탭에도 자동 상속).

```tsx
const views = [
  { id: 'global-actions-tab', title: 'Global Actions', component: Panel },
  {
    id: 'per-view-actions-tab',
    title: 'Per-View Actions',
    groupActions: PerViewActions, // 이 탭이 활성화되면 헤더 액션 자동 전환
    component: Panel,
  },
];

<RedDokia views={views} layout={layout} groupActions={GlobalGroupActions} />;
```

---

## 3. 탭 우클릭 컨텍스트 메뉴 (`tabContextMenu`)

전역 `<RedDokia tabContextMenu={...} />`와 뷰별 `viewSchema.tabContextMenu`가 **동일한 단일 옵션(`RedDokiaTabContextMenuOption`)**을 사용합니다.

- **단축형 (`append`)**: 항목 배열 또는 콜백 함수를 그대로 전달하면 기본 메뉴 뒤에 추가됩니다.
- **객체형 (`{ mode: 'replace', items }`)**: 기본 메뉴를 숨기고 지정한 항목만 표시하거나, 콜백의 `defaultItems`에서 원하는 기본 항목만 골라 조합할 수 있습니다.
- **우선순위**: `viewSchema.tabContextMenu`가 정의된 뷰(및 `templateId` 복제 탭)는 개별 설정이 전역보다 우선합니다.

```ts
// 1) viewSchema에 뷰 전용 우클릭 메뉴 정의 (전역보다 우선 적용)
const views = [
  {
    id: 'per-view-menu-tab',
    title: 'Per-View Menu',
    tabContextMenu: {
      mode: 'replace',
      items: ({ defaultItems, viewId, controller }) => [
        {
          id: 'mark-verified',
          label: 'Mark Verified',
          icon: RedDokiaIcons.CheckCircle2,
          action: () => controller.updateView(viewId, { badge: 'OK' }),
        },
        // 필요하면 defaultItems에서 원하는 기본 항목만 선별해 조합 가능
        ...defaultItems.filter((item) => item.id === 'close-tab'),
      ],
    },
  },
];

// 2) 전역 기본 정책 (개별 정의가 없는 탭에 적용)
<RedDokia
  views={views}
  layout={layout}
  tabContextMenu={({ viewId, controller }) => [
    {
      id: 'mark-verified',
      label: 'Mark Verified',
      icon: RedDokiaIcons.CheckCircle2,
      dividerBefore: true,
      action: () => controller.updateView(viewId, { badge: 'OK' }),
    },
  ]}
/>
```

---

## 4. 테마(`theme` · `themeTokens` · `themes`) & 다국어(`locale` · `localeStrings`)

- **내장 & 커스텀 테마**: `'dark'` / `'light'`뿐 아니라 `themes`에 등록한 커스텀 테마도 `controller.setTheme('ocean')`으로 즉시 전환합니다.
- **토큰 우선순위 (`base` → `themeTokens` → `themes[id]`)**:
  - `themeTokens`: 모든 테마에 공통으로 깔리는 기본 브랜드 토큰 (예: `{ islandRadius: '10px' }`).
  - `themes`: `base?: 'dark' | 'light'` 팔레트를 상속하는 커스텀 테마 레지스트리(내장 `'dark'`·`'light'` 개별 오버라이드 포함). 특정 테마 전용 설정이 공통 `themeTokens`보다 우선합니다.
- **다국어**: `'en'` / `'ko'` / `'ja'` 내장 지원 (`controller.setLocale('ja')`) 및 단일 객체 또는 언어별 맵(`{ ko, en, ja }`) `localeStrings` 오버라이드 지원.

# 워크벤치 쉘 · 테마 · 다국어

> 라이브 예제: <a href="../../../examples/#edgebar-sidebars" target="_self">STEP 07 · EdgeBar</a> · <a href="../../../examples/#shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a> · <a href="../../../examples/#group-header-actions" target="_self">STEP 09 · 그룹 헤더 액션</a> · <a href="../../../examples/#tab-context-menus" target="_self">STEP 10 · 탭 컨텍스트 메뉴</a> · <a href="../../../examples/#themes-and-tokens" target="_self">STEP 19 · 테마 &amp; 디자인 토큰</a> · <a href="../../../examples/#i18n-and-locale" target="_self">STEP 20 · 다국어 &amp; 로케일</a>

---

## 1. 6-슬롯 `EdgeBar` · `TopBar` · `StatusBar`

- **6-슬롯 `EdgeBar`**: 좌/우 외곽 레일(`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom-left`, `bottom-right`)을 `edgeBar: true` 옵션만으로 활성화합니다. 아이콘 클릭으로 패널을 접고 펼칠 수 있으며, 아이콘을 드래그해 다른 슬롯이나 그리드로 직접 도킹할 수 있습니다.
- **`TopBar` & `StatusBar`**: 선언형 `menus`, `logoText`, `title`과 좌/우 커스텀 슬롯(`renderLeft`, `renderRight`)을 내장합니다.

---

## 2. 그룹 헤더 커스텀 액션 (`renderGroupActions`)

각 그룹 헤더 우측(잠금·최대화·닫기 버튼 앞)에 `+ 새 탭`, `필터`, `설정` 같은 커스텀 액션 버튼을 모든 프레임워크에서 동일하게 주입할 수 있습니다.

```tsx
<RedDokia
  views={views}
  layout={layout}
  renderGroupActions={({ groupId, activeViewId, controller }) => (
    <button
      type="button"
      className="rd-group-action-btn"
      onClick={() => controller.splitGroup(groupId, 'horizontal')}
    >
      Split
    </button>
  )}
/>
```

---

## 3. 탭 우클릭 컨텍스트 메뉴 (`viewSchema.contextMenuItems` & `getTabContextMenuItems`)

기본 메뉴(고정, 닫기, 분할, 플로팅, 팝아웃)에 커스텀 항목을 **추가(`'append'`, 기본값)**하거나, 기본 메뉴를 숨기고 **완전 교체(`'replace'`)**할 수 있습니다.

- **뷰별 개별 정의 (권장)**: `viewSchema.contextMenuItems` / `contextMenuMode`에 직접 선언 (`templateId`로 복제된 동적 탭에도 자동 상속)
- **전역 정책 / 교체**: `<RedDokia getTabContextMenuItems={...} tabContextMenuMode="append" | "replace" />`

```ts
// 1) viewSchema에 뷰 전용 우클릭 메뉴 정의 (전역보다 우선 적용)
const views = [
  {
    id: 'per-view-menu-tab',
    title: 'Per-View Menu',
    contextMenuMode: 'replace',
    contextMenuItems: ({ defaultItems, viewId, controller }) => [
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
];

// 2) 전역 기본 정책 (개별 정의가 없는 탭에 적용)
getTabContextMenuItems={({ viewId, controller }) => [
  {
    id: 'mark-verified',
    label: 'Mark Verified',
    icon: RedDokiaIcons.CheckCircle2,
    dividerBefore: true,
    action: () => controller.updateView(viewId, { badge: 'OK' }),
  },
]}
```

---

## 4. 테마(`defaultThemeId` · `customTheme`) & 다국어(`locale` · `localeStrings`)

- **내장 테마**: `'dark'` / `'light'` — 런타임에 `controller.setTheme('light')`로 즉시 전환합니다.
- **브랜드 토큰 오버라이드**: `customTheme` 전달 (예: `{ accent: '#6366f1', islandRadius: '10px' }`)
- **다국어**: `'en'` / `'ko'` 내장 지원 (`controller.setLocale('ko')`) 및 `localeStrings`로 개별 문구 오버라이드 가능.

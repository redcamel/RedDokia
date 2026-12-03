# 테마 · 디자인 토큰 & 다국어 (i18n)

::: tip 라이브 예제
- <a href="../../../examples/?step=themes-and-tokens" target="_self">STEP 14 · 테마 &amp; 디자인 토큰</a>
- <a href="../../../examples/?step=i18n-and-locale" target="_self">STEP 15 · 다국어 &amp; 로케일</a>
:::

## 1. 내장 · 커스텀 테마 (`themes` + `themeTokens`)

기본 `'dark'` · `'light'` 테마 외에 `themes`로 `base: 'dark' | 'light'`를 상속하는 커스텀 테마를 등록할 수 있습니다.

### 토큰 병합 우선순위 (Cascade)

토큰은 아래 순서로 덮어씌워집니다.

```text
1. 내장 베이스 팔레트 ('dark' 또는 'light')
   ↓
2. themeTokens (모든 테마에 공통 적용되는 기본 브랜드 토큰)
   ↓
3. themes[activeThemeId] (현재 활성 테마 전용 토큰 — 최우선)
```

::: tip 내장 `dark` / `light` 개별 커스터마이징
`themes` 안에 `dark`, `light` 키를 직접 지정하면 새 테마 ID를 만들지 않고도 다크·라이트 모드별 브랜드 액센트 색상을 다르게 지정할 수 있습니다.
:::

::: code-group

```tsx [React]
import { RedDokia } from 'reddokia/react';

<RedDokia
  views={views}
  layout={layout}
  themeTokens={{ islandRadius: '10px' }}
  themes={{
    dark: { accent: '#818cf8' },
    light: { accent: '#4f46e5' },
    ocean: {
      base: 'dark',
      islandRadius: '16px', // ocean 활성 시 공통 10px 대신 16px 적용
      shellBg: '#07131f',
      panelBg: '#0c1f33',
      contentsBg: '#0a1929',
      groupHeaderBg: '#102840',
      accent: '#38bdf8',
      border: '#1e3a5f',
    },
    warmPaper: {
      base: 'light',
      islandRadius: '6px',
      shellBg: '#f5efe6',
      panelBg: '#fbf8f3',
      contentsBg: '#fffdf9',
      groupHeaderBg: '#efe7da',
      accent: '#b45309',
      border: '#dfd3c3',
    },
  }}
/>
```

```vue [Vue 3]
<template>
  <RedDokia
    :views="views"
    :layout="layout"
    :theme-tokens="{ islandRadius: '10px' }"
    :themes="themes"
  />
</template>
```

```svelte [Svelte 5]
<RedDokia
  views={views}
  layout={layout}
  themeTokens={{ islandRadius: '10px' }}
  {themes}
/>
```

```ts [Vanilla TS]
const dock = new RedDokia(container, {
  views,
  layout,
  themeTokens: { islandRadius: '10px' },
  themes: {
    ocean: { base: 'dark', accent: '#38bdf8', shellBg: '#07131f' },
  },
});

dock.setTheme('ocean'); // 메인 창 + 열려 있는 모든 OS 팝아웃 창 동시 전환
```

:::

### 주요 디자인 토큰 레퍼런스

| 토큰 키 | CSS 변수 | 용도 |
| :--- | :--- | :--- |
| `shellBg` | `--rd-shell-bg` | 최외곽 워크벤치 배경 |
| `topBarBg` / `edgeBarBg` | `--rd-topbar-bg`, `--rd-edgebar-bg` | TopBar 및 EdgeBar 레일 배경 |
| `groupHeaderBg` | `--rd-group-header-bg` | 탭 그룹 헤더 바 배경 |
| `contentsBg` / `panelBg` | `--rd-contents-bg`, `--rd-panel-bg` | 중앙 본문 및 사이드 패널 표면 |
| `accent` / `accentSecondary` | `--rd-accent`, `--rd-accent-secondary` | 주 강조색 및 보조 강조색 |
| `border` | `--rd-border` | 패널 경계선 및 구분선 |
| `textMain` / `textMuted` | `--rd-text-main`, `--rd-text-muted` | 본문 및 보조 텍스트 색상 |
| `islandRadius` | `--rd-island-radius` | 아일랜드 패널 모서리 곡률 |
| `fontSans` / `fontMono` | `--rd-font-sans`, `--rd-font-mono` | UI 기본 / 고정폭 폰트 스택 |

## 2. 패널 모서리 형태 (`panelShape`)

`panelShape` prop 또는 `controller.setPanelShape()`를 통해 둥근 아일랜드 카드(`'rounded'`, 기본값)와 직각 IDE 스타일(`'sharp'`) 사이를 즉시 전환할 수 있습니다. 변경 사항은 메인 워크벤치와 열려 있는 모든 OS 팝아웃 창에 동시 동기화됩니다.

| 값 | 모서리 곡률 | 그룹 그림자 | 스타일 |
| :--- | :--- | :--- | :--- |
| `'rounded'` *(기본값)* | `10px` (`--rd-island-radius`) | 은은한 카드 그림자 | 모던 JetBrains 스타일 아일랜드 패널 |
| `'sharp'` | `0px` (그룹·헤더·플로팅 창·탭) | `none` | 각진 플랫 IDE / CAD / DAW 워크스테이션 패널 |

```tsx
<RedDokia
  views={views}
  layout={layout}
  panelShape="sharp"
/>
```

```ts
// 컨트롤러를 통한 런타임 전환
controller.setPanelShape('sharp');
controller.getPanelShape(); // 'sharp'
controller.setPanelShape('rounded');
```

## 3. 다국어 (`locale` · `localeStrings`)

기본 내장 로케일(`'en'`, `'ko'`, `'ja'`) 외에 임의의 언어 코드(`'fr'`, `'zh-CN'` 등)를 `localeStrings`로 등록할 수 있으며 미지정 키는 `'en'`으로 폴백됩니다.

### 단일 객체 vs 언어별 `localeStrings` 맵

`localeStrings`에 단일 객체 또는 언어별 맵(`{ ko, en, ja, ... }`)을 전달하면 `controller.setLocale()` 호출 시 해당 언어 문구가 자동 적용됩니다.

```tsx
<RedDokia
  views={views}
  layout={layout}
  locale="ko"
  localeStrings={{
    ko: { closeTabTooltip: '탭 닫기 (Custom)' },
    en: { closeTabTooltip: 'Close Tab (Custom)' },
    ja: { closeTabTooltip: 'タブを閉じる (Custom)' },
    fr: { closeTab: 'Fermer', closeTabTooltip: 'Fermer l’onglet' },
    'zh-CN': { closeTab: '关闭', closeTabTooltip: '关闭标签页' },
  }}
/>
```

::: info 패널 내부 콘텐츠 다국어 동기화
패널 컴포넌트에서 `controller.getLocale()`을 읽으면 RedDokia 내장 우클릭 메뉴·툴팁과 함께 패널 본문 및 탭 제목(`controller.updateView`)도 한 번에 동기화할 수 있습니다.
:::

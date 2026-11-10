# 테마 & 다국어

격리된 스코프 스타일 원리와 내장 다크·라이트 테마, 커스텀 디자인 토큰(`--rd-*`), 한·영 다국어 설정 방법을 설명합니다.

---

## 스코프 스타일 동작 원리

`RedDokia`의 모든 스타일은 `.reddokia-root` 컨테이너 내부로만 제한되며 `:where(...)` 제로 특이도 리셋을 사용합니다.

- 호스트 애플리케이션의 전역 CSS나 Tailwind, CSS Modules 설정에 영향을 주지 않습니다.
- 패널 내부에 렌더링되는 사용자 컴포넌트에서도 `--rd-*` CSS 변수를 참조해 워크벤치와 자연스럽게 어울리는 배경색·보더·텍스트 색상을 맞출 수 있습니다.

---

## 테마 전환 및 커스텀 토큰 (`RedDokiaTheme`)

기본으로 `'dark'`(기본값)와 `'light'` 두 가지 테마가 내장되어 있습니다. `defaultThemeId`로 초기 테마를 지정하고, 런타임에는 `controller.setTheme('light')`로 전환합니다.

브랜드 색상에 맞게 일부 토큰만 덮어쓰려면 `customTheme`을 전달하고, 아예 새로운 테마 프리셋을 추가하려면 `themes` 맵을 전달하세요.

```tsx
<RedDokiaWorkbench
  defaultThemeId="dark"
  customTheme={{
    islandGap: 4,
    islandRadius: '8px',
    accent: '#6366f1',
    accentTeal: '#14b8a6',
    editorBg: '#0f1117',
    panelBg: '#141720'
  }}
  views={views}
  defaultLayout={defaultLayout}
/>
```

### 주요 CSS 변수 및 테마 속성 매핑표

| `RedDokiaTheme` 속성 | 대응 CSS 변수 | 용도 |
| :--- | :--- | :--- |
| `shellBg` | `--rd-shell-bg` | 최외곽 워크벤치 바닥 배경색 (패널 간격 노출 영역) |
| `toolbarBg` | `--rd-toolbar-bg` | 상단 바 및 하단 상태바 배경색 |
| `stripeBg` | `--rd-stripe-bg` | 좌·우 외곽 사이드 레일 배경색 |
| `groupHeaderBg` | `--rd-group-header-bg` | 그룹 상단 탭 바 배경색 |
| `editorBg` | `--rd-editor-bg` | 중앙 문서 그룹 본문 배경색 |
| `panelBg` | `--rd-panel-bg` | 주변 도구 패널 본문 배경색 |
| `tabActiveBg` | `--rd-tab-active-bg` | 선택된 활성 탭 배경색 |
| `border` | `--rd-border` | 그룹·툴바·메뉴 기본 테두리 색상 |
| `accent` | `--rd-accent` | 활성 탭 강조선 및 포커스 링 주 색상 |
| `accentTeal` | `--rd-accent-teal` | 드로어·플로팅 창 보조 포인트 색상 |
| `textMain` / `textMuted` | `--rd-text-main` / `--rd-text-muted` | 기본 텍스트 및 보조 텍스트 색상 |
| `islandGap` / `islandRadius` | `--rd-island-radius` | 패널 그룹 간 픽셀 간격(`0`이면 밀착) 및 모서리 둥글기 |
| `fontSans` / `fontMono` | `--rd-font-sans` / `--rd-font-mono` | 기본 UI 폰트 및 단축키·배지용 고정폭 폰트 |
| `colorWarning` / `colorSuccess` / `colorDanger` | `--rd-color-warning` / `--rd-color-success` / `--rd-color-danger` | 미저장·정상·위험 액션 상태 색상 |

---

## 다국어 지원 (`locale` & `localeStrings`)

내장 메뉴, 탭 우클릭 컨텍스트 메뉴, 커맨드 팔레트, 상태바, 드래그 안내 문구는 한국어(`'ko'`)와 영어(`'en'`)를 기본 지원합니다.

- 초기 언어는 `locale="ko"` 또는 `locale="en"`으로 지정하며, 런타임 중 `controller.setLocale('en')`으로 즉시 전환할 수 있습니다.
- 특정 메뉴 이름이나 안내 문구만 앱 용어에 맞게 바꾸려면 `localeStrings`에 원하는 키만 부분 전달하세요.

```tsx
<RedDokiaWorkbench
  locale="ko"
  localeStrings={{
    emptyCenterMessage: '좌측 파일 목록에서 편집할 문서를 선택하세요.',
    palettePlaceholder: '파일 또는 워크스페이스 명령 검색...'
  }}
  views={views}
  defaultLayout={defaultLayout}
/>
```

---

## 관련 자료

- **라이브 예제**: <a href="../../../examples/#step29-themes-i18n" target="_blank" rel="noopener">Step 29 · 테마 토큰 커스터마이징 & 런타임 다국어 전환 ↗</a>
- **API 명세**: [`RedDokiaTheme`](../api/interfaces/RedDokiaTheme) · [`REDDOKIA_THEMES`](../api/variables/REDDOKIA_THEMES) · [`RedDokiaLocaleStrings`](../api/interfaces/RedDokiaLocaleStrings)

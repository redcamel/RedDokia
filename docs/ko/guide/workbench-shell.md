# 워크벤치 쉘 & 커맨드

상단 바·하단 상태바·탭 헤더 UI를 앱에 맞게 확장하고, 내장 커맨드 팔레트(`Ctrl/Cmd + K`)와 레이아웃 프리셋을 등록하는 방법을 설명합니다.

---

## 상단 바 · 사이드 레일 · 상태바 구성

`<RedDokiaWorkbench />`는 기본적으로 상단 바, 좌·우 사이드 레일, 하단 상태바를 함께 표시합니다. 각 영역은 개별 prop으로 숨기거나 우측 슬롯에 커스텀 UI를 주입할 수 있습니다.

```tsx
<RedDokiaWorkbench
  title="Shader Studio"
  logoText="SS"
  showTopBar={true}
  showLeftEdgeBar={true}
  showRightEdgeBar={true}
  showStatusBar={true}
  views={views}
  defaultLayout={defaultLayout}
  renderTopBarRight={({ controller }) => (
    <button onClick={() => controller.openCommandPalette()}>
      명령 검색
    </button>
  )}
  renderStatusBarRight={() => <span>WebGPU Ready · 60 FPS</span>}
/>
```

---

## 커스텀 탭 · 그룹 헤더 · 우클릭 메뉴 확장

기본 탭 외형을 유지한 채 상태 아이콘만 덧붙이거나, 그룹 우측에 도메인 전용 버튼과 우클릭 메뉴 항목을 추가할 수 있습니다.

| Prop | 용도 |
| :--- | :--- |
| `renderTab` | 개별 탭 요소를 커스터마이징합니다. 인자로 전달되는 `defaultTab`을 감싸거나 완전히 대체할 수 있습니다. |
| `renderGroupHeaderActions` | 각 그룹 탭 바 우측에 추가 액션 버튼(예: `+ 새 탭`)을 렌더링합니다. |
| `showGroupHeaderActions` | 그룹 헤더 우측의 내장 분할·플로팅·최대화 아이콘 상시 노출 여부입니다. 기본값은 `false`(드래그 및 탭 우클릭 메뉴 사용)이며 `true`로 켜둘 수 있습니다. |
| `getTabContextMenuItems` | 탭을 우클릭했을 때 기본 메뉴 하단에 추가할 커스텀 항목(`RedDokiaTabContextMenuItem[]`)을 반환합니다. |
| `onDuplicateView` | 탭이 하나뿐인 그룹을 분할할 때 새 영역에 복제 뷰 인스턴스를 생성해 반환하는 팩토리 콜백입니다. |

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  renderGroupHeaderActions={({ group, controller }) =>
    group.isCenterRootGroup ? (
      <button onClick={() => controller.openView(`doc-${Date.now()}`, { templateId: 'doc' })}>
        + 새 문서
      </button>
    ) : null
  }
  getTabContextMenuItems={({ viewId, controller }) => [
    {
      id: 'copy-id',
      label: `뷰 ID 복사 (${viewId})`,
      dividerBefore: true,
      action: () => navigator.clipboard?.writeText(viewId)
    },
    {
      id: 'force-close',
      label: '탭 닫기',
      danger: true,
      action: () => controller.closeView(viewId)
    }
  ]}
/>
```

---

## 커맨드 팔레트(`commands`) & 레이아웃 프리셋(`presets`)

`commands`와 `presets` 배열을 전달하면 `Ctrl/Cmd + K` 커맨드 팔레트 및 상단 `Layout` 드롭다운 메뉴에 자동으로 통합됩니다.

```tsx
import type { RedDokiaCommandItem, RedDokiaLayoutPreset } from 'reddokia';

const commands: RedDokiaCommandItem[] = [
  {
    id: 'build-project',
    category: 'Build',
    label: '프로젝트 셰이더 컴파일',
    shortcut: 'Ctrl+Shift+B',
    icon: 'Play',
    action: () => console.log('Compiling...')
  }
];

const presets: RedDokiaLayoutPreset[] = [
  {
    id: 'coding',
    label: '코드 집중 레이아웃',
    description: '탐색기와 에디터 중심 2분할',
    layout: {
      type: 'row',
      children: [
        { edgeSlot: 'left-top', size: 220, views: ['explorer'] },
        { centerStage: true, size: 780, views: ['editor'] }
      ]
    }
  },
  {
    id: 'debug',
    label: '디버깅 레이아웃',
    createLayout: () => ({
      type: 'col',
      children: [
        { centerStage: true, size: 65, views: ['editor'] },
        { edgeSlot: 'bottom', size: 35, views: ['terminal'] }
      ]
    })
  }
];
```

---

## 관련 자료

- **라이브 예제**:
  - <a href="../../../examples/#step09-shell-chrome" target="_blank" rel="noopener">Step 09 · 워크벤치 쉘 & 상·하단 커스텀 슬롯 ↗</a>
  - <a href="../../../examples/#step10-command-presets" target="_blank" rel="noopener">Step 10 · 커맨드 팔레트 & 레이아웃 프리셋 ↗</a>
  - <a href="../../../examples/#step18-custom-tab" target="_blank" rel="noopener">Step 18 · 커스텀 탭 렌더러 (`renderTab`) ↗</a>
  - <a href="../../../examples/#step19-header-context-menu" target="_blank" rel="noopener">Step 19 · 그룹 헤더 액션 & 우클릭 메뉴 확장 ↗</a>
- **API 명세**: [`RedDokiaCommandItem`](../api/interfaces/RedDokiaCommandItem) · [`RedDokiaLayoutPreset`](../api/interfaces/RedDokiaLayoutPreset) · [`RedDokiaTabRenderProps`](../api/interfaces/RedDokiaTabRenderProps)

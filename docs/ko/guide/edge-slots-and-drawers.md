# 사이드 슬롯 & 드로어

좌·우·하단 5방향 외곽 도구 슬롯(`edgeSlot`)을 구성하고, 고정 분할 방식과 오버레이 드로어(`edgeDrawerSlots`) 방식을 전환하는 방법을 설명합니다.

---

## 5방향 외곽 도구 슬롯 (`edgeSlot`)

`<RedDokiaWorkbench />`는 좌측 상·하단, 우측 상·하단, 중앙 하단까지 총 5개의 도구 슬롯을 제공합니다. 레이아웃 스키마의 그룹에 `edgeSlot` 속성을 지정하면 외곽 사이드 레일(EdgeBar) 및 하단 상태바의 토글 버튼과 자동으로 연결됩니다.

```text
┌────────┬──────────────────────────────┬────────┐
│left-top│                              │right-  │
│        │         centerStage          │top     │
├────────┤       (중앙 작업 영역)        ├────────┤
│left-   │                              │right-  │
│bottom  ├──────────────────────────────┤bottom  │
│        │            bottom            │        │
└────────┴──────────────────────────────┴────────┘
```

| `edgeSlot` 값 | 연결되는 레일 위치 | 주요 활용 예 |
| :--- | :--- | :--- |
| `'left-top'` | 좌측 레일 상단 (`Ctrl/Cmd + B`) | 파일 탐색기, 프로젝트 트리, 씬 계층 |
| `'left-bottom'` | 좌측 레일 하단 | 문서 아웃라인, 북마크, 레이어 목록 |
| `'right-top'` | 우측 레일 상단 | 속성 인스펙터, AI 어시스턴트 |
| `'right-bottom'` | 우측 레일 하단 | 히스토리, 메타데이터 프리뷰 |
| `'bottom'` | 하단 상태바 (`Ctrl/Cmd + J`) | 터미널, 콘솔 로그, 에셋 브라우저 |

사용자는 드래그 앤 드롭으로 일반 탭을 외곽 레일 아이콘 위에 놓아 해당 슬롯의 도구 탭으로 바로 편입시킬 수도 있습니다.

---

## 고정 분할 vs 오버레이 드로어 (`edgeDrawerSlots`)

각 `edgeSlot`은 두 가지 표시 모드 중 하나로 동작합니다.

1. **고정 분할 모드 (기본값)**: 패널을 펼치면 분할 그리드 내부 공간을 차지하며 중앙 영역 폭이 함께 조절됩니다.
2. **오버레이 드로어 모드 (Slide-Over Drawer)**: 패널이 중앙 작업 영역 위로 겹쳐서 슬라이드 오픈됩니다. 중앙 3D 뷰포트나 코드 에디터의 픽셀 크기를 바꾸지 않고 보조 도구를 잠시 열 때 유용합니다.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  // 초기부터 오버레이 드로어로 열릴 슬롯 지정
  edgeDrawerSlots={['right-top', 'bottom']}
/>
```

실행 중에는 드로어 헤더의 핀 아이콘을 클릭하거나 `controller.toggleEdgeSlotDrawer('right-top')`를 호출해 두 모드를 실시간으로 전환할 수 있습니다.

---

## 반응형 자동 접힘 (`responsiveCollapse`)

브라우저 창 폭이나 높이가 좁아질 때 주변 사이드바와 하단 패널을 순차적으로 접어 중앙 작업 영역을 확보할 수 있습니다. 창을 다시 넓히면 경계선 깜빡임을 막기 위해 여유 폭(`hysteresisPx`, 기본 `32px`)을 지나면 원래 상태로 자동 복원됩니다.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  responsiveCollapse={{
    enabled: true,
    rightCollapseWidth: 920,   // 폭 920px 미만 시 우측 슬롯 자동 접힘
    leftCollapseWidth: 680,    // 폭 680px 미만 시 좌측 슬롯 자동 접힘
    bottomCollapseHeight: 480, // 높이 480px 미만 시 하단 슬롯 자동 접힘
    hysteresisPx: 32
  }}
/>
```

---

## 관련 자료

- **라이브 예제**:
  - <a href="../../../examples/#step06-edge-slots" target="_blank" rel="noopener">Step 06 · 5방향 사이드 슬롯 바인딩 ↗</a>
  - <a href="../../../examples/#step07-slide-drawer" target="_blank" rel="noopener">Step 07 · 오버레이 드로어 전환 ↗</a>
  - <a href="../../../examples/#step28-responsive-collapse" target="_blank" rel="noopener">Step 28 · 반응형 자동 접힘 정책 ↗</a>
- **API 명세**: [`EdgeSlot`](../api/type-aliases/EdgeSlot) · [`ResponsiveCollapsePolicy`](../api/interfaces/ResponsiveCollapsePolicy)

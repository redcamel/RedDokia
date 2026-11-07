# SPEC 07: 메인 탭 배지(`badge`), 테마 토큰 100% 동기화 및 탭 오버플로우 드롭다운 명세

> **목표 점수**: 탭 상태 & 테마 & 다중 탭 오버플로우 **7.0 → 10.0 / 10**
> **대상 파일**: `../src/components/RedDokiaWorkbench.tsx`, `src/components/GroupTabHeader.tsx` (신규 추출)

---

## 1. 해결해야 할 핵심 문제 (Problem Statement)

1. **메인 그룹 탭에서 `RedDokiaViewSpec.badge` 렌더링 누락**:
   - 현재 `WorkbenchEdgeBar`에는 `v.badge`가 표시되지만, 정작 메인 그리드의 그룹 탭 헤더에는 `v.badge`를 렌더링하는 JSX가 누락되어 `controller.updateView(id, { badge: 'MOD' })`를 호출해도 탭에 배지가 나타나지 않는다.
2. **탭 헤더 배경색/보더의 하드코딩으로 인한 커스텀 테마 불일치**:
   - `RedDokiaTheme`에 `tabActiveBg`, `tabInactiveBg`, `accent`, `textMain`, `textMuted` 토큰이 정의되어 있음에도, 탭 엘리먼트가 `bg-[#1E1F22]`, `bg-[#2B2D30]/70`, `border-[#3574F0]`를 하드코딩하고 있어 커스텀 테마(`Cyber Crimson`, `Light` 등) 적용 시 탭 색상이 테마와 어긋난다.
3. **다중 탭 오버플로우 시 탐색 불가 (`+N` 드롭다운 및 자동 스크롤 부재)**:
   - 한 그룹에 탭이 많이 열려 가로 폭을 초과하면 스크롤바 없이 잘려 보이며, 어떤 탭들이 숨겨져 있는지 확인하고 즉시 전환할 수 있는 **오버플로우 탭 목록 드롭다운(`▾`)**이 없다.
   - 또한 프로그래밍 방식(`controller.openView`)이나 단축키로 화면 밖의 탭을 활성화했을 때 해당 탭이 보이도록 자동 스크롤(`scrollIntoView`)되지 않는다.

---

## 2. 상세 아키텍처 및 구현 명세

### 2.1 테마 토큰 100% 바인딩 및 `badge` 렌더링
각 탭 아이템의 스타일과 구조를 다음과 같이 표준화한다:
- **활성 탭 스타일**:
  - `backgroundColor: activeTheme.tabActiveBg`
  - `color: activeTheme.textMain`
  - `borderTopColor: activeTheme.accent`
- **비활성 탭 스타일**:
  - `backgroundColor: activeTheme.tabInactiveBg`
  - `color: activeTheme.textMuted`
  - `borderTopColor: 'transparent'`
- **탭 내부 요소 배치 순서**:
  1. `<ViewIcon name={v?.icon} style={{ color: active ? activeTheme.accent : activeTheme.textMuted }} />`
  2. `<span className="truncate max-w-[160px]">{v?.title || vId}</span>`
  3. **`v?.badge` 배지 칩 (신규 추가)**:
     ```tsx
     {v?.badge && (
       <span
         style={{
           backgroundColor: `${activeTheme.accent}26`,
           color: activeTheme.accentTeal || activeTheme.accent
         }}
         className="px-1 py-0.2 rounded text-[9px] font-mono font-semibold leading-tight shrink-0"
       >
         {v.badge}
       </span>
     )}
     ```
  4. 우측 상태 버튼 (`pinned` 핀 아이콘 / `dirty` 점 `●` ↔ 호버 시 `X` / 일반 닫기 `X`)

### 2.2 활성 탭 자동 스크롤 (`scrollIntoView`)
- 그룹의 `activeViewId`가 변경될 때마다 해당 탭 DOM 엘리먼트(`[data-reddokia-tab-id="${activeViewId}"]`)가 탭 리스트 스크롤 컨테이너의 가시 영역 밖에 있다면 `tabEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })`를 호출하여 활성 탭이 항상 화면 안에 들어오도록 보장한다.

### 2.3 탭 오버플로우 드롭다운 메뉴 (`▾` 버튼)
- 그룹 내 탭이 2개 이상일 때, 탭바 우측 액션 영역(`renderGroupHeaderActions` 좌측)에 컴팩트한 **탭 목록 드롭다운 트리거(`ChevronDown` 아이콘 + 탭 개수 배지 `group.views.length`)**를 제공한다.
- 클릭 시 해당 그룹에 속한 전체 탭 목록(`group.views`)을 팝오버로 표시하며:
  - 현재 활성 탭 강조 표시(`Check`)
  - 각 탭의 아이콘, 제목, `badge`, `pinned`(`📌`), `dirty`(`●`) 표시
  - 항목 클릭 시 즉시 해당 탭 활성화 + 자동 스크롤
  - 우측 `X` 버튼으로 드롭다운 안에서 바로 개별 탭 닫기 지원 (`pinned` 및 `closable: false` 제외)

---

## 3. 안전성 및 성능 검증 (Verification Checklist)
- [x] **Zero-Allocation 준수**: 탭 오버플로우 팝오버는 사용자가 `▾` 버튼을 클릭했을 때(`openOverflowGroupId === group.id`)만 조건부 렌더링되므로 평상시나 Sash 리사이즈 중에는 오버헤드가 0이다.
- [x] **드래그 히트 테스트 호환성**: 탭바의 `tabListDomRefs` 내부 자식들은 여전히 순수 탭 엘리먼트(`[data-reddokia-tab="true"]`)만 유지되므로 `hitTester.ts` 및 실측 DOM 탭 삽입 인덱스 계산과 100% 호환된다.

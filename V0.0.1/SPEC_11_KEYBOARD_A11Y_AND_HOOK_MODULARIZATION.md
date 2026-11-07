# SPEC 11: IDE 표준 키보드 네비게이션, WAI-ARIA 접근성 및 포인터 로직 모듈화 명세

> **목표 점수**: 키보드 네비게이션 & 접근성 (A11y) 및 코드 유지보수성 **6.5 → 10.0 / 10**
> **대상 파일**: `../src/components/RedDokiaWorkbench.tsx`, `src/core/sashResizeController.ts` (신규), `src/core/tabDragController.ts` (신규)

---

## 1. 해결해야 할 핵심 문제 (Problem Statement)

1. **그룹 내 탭 전환 및 닫기 키보드 단축키 부재**:
   - 현재 전역 단축키는 `Ctrl+K`, `Ctrl+B`, `Ctrl+J`, `Shift+Esc` 4개뿐이어서, 키보드만으로 활성 그룹의 이전/다음 탭으로 이동하거나 탭을 닫을 수 없다.
2. **WAI-ARIA 시맨틱 속성 부족**:
   - 탭바(`role="tablist"`), 개별 탭(`role="tab"`, `aria-selected`, `aria-controls`), 뷰 포털 패널(`role="tabpanel"`, `aria-labelledby`), Sash(`role="separator"`, `aria-orientation`) 속성이 명시되지 않아 스크린 리더 및 웹 접근성 감사(Lighthouse A11y)에서 감점 요인이 된다.
3. **`RedDokiaWorkbench.tsx` 내 인라인 포인터 핸들러 비대화**:
   - `handleSashPointerDown`(1D/2D Sash 리사이즈)과 `handleTabPointerDown`(탭/그룹 드래그 앤 드롭)이 컴포넌트 내부에 400줄 이상 인라인으로 작성되어 있어 가독성을 해친다.

---

## 2. 상세 아키텍처 및 구현 명세

### 2.1 IDE 표준 탭 키보드 단축키 확장
`enableShortcuts={true}`일 때 다음 단축키를 추가로 지원한다 (브라우저 기본 탭 단축키인 `Ctrl+W`, `Ctrl+Tab`과 충돌하지 않는 안전한 조합 사용):
- **`Alt + ]` (또는 `Alt + ArrowRight`)**: 현재 활성 그룹(`activeGroupId`) 내 **다음 탭** 활성화 (마지막 탭이면 첫 번째 탭으로 순환)
- **`Alt + [` (또는 `Alt + ArrowLeft`)**: 현재 활성 그룹 내 **이전 탭** 활성화
- **`Alt + W`**: 현재 활성 그룹의 **활성 탭 닫기** (`pinned` 및 `closable: false`, `onBeforeCloseView` 가드 동일 적용)
- **`Alt + F`**: 현재 활성 탭을 **플로팅 창으로 분리 (`SPEC 10` 연동)** 또는 그리드로 복귀

### 2.2 WAI-ARIA 표준 시맨틱 마크업 적용
- **그룹 탭 리스트 컨테이너**: `role="tablist"` `aria-label={group.id}`
- **개별 탭 아이템**:
  - `id={`reddokia-tab-${vId}`}`
  - `role="tab"`
  - `tabIndex={active ? 0 : -1}`
  - `aria-selected={active}`
  - `aria-controls={`reddokia-panel-${vId}`}`
- **뷰 포털 아이템**:
  - `id={`reddokia-panel-${viewId}`}`
  - `role="tabpanel"`
  - `aria-labelledby={`reddokia-tab-${viewId}`}`
  - `aria-hidden={!isVisible}`
- **Sash 핸들**:
  - `role="separator"`
  - `aria-orientation={sash.orientation}`

### 2.3 포인터 컨트롤러 모듈 분리 (`../src/core`)
- `../src/core/sashResizeController.ts`:
  - X축 및 Y축 전용 정적 `TypedArray` 스크래치 버퍼(`_sashActiveMaskX/Y`, `_sashInitialPxX/Y` 등)와 1D Sash 리사이즈 및 2D Corner 교차점 리사이즈 수학 연산을 순수 함수로 캡슐화한다.
- 이를 통해 `RedDokiaWorkbench.tsx`는 상태와 렌더링 연결만 담당하는 깔끔한 오케스트레이터로 유지된다.

---

## 3. 안전성 및 호환성 검증 (Verification Checklist)
- [x] **입력 필드(`input`, `textarea`, `contenteditable`) 포커스 시 단축키 간섭 방지**:
  - 사용자가 에디터나 텍스트 입력창 안에서 타이핑 중일 때 `Alt + Left/Right` 또는 `Alt + [/]`가 텍스트 커서 이동과 충돌하지 않도록, `e.target`이 `INPUT`, `TEXTAREA`, `isContentEditable`인 경우 `Ctrl+K` / `Shift+Esc`를 제외한 `Alt` 조합 단축키는 무시하도록 가드를 둔다.

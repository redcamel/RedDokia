# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07-production-edge-cases.spec.ts >> 07 · Production Edge-Cases (Native DnD, 35-Tab Stress, Mobile Clamp, HiDPI 2x) >> docks an external HTML5 draggable asset/file via onExternalNativeDrop with live drop preview
- Location: tests\e2e\07-production-edge-cases.spec.ts:4:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.reddokia-root').locator('.rd-tab').filter({ hasText: /Asset_Scene\.glb/i })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.reddokia-root').locator('.rd-tab').filter({ hasText: /Asset_Scene\.glb/i }) with timeout 5000ms
  - waiting for locator('.reddokia-root').locator('.rd-tab').filter({ hasText: /Asset_Scene\.glb/i })

```

```yaml
- banner:
  - button "커리큘럼 사이드바 접기"
  - link "RedDokia":
    - /url: /RedDokia/
  - text: v0.1.0
  - button "이전 예제 (Alt + [)"
  - text: 12/15
  - button "다음 예제 (Alt + ])"
  - navigation "Current example breadcrumb": Tutorial 📑 Track 3 · 탭 라이프사이클 & 런타임 제어
  - group "Playground language":
    - button "KO"
    - button "EN"
  - button "Code"
  - link "Docs":
    - /url: /RedDokia/docs/ko/index.html
- complementary:
  - textbox "검색 (edgebar, fixed, floating, popout...)"
  - text: TUTORIAL (15) 🌱 Track 1 · 코어 레이아웃 & 크기 제약
  - button "01 Hello World"
  - button "02 멀티 탭 그룹 & 그룹 객체 설정"
  - button "03 다중 중첩 분할"
  - button "04 크기 제약"
  - button "05 그룹 보호 옵션"
  - text: 🛠️ Track 2 · 워크벤치 쉘 & 디자인 커스터마이징
  - button "06 외곽 툴 윈도우 바(EdgeBar)"
  - button "07 상단바(TopBar) · 상태바(StatusBar) & 우측 커스텀 액션 슬롯"
  - button "08 그룹 헤더 커스텀 액션(renderGroupActions) & 탭 우클릭 컨텍스트 메뉴 확장"
  - button "09 내장 테마 전환(setTheme) · 브랜드 디자인 토큰(customTheme) & 다국어(locale / localeStrings)"
  - text: 📑 Track 3 · 탭 라이프사이클 & 런타임 제어
  - button "10 고정 탭(pinned) · 미저장 도트(dirty ●) · 실시간 배지(badge) & 일괄 닫기"
  - button "11 비동기 탭 닫기 보호 모달 (onBeforeCloseView Promise 인터셉터)"
  - button "12 외부 컨트롤러 제어(ref / setLayout) & 런타임 동적 파라미터 탭 생성(params)"
  - text: 🚀 Track 4 · 멀티 윈도우 & 레이아웃 영속성
  - button "13 플로팅 윈도우(Tear-Off) 분리 & 이동 시 컴포넌트 상태 100% 보존"
  - button "14 멀티 모니터 OS 브라우저 창 팝아웃 (popoutView · popoutGroup · 본체 복귀)"
  - button "15 자동 저장(storageKey) & JSON 스냅샷 직렬화·복원(exportLayoutJson / importLayoutJson)"
- main:
  - region "Interactive Example Guide":
    - text: STEP 12
    - heading "외부 컨트롤러 제어(ref / setLayout) & 런타임 동적 파라미터 탭 생성(params)" [level=1]
    - tablist "Target framework runtime":
      - tab "React" [selected]
      - tab "Vue"
      - tab "Svelte"
      - tab "Vanilla"
    - button "Reset"
    - button "Toggle telemetry"
    - button "Collapse guide"
    - list:
      - listitem: ref / onReady — 외부 툴바에서 활성 그룹 분할(splitGroup), 사이드 패널 토글(toggleSidePanel), Zen 최대화(toggleMaximizeGroup), 레이아웃 전환(setLayout) 및 초기화(resetLayout)를 제어합니다.
      - listitem: openView · startExternalDrag() · onExternalNativeDrop — 클릭·포인터 드래그·OS 파일 탐색기(HTML5 DnD)를 통해 동적 파라미터 탭을 그리드 5방향 어디든 즉시 도킹합니다.
    - text: API
    - code: ref / onReady
    - code: "openView(id, { templateId, params })"
    - code: startExternalDrag()
    - code: onExternalNativeDrop
    - code: splitGroup()
    - code: toggleSidePanel()
    - code: setLayout() / resetLayout()
    - code: toggleMaximizeGroup()
  - button "Split Right"
  - button "Zen Maximize"
  - button "+ Spawn Tab from Toolbar"
  - button "⋮⋮ Drag Widget to Dock"
  - text: 📄 Drop File / Asset
  - button "Toggle Left"
  - button "Focus Layout"
  - button "Reset"
  - complementary:
    - button "Spawner"
  - main "Workspace docking grid":
    - region "Panel group group-editor-1":
      - tablist:
        - 'tab "Entity Detail #1" [selected]':
          - text: "Entity Detail #1"
          - button "탭 닫기"
      - tabpanel:
        - 'heading "Entity Detail #1 (entity-template)" [level=3]':
          - text: "Entity Detail #1 ("
          - code: entity-template
          - text: )
        - list:
          - listitem:
            - code: params.entityName
            - text: ":"
            - strong: PlayerRig
          - listitem:
            - code: params.hp
            - text: ":"
            - strong: "100"
        - text: "{ \"entityName\": \"PlayerRig\", \"hp\": 100 }"
        - 'button "Dirty: OFF"'
  - complementary:
    - button "Inspector"
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | 
  3   | test.describe('07 · Production Edge-Cases (Native DnD, 35-Tab Stress, Mobile Clamp, HiDPI 2x)', () => {
  4   |   test('docks an external HTML5 draggable asset/file via onExternalNativeDrop with live drop preview', async ({
  5   |     page,
  6   |   }) => {
  7   |     await page.goto('#controller-and-dynamic-views');
  8   |     const root = page.locator('.reddokia-root');
  9   |     await expect(root).toBeVisible();
  10  | 
  11  |     const fileChip = page.locator('[data-testid="native-drag-file-chip"]');
  12  |     await expect(fileChip).toBeVisible();
  13  | 
  14  |     const targetGroup = root.locator('.rd-group').first();
  15  |     await expect(targetGroup).toBeVisible();
  16  | 
  17  |     // Perform native HTML5 drag-and-drop onto the center of the target group
  18  |     await fileChip.dragTo(targetGroup);
  19  | 
  20  |     await expect(
  21  |       root.locator('.rd-tab', { hasText: /Asset_Scene\.glb/i })
> 22  |     ).toBeVisible();
      |       ^ Error: expect(locator).toBeVisible() failed
  23  |   });
  24  | 
  25  |   test('handles 35 dynamically spawned tabs in a single group without layout blowout', async ({
  26  |     page,
  27  |   }) => {
  28  |     await page.goto('#controller-and-dynamic-views');
  29  |     const root = page.locator('.reddokia-root');
  30  |     await expect(root).toBeVisible();
  31  | 
  32  |     const spawnBtn = page.getByRole('button', {
  33  |       name: '+ Spawn Tab from Toolbar',
  34  |     });
  35  |     await expect(spawnBtn).toBeVisible();
  36  | 
  37  |     const initialGroupBox = await root.locator('.rd-group').first().boundingBox();
  38  |     expect(initialGroupBox).not.toBeNull();
  39  | 
  40  |     // Spawn 35 dynamic tabs rapidly
  41  |     for (let i = 0; i < 35; i++) {
  42  |       await spawnBtn.click();
  43  |     }
  44  | 
  45  |     const tabs = root.locator('.rd-tab');
  46  |     await expect(tabs).toHaveCount(36);
  47  | 
  48  |     // Active last tab should be selected
  49  |     const activeTab = root.locator('.rd-tab[aria-selected="true"]');
  50  |     await expect(activeTab).toHaveCount(1);
  51  |     await expect(activeTab).toContainText('Entity Detail #36');
  52  | 
  53  |     // Group container width must remain constrained (no horizontal blowout)
  54  |     const afterGroupBox = await root.locator('.rd-group').first().boundingBox();
  55  |     expect(afterGroupBox).not.toBeNull();
  56  |     expect(Math.abs(afterGroupBox!.width - initialGroupBox!.width)).toBeLessThanOrEqual(4);
  57  |   });
  58  | 
  59  |   test('clamps floating windows inside a narrow 390x844 mobile viewport without losing reachability', async ({
  60  |     page,
  61  |   }) => {
  62  |     await page.goto('#floating-and-state-keepalive');
  63  |     const root = page.locator('.reddokia-root');
  64  |     await expect(root).toBeVisible();
  65  | 
  66  |     const floatBtn = page.getByRole('button', { name: 'Float' }).first();
  67  |     await expect(floatBtn).toBeVisible();
  68  |     await floatBtn.click();
  69  | 
  70  |     const floatingWin = root.locator('.rd-floating-window').first();
  71  |     await expect(floatingWin).toBeVisible();
  72  | 
  73  |     // Shrink viewport down to narrow mobile width (390x844)
  74  |     await page.setViewportSize({ width: 390, height: 844 });
  75  |     await page.waitForTimeout(150);
  76  | 
  77  |     const gridBox = await root.locator('.rd-grid-container').boundingBox();
  78  |     const winBox = await floatingWin.boundingBox();
  79  |     expect(gridBox).not.toBeNull();
  80  |     expect(winBox).not.toBeNull();
  81  | 
  82  |     // Floating window must remain clamped inside the visible grid container
  83  |     expect(winBox!.x).toBeGreaterThanOrEqual(gridBox!.x - 2);
  84  |     expect(winBox!.width).toBeLessThanOrEqual(gridBox!.width + 2);
  85  |     expect(winBox!.x + winBox!.width).toBeLessThanOrEqual(
  86  |       gridBox!.x + gridBox!.width + 2
  87  |     );
  88  |   });
  89  | 
  90  |   test('maintains drag-to-dock and sash resize precision under 2x HiDPI deviceScaleFactor', async ({
  91  |     browser,
  92  |   }) => {
  93  |     const context = await browser.newContext({
  94  |       viewport: { width: 1280, height: 800 },
  95  |       deviceScaleFactor: 2,
  96  |       baseURL: 'http://localhost:4173/RedDokia/examples/',
  97  |     });
  98  |     const page = await context.newPage();
  99  | 
  100 |     try {
  101 |       await page.goto('#quickstart');
  102 |       const root = page.locator('.reddokia-root');
  103 |       await expect(root).toBeVisible();
  104 | 
  105 |       const groups = root.locator('.rd-group');
  106 |       const tabs = root.locator('.rd-tab');
  107 |       await expect(groups).toHaveCount(2);
  108 |       await expect(tabs).toHaveCount(2);
  109 | 
  110 |       const firstTabBox = await tabs.nth(0).boundingBox();
  111 |       const secondGroupBox = await groups.nth(1).boundingBox();
  112 |       expect(firstTabBox).not.toBeNull();
  113 |       expect(secondGroupBox).not.toBeNull();
  114 | 
  115 |       await page.mouse.move(
  116 |         firstTabBox!.x + firstTabBox!.width / 2,
  117 |         firstTabBox!.y + firstTabBox!.height / 2
  118 |       );
  119 |       await page.mouse.down();
  120 |       await page.mouse.move(
  121 |         secondGroupBox!.x + secondGroupBox!.width / 2,
  122 |         secondGroupBox!.y + secondGroupBox!.height / 2,
```
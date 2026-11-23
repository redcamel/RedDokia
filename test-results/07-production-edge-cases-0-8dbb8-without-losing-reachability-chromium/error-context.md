# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07-production-edge-cases.spec.ts >> 07 · Production Edge-Cases (Native DnD, 35-Tab Stress, Mobile Clamp, HiDPI 2x) >> clamps floating windows inside a narrow 390x844 mobile viewport without losing reachability
- Location: tests\e2e\07-production-edge-cases.spec.ts:59:3

# Error details

```
Error: expect(received).toBeLessThanOrEqual(expected)

Expected: <= 22
Received:    360
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - button "커리큘럼 사이드바 접기" [ref=e7] [cursor=pointer]
        - link "RedDokia" [ref=e11] [cursor=pointer]:
          - /url: /RedDokia/
          - img [aria-hidden] [ref=e12]:
            - generic [ref=e14]: RedDokia
        - generic [ref=e16]: v0.1.0
      - generic [ref=e17]:
        - button "이전 예제 (Alt + [)" [ref=e18] [cursor=pointer]
        - generic [ref=e21]: 13/15
        - button "다음 예제 (Alt + ])" [ref=e22] [cursor=pointer]
    - generic [ref=e25]:
      - navigation "Current example breadcrumb":
        - generic [ref=e26]: Tutorial
        - generic [aria-hidden] [ref=e27]: /
        - generic: 🚀 Track 4 · 멀티 윈도우 & 레이아웃 영속성
      - group "Playground language" [ref=e29]:
        - button "KO" [ref=e30] [cursor=pointer]
        - button "EN" [ref=e31] [cursor=pointer]
    - generic [ref=e32]:
      - button "Code" [ref=e33] [cursor=pointer]
      - link [ref=e39] [cursor=pointer]:
        - /url: /RedDokia/docs/ko/index.html
  - generic [ref=e42]:
    - complementary [ref=e43]:
      - textbox "검색 (edgebar, fixed, floating, popout...)" [ref=e46]
      - generic [ref=e48]:
        - generic [ref=e49]: TUTORIAL (15)
        - generic [ref=e54]:
          - generic [ref=e55]:
            - generic [ref=e56]: 🌱 Track 1 · 코어 레이아웃 & 크기 제약
            - generic [ref=e57]:
              - button "01 Hello World" [ref=e58] [cursor=pointer]:
                - generic [ref=e59]: "01"
                - generic [ref=e60]: Hello World
              - button "02 멀티 탭 그룹 & 그룹 객체 설정" [ref=e61] [cursor=pointer]:
                - generic [ref=e62]: "02"
                - generic [ref=e63]: 멀티 탭 그룹 & 그룹 객체 설정
              - button "03 다중 중첩 분할" [ref=e64] [cursor=pointer]:
                - generic [ref=e65]: "03"
                - generic [ref=e66]: 다중 중첩 분할
              - button "04 크기 제약" [ref=e67] [cursor=pointer]:
                - generic [ref=e68]: "04"
                - generic [ref=e69]: 크기 제약
              - button "05 그룹 보호 옵션" [ref=e70] [cursor=pointer]:
                - generic [ref=e71]: "05"
                - generic [ref=e72]: 그룹 보호 옵션
          - generic [ref=e73]:
            - generic [ref=e74]: 🛠️ Track 2 · 워크벤치 쉘 & 디자인 커스터마이징
            - generic [ref=e75]:
              - button "06 외곽 툴 윈도우 바(EdgeBar)" [ref=e76] [cursor=pointer]:
                - generic [ref=e77]: "06"
                - generic [ref=e78]: 외곽 툴 윈도우 바(EdgeBar)
              - button "07 상단바(TopBar) · 상태바(StatusBar) & 우측 커스텀 액션 슬롯" [ref=e79] [cursor=pointer]:
                - generic [ref=e80]: "07"
                - generic [ref=e81]: 상단바(TopBar) · 상태바(StatusBar) & 우측 커스텀 액션 슬롯
              - button "08 그룹 헤더 커스텀 액션(renderGroupActions) & 탭 우클릭 컨텍스트 메뉴 확장" [ref=e82] [cursor=pointer]:
                - generic [ref=e83]: "08"
                - generic [ref=e84]: 그룹 헤더 커스텀 액션(renderGroupActions) & 탭 우클릭 컨텍스트 메뉴 확장
              - button "09 내장 테마 전환(setTheme) · 브랜드 디자인 토큰(customTheme) & 다국어(locale / localeStrings)" [ref=e85] [cursor=pointer]:
                - generic [ref=e86]: "09"
                - generic [ref=e87]: 내장 테마 전환(setTheme) · 브랜드 디자인 토큰(customTheme) & 다국어(locale / localeStrings)
          - generic [ref=e88]:
            - generic [ref=e89]: 📑 Track 3 · 탭 라이프사이클 & 런타임 제어
            - generic [ref=e90]:
              - button "10 고정 탭(pinned) · 미저장 도트(dirty ●) · 실시간 배지(badge) & 일괄 닫기" [ref=e91] [cursor=pointer]:
                - generic [ref=e92]: "10"
                - generic [ref=e93]: 고정 탭(pinned) · 미저장 도트(dirty ●) · 실시간 배지(badge) & 일괄 닫기
              - button "11 비동기 탭 닫기 보호 모달 (onBeforeCloseView Promise 인터셉터)" [ref=e94] [cursor=pointer]:
                - generic [ref=e95]: "11"
                - generic [ref=e96]: 비동기 탭 닫기 보호 모달 (onBeforeCloseView Promise 인터셉터)
              - button "12 외부 컨트롤러 제어(ref / setLayout) & 런타임 동적 파라미터 탭 생성(params)" [ref=e97] [cursor=pointer]:
                - generic [ref=e98]: "12"
                - generic [ref=e99]: 외부 컨트롤러 제어(ref / setLayout) & 런타임 동적 파라미터 탭 생성(params)
          - generic [ref=e100]:
            - generic [ref=e101]: 🚀 Track 4 · 멀티 윈도우 & 레이아웃 영속성
            - generic [ref=e102]:
              - button "13 플로팅 윈도우(Tear-Off) 분리 & 이동 시 컴포넌트 상태 100% 보존" [ref=e103] [cursor=pointer]:
                - generic [ref=e104]: "13"
                - generic [ref=e105]: 플로팅 윈도우(Tear-Off) 분리 & 이동 시 컴포넌트 상태 100% 보존
              - button "14 멀티 모니터 OS 브라우저 창 팝아웃 (popoutView · popoutGroup · 본체 복귀)" [ref=e106] [cursor=pointer]:
                - generic [ref=e107]: "14"
                - generic [ref=e108]: 멀티 모니터 OS 브라우저 창 팝아웃 (popoutView · popoutGroup · 본체 복귀)
              - button "15 자동 저장(storageKey) & JSON 스냅샷 직렬화·복원(exportLayoutJson / importLayoutJson)" [ref=e109] [cursor=pointer]:
                - generic [ref=e110]: "15"
                - generic [ref=e111]: 자동 저장(storageKey) & JSON 스냅샷 직렬화·복원(exportLayoutJson / importLayoutJson)
    - main [ref=e112]:
      - region "Interactive Example Guide" [ref=e113]:
        - generic [ref=e114]:
          - generic [ref=e115]:
            - generic:
              - generic [ref=e116]: STEP 13
              - heading "플로팅 윈도우(Tear-Off) 분리 & 이동 시 컴포넌트 상태 100% 보존" [level=1] [ref=e117]
            - generic [ref=e118]:
              - tablist "Target framework runtime" [ref=e119]:
                - tab "React" [selected] [ref=e120] [cursor=pointer]
                - tab "Vue" [ref=e128] [cursor=pointer]
                - tab "Svelte" [ref=e133] [cursor=pointer]
                - tab "Vanilla" [ref=e138] [cursor=pointer]
              - generic [ref=e143]:
                - button "현재 예제 레이아웃(스토리지 포함)을 초기 상태로 리셋" [ref=e144] [cursor=pointer]
                - button "Toggle telemetry" [ref=e148] [cursor=pointer]
                - button "Collapse guide" [ref=e151] [cursor=pointer]
          - list [ref=e154]:
            - listitem [ref=e155]: "eagerMount: true — 비활성 백그라운드 탭도 초기 로드 즉시 마운트하여 백그라운드 루프나 스트림을 유지합니다."
            - listitem [ref=e156]: floatView() / Alt+Drag — 탭을 8방향 리사이즈 플로팅 창으로 분리·재도킹해도 언마운트 없이 컴포넌트 상태가 100% 보존됩니다.
          - generic [ref=e157]:
            - generic [ref=e158]: API
            - generic [ref=e159]:
              - code [ref=e160]: floatView()
              - generic [aria-hidden] [ref=e161]: ·
              - code [ref=e162]: redockFloatingGroup()
              - generic [aria-hidden] [ref=e163]: ·
              - code [ref=e164]: "eagerMount: true"
              - generic [aria-hidden] [ref=e165]: ·
              - code [ref=e166]: Zero-Unmount
      - generic:
        - generic:
          - generic:
            - generic:
              - main "Workspace docking grid":
                - region "Panel group group-editor-1" [ref=e167]:
                  - tablist [ref=e169]:
                    - tab "Floating Control" [selected] [ref=e170] [cursor=pointer]:
                      - button "탭 닫기" [ref=e176]
                  - tabpanel [ref=e181]:
                    - generic [ref=e182]:
                      - heading "Floating Control" [level=3] [ref=e183]
                      - generic [ref=e184]:
                        - button "floatView('stateful-canvas')" [ref=e185] [cursor=pointer]
                        - button "floatGroup('rightTopEdgeBar')" [ref=e186] [cursor=pointer]
                      - list [ref=e187]:
                        - listitem [ref=e188]:
                          - strong [ref=e189]: float_stateful-canvas_mwsxfd14
                          - text: · [stateful-canvas]
                          - button "Redock" [ref=e190] [cursor=pointer]
                - region "Panel group group-right-top" [ref=e191]:
                  - generic [ref=e192]:
                    - tablist [ref=e193]:
                      - tab "Dock Target" [selected] [ref=e194]
                    - button "패널 접기" [ref=e200] [cursor=pointer]
                  - tabpanel [ref=e203]:
                    - generic [ref=e204]:
                      - heading "Dock Target" [level=3] [ref=e205]
                      - list [ref=e206]:
                        - listitem [ref=e207]:
                          - text: Drag
                          - code [ref=e208]: Stateful Counter
                          - text: here to verify zero-unmount across splits
                        - listitem [ref=e209]:
                          - text: Or detach this right column into a floating window via
                          - code [ref=e210]: floatView()
                      - button "Float \"Dock Target\"" [ref=e211] [cursor=pointer]
                - separator "Resize group-editor-1 and group-right-top" [ref=e212]
                - dialog "Stateful Counter" [ref=e215]:
                  - generic [ref=e216]:
                    - tablist [ref=e217]:
                      - tab "Stateful Counter" [selected] [ref=e218] [cursor=pointer]
                    - generic [ref=e222]:
                      - button "새 브라우저 창으로 팝아웃 (Pop-out)" [ref=e223] [cursor=pointer]
                      - button "탭 닫기" [ref=e228] [cursor=pointer]
                  - tabpanel [ref=e233]:
                    - generic [ref=e234]:
                      - heading "Stateful Counter" [level=3] [ref=e235]
                      - list [ref=e236]:
                        - listitem [ref=e237]:
                          - text: "Counter:"
                          - strong [ref=e238]: "1"
                        - listitem [ref=e239]:
                          - text: "Host group:"
                          - strong [ref=e240]: float_stateful-canvas_mwsxfd14 (Floating)
                        - listitem [ref=e241]:
                          - text: Hold
                          - code [ref=e242]: Alt
                          - text: while dragging any tab to tear it off into a floating window
                      - generic [ref=e243]:
                        - textbox "Type anything here before floating..." [ref=e244]: Draft shader parameters...
                        - button "Increment (+1)" [ref=e245] [cursor=pointer]
                        - button "Re-Dock to Grid (redockFloatingGroup)" [active] [ref=e246] [cursor=pointer]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e247]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e248]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e249]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e250]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e251]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e252]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e253]
                  - generic "드래그하여 플로팅 창 크기 조절 (8방향 지원)" [ref=e254]
              - complementary [ref=e256]:
                - button "Dock Target" [expanded] [ref=e258] [cursor=pointer]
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
  22  |     ).toBeVisible();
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
> 84  |     expect(winBox!.width).toBeLessThanOrEqual(gridBox!.width + 2);
      |                           ^ Error: expect(received).toBeLessThanOrEqual(expected)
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
  123 |         { steps: 12 }
  124 |       );
  125 |       await page.mouse.up();
  126 | 
  127 |       await expect(root.locator('.rd-group')).toHaveCount(1);
  128 |       await expect(root.locator('.rd-tab')).toHaveCount(2);
  129 |     } finally {
  130 |       await context.close();
  131 |     }
  132 |   });
  133 | });
  134 | 
```
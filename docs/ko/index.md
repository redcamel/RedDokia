---
layout: home

hero:
  name: "RedDokia"
  text: "전문가용 웹 워크스페이스를 위한 도킹 레이아웃 엔진"
  tagline: "Protected CenterStage · IntelliJ 4-Corner EdgeBar · 120fps Direct-DOM · Zero-Unmount View Layer"
  actions:
    - theme: brand
      text: "시작하기 가이드 →"
      link: /ko/03_GETTING_STARTED_AND_API_GUIDE
    - theme: alt
      text: "코어 아키텍처 명세"
      link: /ko/02_CORE_ENGINE_ARCHITECTURE_SPEC
    - theme: alt
      text: "API 레퍼런스 (TypeDoc)"
      link: /ko/api/

features:
  - title: "Protected CenterStage & 5-Zone EdgeBar"
    details: "중앙 편집기/3D 캔버스는 절대 붕괴되지 않으며, 5개 Edge 슬롯(L-TOP, L-BTM, R-TOP, R-BTM, Bottom)을 Grid Push 또는 Slide-Over Drawer 모드로 실시간 전환합니다."
  - title: "Zero-Unmount Flattened View Layer"
    details: "WebGPU 3D 뷰포트, Iframe, Xterm.js 터미널 등 무거운 상태형 뷰를 트리 깊이 변경(분할·도킹·플로팅·드로어·팝아웃 전환) 시에도 React 언마운트 없이 100% 보존합니다."
  - title: "120fps Direct-DOM & Axis-Aware Constraints"
    details: "정적 TypedArray 스크래치 버퍼와 패널/그룹별 minWidth, maxWidth, minHeight, maxHeight 제약 솔버로 GC 멈춤 없는 120fps 리사이징을 보장합니다."
  - title: "Tactile UX & Zero-Config Scoped CSS"
    details: "5-Zone Dock Compass, Alt Tear-Off 분리, Escape 드래그 취소, MRU 탭 포커스, 대량 탭 닫기, 30단계 타임머신 Undo/Redo, 한/영 다국어(locale)를 별도 CSS import 없이 즉시 제공합니다."
---

## 빠른 설치 및 실행

```bash
# 의존성 설치
npm install

# 통합 개발 서버 실행 (라이브러리 + 문서 자동 빌드 + src/ 실시간 Watch)
npm run dev

# 프로덕션 전체 빌드 (dist/ + docs + dist-example/)
npm run build
```

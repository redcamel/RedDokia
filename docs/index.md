---
layout: home

hero:
  name: "RedDokia"
  text: "초고성능 웹 IDE & 3D 스튜디오 도킹 프레임워크"
  tagline: "Protected CenterStage · IntelliJ 4-Corner EdgeBar · 120fps Direct-DOM · Zero-Unmount View Layer"
  actions:
    - theme: brand
      text: "시작하기 가이드 →"
      link: /03_GETTING_STARTED_AND_API_GUIDE
    - theme: alt
      text: "코어 아키텍처 명세"
      link: /02_CORE_ENGINE_ARCHITECTURE_SPEC
    - theme: alt
      text: "API 레퍼런스 (TypeDoc)"
      link: /api/

features:
  - title: "Protected CenterStage"
    details: "중앙 편집기 및 3D 캔버스 영역은 모든 문서 탭이 닫히거나 주변 Sash를 극단적으로 드래그하더라도 절대 붕괴(Collapse)되거나 제거(Prune)되지 않습니다."
  - title: "Zero-Unmount Flattened View Layer"
    details: "WebGPU 3D 뷰포트, Iframe, Xterm.js 터미널 등 무거운 상태형 뷰를 트리 깊이 변경(분할·도킹 이동) 시에도 React 언마운트 없이 100% 보존합니다."
  - title: "120fps Direct-DOM & Zero-Allocation"
    details: "정적 TypedArray 스크래치 버퍼와 In-Place 기하학 객체 재사용을 통해 Sash 드래그 및 도킹 히트 테스트 중 가비지 컬렉션(GC) 부하를 원천 차단합니다."
  - title: "IntelliJ 4-Corner + Bottom EdgeBar"
    details: "좌상단(L-TOP), 좌하단(L-BTM), 우상단(R-TOP), 우하단(R-BTM), 하단(Bottom) 5개 Edge 슬롯 도킹과 원클릭 접기/펼치기를 기본 내장합니다."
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

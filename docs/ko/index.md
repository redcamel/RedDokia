---
layout: home

hero:
  name: "RedDokia"
  text: "전문가용 웹 워크스페이스를 위한 도킹 레이아웃 엔진"
  tagline: "화면 분할·플로팅·멀티 모니터 전환에도 상태를 그대로 유지하는 고성능 React 레이아웃 엔진"
  image:
    src: /logo-mark.svg
    alt: RedDokia
  actions:
    - theme: brand
      text: "API 레퍼런스 (TypeDoc) →"
      link: /ko/api/
    - theme: alt
      text: "라이브 예제"
      link: ../../examples/
      target: _self

features:
  - title: "중심 작업 영역 보호 & 5방향 사이드 슬롯"
    details: "모든 탭을 닫거나 사이드바를 접어도 중앙 작업 공간이 안정적으로 유지됩니다. 좌·우 상하단 및 하단의 5개 도구 슬롯을 고정 분할 또는 오버레이 드로어로 자유롭게 전환할 수 있습니다."
  - title: "언마운트 없는 뷰 상태 보존 (Zero-Unmount)"
    details: "패널을 분할하고 플로팅 창이나 별도 브라우저 창으로 분리해도 WebGPU 캔버스, Iframe, 터미널 인스턴스가 재마운트 없이 그대로 유지됩니다."
  - title: "120fps 리사이징 & 정밀한 크기 제약"
    details: "재사용 버퍼 기반 픽셀 솔버와 직접 DOM 갱신으로 드래그 중 리렌더링 부하를 없애고, 패널별 최소·최대 크기 및 고정 폭 제약을 정확하게 처리합니다."
  - title: "완성도 높은 도킹 UX & 자동 스코프 스타일"
    details: "5방향 도킹 가이드, 프리뷰·고정 탭, 레이아웃 실행 취소(Undo/Redo), 한·영 다국어 UI와 테마 토큰을 별도 CSS 설정 없이 바로 사용할 수 있습니다."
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

---
name: reddokia-docs
description: >-
  Workflow for maintaining TypeDoc JSDoc annotations in RedDokia source files (src/), updating architecture and API markdown documentation in docs/, and generating API reference documentation. Use when documenting new features, updating API specs, or building documentation.
---

# RedDokia Documentation & TypeDoc Skill

`reddokia` 라이브러리의 코드 내 TypeDoc 주석과 `../../../docs` 문서를 작성하거나 갱신할 때 다음 절차를 따릅니다.

## 1. 소스 코드 TypeDoc 주석 작성 (`../../../src`)
1. `../../../src/types/index.ts`: 모든 인터페이스와 프로퍼티에 역할 설명 주석 (`/** ... */`)을 추가합니다.
2. `../../../src/core/geometrySolver.ts`, `src/core/treeOps.ts`, `src/core/hitTester.ts`:
   - 함수 상단에 `@remarks`, `@param`, `@returns`, `@example` 태그를 포함하여 동작 원리와 메모리 최적화(Zero-Allocation) 특성을 명시합니다.
3. `../../../src/components/RedDokiaWorkbench.tsx`:
   - 컴포넌트 Props와 `RedDokiaController` Ref 사용법을 `@example`과 함께 문서화합니다.

## 2. 아키텍처 및 가이드 문서 구성 (`../../../docs`)
- `../../../docs/01_WEB_IDE_LAYOUT_CONCEPTS.md`: Protected CenterStage, 4-Corner + Bottom EdgeBar, 120fps Direct-DOM 리사이징 개념
- `../../../docs/02_CORE_ENGINE_ARCHITECTURE_SPEC.md`: Virtual Geometry Solver, Static TypedArray Scratch Buffers, Zero-Unmount Flattened View Layer 설계 명세
- `../../../docs/03_GETTING_STARTED_AND_API_GUIDE.md`: 설치, 기본 사용법, 커스텀 테마, `RedDokiaController` 명령형 API 레퍼런스

## 3. 검증 절차
1. `npm run build:lib`을 실행하여 `dist/index.d.ts` 및 하위 `.d.ts` 파일에 TypeDoc 주석이 정상적으로 포함되었는지 확인합니다.
2. `npx tsc --noEmit`으로 문서 예제 및 타입 오류 여부를 검증합니다.

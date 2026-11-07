# RedDokia Documentation & TypeDoc Standards

## 1. TypeDoc / JSDoc 작성 규칙 (`../../src`)
- `../../src` 하위의 모든 공개 인터페이스 (`src/types/index.ts`), 코어 엔진 함수 (`src/core/`), 테마 (`src/themes/`), React 컴포넌트 (`src/components/`)에는 반드시 표준 **TypeDoc (`/** ... */`)** 주석을 한글로 명확히 작성한다.
- 주요 함수 및 컴포넌트에는 다음 태그를 포함한다:
  - `@remarks`: 아키텍처 불변성(예: Zero-Allocation 버퍼 동작, CenterStage 보호 규칙 등) 설명
  - `@param`: 각 파라미터의 역할과 재사용 버퍼 여부 명시
  - `@returns`: 반환값 설명
  - `@example`: 실제 사용 예시 코드 블록

## 2. 문서 동기화 규칙 (`../../docs` & `.agents/`)
- 공개 API(`RedDokiaWorkbenchProps`, `RedDokiaController` 등)나 레이아웃 트리 스키마(`SplitNode`, `GroupNode`)가 변경되면 다음 문서를 함께 업데이트한다:
  1. `../../docs` 하위의 아키텍처 및 API 가이드 문서
  2. `.agents/skills/reddokia-lib-dev/references/api-reference.md` 및 `layout-tree-schema.md`
  3. `../../examples` 내 시나리오 및 문서 뷰어

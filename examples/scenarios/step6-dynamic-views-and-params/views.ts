import type { RedDokiaViewSpec } from 'reddokia';
import { DynamicSpawnerGuideView } from './views/DynamicSpawnerGuideView';
import { ParameterizedEditorView } from './views/ParameterizedEditorView';

export const STEP6_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'dynamic-spawner-guide',
    title: '1. 파일 탐색기 & 동적 탭 생성기',
    icon: 'FolderTree',
    badge: 'STEP 6',
    closable: false,
    component: DynamicSpawnerGuideView
  },
  {
    id: 'template-code-editor',
    title: 'PlayerController.ts',
    icon: 'FileCode',
    badge: 'TS',
    component: ParameterizedEditorView,
    params: {
      filePath: 'src/gameplay/PlayerController.ts',
      language: 'TypeScript',
      code: 'export class PlayerController {\n  speed = 12.5;\n  jumpForce = 8.0;\n}'
    }
  }
];

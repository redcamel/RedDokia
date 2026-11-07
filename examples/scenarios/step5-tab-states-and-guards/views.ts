import type { RedDokiaViewSpec } from 'reddokia';
import { TabStatesGuideView } from './views/TabStatesGuideView';
import { EditableDocView } from './views/EditableDocView';

export const STEP5_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'tab-states-guide',
    title: '1. 탭 상태 & 보호 가이드',
    icon: 'BookOpen',
    badge: 'STEP 5',
    closable: false,
    component: TabStatesGuideView
  },
  {
    id: 'doc-pinned',
    title: 'MainConfig.json',
    icon: 'FileCode',
    badge: 'PINNED',
    pinned: true,
    component: EditableDocView,
    params: {
      filename: 'MainConfig.json',
      initialText: '{\n  "engine": "RedDokia",\n  "pinnedByDefault": true\n}'
    }
  },
  {
    id: 'doc-dirty',
    title: 'UnsavedShader.wgsl',
    icon: 'Sparkles',
    dirty: true,
    component: EditableDocView,
    params: {
      filename: 'UnsavedShader.wgsl',
      initialText: '@fragment fn main() -> @location(0) vec4f {\n  // 수정된 미저장 상태(dirty: true) 탭입니다.\n  return vec4f(1.0, 0.4, 0.2, 1.0);\n}'
    }
  },
  {
    id: 'doc-normal',
    title: 'Scratchpad.md',
    icon: 'Layers',
    component: EditableDocView,
    params: {
      filename: 'Scratchpad.md',
      initialText: '# Scratchpad\n텍스트를 수정하면 자동으로 dirty(●) 점이 켜집니다.'
    }
  }
];

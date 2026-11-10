import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const aiIdeLayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'group',
      id: 'ide-explorer',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 250,
      minSize: 190,
      maxSize: 400,
      snap: true,
      views: ['file-tree'],
      activeView: 'file-tree'
    },
    {
      type: 'col',
      weight: 1,
      minSize: 380,
      children: [
        {
          type: 'group',
          id: 'ide-editor-stage',
          role: 'document',
          centerStage: true,
          weight: 72,
          views: ['file-index-ts', 'file-readme-md'],
          activeView: 'file-index-ts'
        },
        {
          type: 'group',
          id: 'ide-terminal-dock',
          role: 'tool',
          edgeSlot: 'bottom',
          weight: 28,
          minSize: 120,
          snap: true,
          views: ['ide-terminal', 'ide-problems'],
          activeView: 'ide-terminal'
        }
      ]
    },
    {
      type: 'group',
      id: 'ide-ai-copilot',
      role: 'tool',
      edgeSlot: 'right-top',
      size: 320,
      minSize: 240,
      maxSize: 520,
      snap: true,
      views: ['ai-copilot-chat'],
      activeView: 'ai-copilot-chat'
    }
  ]
};

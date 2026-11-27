import { RedDokiaIcons, RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Tab Right-Click Context Menu (`tabContextMenu`) workspace in React.
 * [KO] React 환경에서 탭 우클릭 커스텀 컨텍스트 메뉴(`tabContextMenu`) 워크스페이스를 렌더링합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      tabContextMenu={({ viewId, viewSchema, controller }) => {
        const currentTitle = viewSchema?.title || viewId;
        const baseTitle = (viewSchema?.params?.baseTitle as string) || currentTitle;
        const baseIcon =
          (viewSchema?.params?.baseIcon as string) || RedDokiaIcons.Activity;
        const isVerified = currentTitle.startsWith('[VERIFIED] ');
        const isHighlighted = viewSchema?.icon === RedDokiaIcons.Sparkles;
        const isModified = isVerified || isHighlighted;

        return [
          {
            id: 'toggle-verified-tag',
            label: isVerified ? 'Remove [VERIFIED] Tag' : 'Add [VERIFIED] Tag',
            icon: RedDokiaIcons.CheckCircle2,
            dividerBefore: true,
            action: () => {
              const nextTitle = isVerified
                ? currentTitle.replace('[VERIFIED] ', '')
                : `[VERIFIED] ${currentTitle}`;
              controller.updateView(viewId, {
                title: nextTitle,
                params: {
                  ...viewSchema?.params,
                  lastAction: isVerified
                    ? 'Removed [VERIFIED] tag'
                    : 'Added [VERIFIED] tag',
                },
              });
            },
          },
          {
            id: 'highlight-tab-icon',
            label: isHighlighted ? 'Restore Default Icon' : 'Highlight Tab Icon',
            icon: RedDokiaIcons.Sparkles,
            action: () => {
              controller.updateView(viewId, {
                icon: isHighlighted ? baseIcon : RedDokiaIcons.Sparkles,
                params: {
                  ...viewSchema?.params,
                  lastAction: isHighlighted
                    ? 'Restored default tab icon'
                    : 'Highlighted tab icon (Sparkles)',
                },
              });
            },
          },
          {
            id: 'reset-tab-metadata',
            label: 'Reset Tab Metadata',
            icon: RedDokiaIcons.RotateCcw,
            disabled: !isModified,
            action: () => {
              controller.updateView(viewId, {
                title: baseTitle,
                icon: baseIcon,
                params: {
                  ...viewSchema?.params,
                  lastAction: 'Reset tab title & icon to defaults',
                },
              });
            },
          },
        ];
      }}
    />
  );
}

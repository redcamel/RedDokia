var e=`import { RedDokiaIcons, RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Tab Right-Click Context Menu (\`getTabContextMenuItems\`) workspace in React.
 * [KO] React 환경에서 탭 우클릭 커스텀 컨텍스트 메뉴 확장(\`getTabContextMenuItems\`) 워크스페이스를 렌더링합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      tabContextMenuMode="replace"
      getTabContextMenuItems={({ viewId, viewSpec, controller }) => {
        const currentTitle = viewSpec?.title || viewId;
        const baseTitle = (viewSpec?.params?.baseTitle as string) || currentTitle;
        const baseIcon =
          (viewSpec?.params?.baseIcon as string) || RedDokiaIcons.Activity;
        const isVerified = currentTitle.startsWith('[VERIFIED] ');
        const isHighlighted = viewSpec?.icon === RedDokiaIcons.Sparkles;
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
                : \`[VERIFIED] \${currentTitle}\`;
              controller.updateView(viewId, {
                title: nextTitle,
                params: {
                  ...viewSpec?.params,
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
                  ...viewSpec?.params,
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
                  ...viewSpec?.params,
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
`;export{e as default};
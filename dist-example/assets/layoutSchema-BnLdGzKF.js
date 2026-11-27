var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single editor group with pinned, dirty (\`●\`), badged, and saved tabs to test tab state updates and bulk close protection.
 * [KO] 고정 탭(\`pinned\`), 미저장 탭(\`dirty ●\`), 배지(\`badge\`), 일반 저장 탭을 한 그룹에 배치해 상태 변경과 일괄 닫기 보호를 체험합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['dashboard', 'shader-dirty', 'scene-saved', 'utils-saved'],
};
`;export{e as default};
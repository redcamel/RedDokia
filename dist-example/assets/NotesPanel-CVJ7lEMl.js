var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Sibling tab used to hide \`Live Canvas\` and verify automatic background rAF pausing.
 * [KO] \`Live Canvas\` 탭을 가려 백그라운드 rAF 자동 일시정지를 확인하기 위한 형제 탭입니다.
 */
export default function NotesPanel({ width, height }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Visibility Pause Test</h3>
      <ul>
        <li>
          While this tab is active, <code>Live Canvas</code> receives{' '}
          <code>isActive: false</code> and pauses its{' '}
          <code>requestAnimationFrame</code> loop automatically.
        </li>
        <li>
          Switch back to <strong>Live Canvas</strong> to confirm the wave resumes
          from the exact paused frame without remounting.
        </li>
        <li>
          Current panel size: <strong>{Math.round(width)} × {Math.round(height)}px</strong>
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};
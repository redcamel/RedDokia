import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') inside an EdgeBar workspace (`leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `bottomLeftEdgeBar`).
 * [KO] `leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `bottomLeftEdgeBar`와 함께 동작하는 중앙 에디터 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (container) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Editor</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Center workspace surrounded by outer EdgeBar rails: <code>leftTopEdgeBar</code> (Explorer, Search),
        <code>leftBottomEdgeBar</code> (Source Control), <code>rightTopEdgeBar</code> (<code>collapsed: true</code>),
        and <code>bottomLeftEdgeBar</code> (<code>size: 160</code>).
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Click the collapsed Inspector icon on the right rail to expand it, or right-click any rail icon to try Hide, Move to, and Show Tool Window Names.
      </p>
    </div>
  `;
};

export default EditorPanel;

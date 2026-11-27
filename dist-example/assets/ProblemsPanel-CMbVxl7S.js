var e=`export default function ProblemsPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Problems</h3>
      <ul>
        <li>
          Selected initially via <code>{\`activeViewId: 'problems'\`}</code> in{' '}
          <code>{\`{ children: ['console', 'problems'], activeViewId: 'problems' }\`}</code>
        </li>
        <li>
          Without <code>activeViewId</code>, the first view in{' '}
          <code>children</code> is selected by default
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};
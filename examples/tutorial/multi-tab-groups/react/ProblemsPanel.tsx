export default function ProblemsPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Problems</h3>
      <ul>
        <li>
          Selected initially via <code>{`activeViewId: 'problems'`}</code> in the{' '}
          <code>bottomLeftEdgeBar</code> group
        </li>
        <li>
          Without <code>activeViewId</code>, the first view in <code>views</code>{' '}
          is selected by default
        </li>
      </ul>
    </div>
  );
}

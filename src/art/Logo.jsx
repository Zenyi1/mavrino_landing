// The first circle: nested circles seen from above, descending to the watched core.
export function Mark({size = 36, title}) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 48 48" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="3.6" />
      <circle cx="24" cy="30" r="14" fill="none" stroke="currentColor" strokeWidth="3" opacity=".7" />
      <circle cx="24" cy="35.6" r="8.4" fill="none" stroke="currentColor" strokeWidth="2.4" opacity=".45" />
      <circle cx="24" cy="40.2" r="3.6" fill="var(--brand-signal)" />
    </svg>
  );
}

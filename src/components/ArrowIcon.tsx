const arrowPaths = {
  upRight: 'M4 12 12 4M6 4h6v6',
  down: 'M8 3v10m-4-4 4 4 4-4',
  left: 'M13 8H3m4-4L3 8l4 4',
  right: 'M3 8h10m-4-4 4 4-4 4',
}

export function ArrowIcon({ direction = 'upRight' }: { direction?: keyof typeof arrowPaths }) {
  return (
    <svg aria-hidden="true" focusable="false" className="arrow-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={arrowPaths[direction]} />
    </svg>
  )
}

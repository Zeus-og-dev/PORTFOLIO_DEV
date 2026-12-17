/**
 * Lightweight stand-in for the 3D scene (no WebGL, or WebGL rendered on the CPU).
 * Pure CSS: two drifting glows and a faint grid, using the same accent colors.
 */
export function FallbackBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        className="fallback-glow absolute -top-1/4 -right-1/4 h-[70vmax] w-[70vmax] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 65%)' }}
      />
      <div
        className="fallback-glow absolute -bottom-1/3 -left-1/4 h-[60vmax] w-[60vmax] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--accent-2), transparent 65%)',
          animationDelay: '-9s',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 50% 30%, black, transparent 75%)',
        }}
      />
    </div>
  )
}

'use client'

export function FogBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="animate-fog absolute -left-1/4 -top-1/4 h-[150%] w-[150%] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at 30% 40%, oklch(0.2 0.02 250 / 0.15), transparent 70%)',
        }}
      />
      <div
        className="animate-fog-2 absolute -right-1/4 -bottom-1/4 h-[150%] w-[150%] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at 70% 60%, oklch(0.15 0.015 250 / 0.12), transparent 70%)',
        }}
      />
      <div
        className="animate-fog absolute left-1/4 top-1/3 h-[80%] w-[80%] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, oklch(0.18 0.01 250 / 0.08), transparent 60%)',
          animationDelay: '-7s',
        }}
      />
    </div>
  )
}

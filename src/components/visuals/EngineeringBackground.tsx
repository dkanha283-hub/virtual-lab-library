export function EngineeringBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Calm ambient top glow — light GPU footprint */}
      <div className="absolute -top-48 left-1/4 w-[680px] h-[420px] rounded-full bg-teal-500/[0.06] dark:bg-teal-500/[0.09] blur-[110px]" />
      <div className="absolute top-1/3 -right-40 w-[520px] h-[420px] rounded-full bg-sky-500/[0.04] dark:bg-sky-500/[0.07] blur-[110px]" />

      {/* Crisp subtle engineering grid */}
      <div className="vll-tech-grid absolute inset-0 opacity-70 dark:opacity-60 [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_100%)]" />
    </div>
  )
}

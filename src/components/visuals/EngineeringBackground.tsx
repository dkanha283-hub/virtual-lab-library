export function EngineeringBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Ambient Lighting Orbs */}
      <div className="absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-blue-500/12 dark:bg-blue-600/18 blur-[110px]" />
      <div className="absolute top-1/3 -right-28 w-[420px] h-[420px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/14 blur-[110px]" />
      <div className="absolute -bottom-32 left-1/3 w-[480px] h-[480px] rounded-full bg-violet-500/8 dark:bg-violet-600/14 blur-[120px]" />

      {/* Subtle Technical Blueprint Grid */}
      <div className="vll-tech-grid absolute inset-0 opacity-60 dark:opacity-100" />

      {/* Animated PCB Pathways & Current Pulses */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.22] dark:opacity-[0.36]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="pcbCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="1" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pcbTeal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="1" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base PCB Tracks */}
        <g stroke="currentColor" className="text-blue-500/25 dark:text-cyan-400/20" strokeWidth="1.2">
          <path d="M0 140 H260 L320 200 H610 L660 150 H980 L1040 210 H1440" />
          <path d="M0 420 H190 L250 360 H520 L580 420 H890 L940 370 H1440" />
          <path d="M0 720 H340 L400 660 H740 L800 720 H1160 L1220 660 H1440" />
          <path d="M320 0 V200 M980 0 V150 M580 420 V900 M1160 720 V900" />
        </g>

        {/* Animated Flowing Current Pulses */}
        <path
          d="M0 140 H260 L320 200 H610 L660 150 H980 L1040 210 H1440"
          stroke="url(#pcbCyan)"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="vll-pulse-line"
        />
        <path
          d="M1440 420 H940 L890 420 H580 L520 360 H250 L190 420 H0"
          stroke="url(#pcbTeal)"
          strokeWidth="2"
          strokeLinecap="round"
          className="vll-pulse-line-slow"
        />
        <path
          d="M0 720 H340 L400 660 H740 L800 720 H1160 L1220 660 H1440"
          stroke="url(#pcbCyan)"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="vll-pulse-line"
        />

        {/* PCB Solder Nodes */}
        <g className="fill-blue-500/50 dark:fill-cyan-400/70">
          <circle cx="320" cy="200" r="3.5" />
          <circle cx="660" cy="150" r="3.5" />
          <circle cx="1040" cy="210" r="3.5" />
          <circle cx="250" cy="360" r="3.5" />
          <circle cx="580" cy="420" r="3.5" />
          <circle cx="940" cy="370" r="3.5" />
          <circle cx="400" cy="660" r="3.5" />
          <circle cx="800" cy="720" r="3.5" />
          <circle cx="1220" cy="660" r="3.5" />
        </g>

        {/* Oscilloscope Waveform Accent */}
        <path
          d="M0 835 Q 60 795, 120 835 T 240 835 T 360 835 T 480 835 T 600 835 T 720 835 T 840 835 T 960 835 T 1080 835 T 1200 835 T 1320 835 T 1440 835"
          stroke="url(#pcbTeal)"
          strokeWidth="1.6"
          className="vll-wave-shift"
        />
      </svg>

      {/* Subtle Floating Engineering Formula Watermarks */}
      <div className="hidden lg:block font-mono text-[11px] tracking-wider text-blue-900/15 dark:text-cyan-300/12">
        <span className="absolute top-28 right-16 vll-float-slow">e = -N (dΦ / dt)</span>
        <span className="absolute bottom-24 left-80 vll-float-delayed">Z = R + j(ωL - 1/ωC)</span>
        <span className="absolute top-2/3 right-24 vll-float-slow">B = μ₀ μᵣ H</span>
      </div>
    </div>
  )
}

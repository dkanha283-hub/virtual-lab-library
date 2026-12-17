export function EngineeringBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Dynamic Atmospheric Lab Aura */}
      <div className="absolute -top-40 -left-32 w-[540px] h-[540px] rounded-full bg-teal-500/14 dark:bg-teal-500/20 blur-[125px] vll-float-slow" />
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-cyan-500/12 dark:bg-cyan-500/18 blur-[120px] vll-float-delayed" />
      <div className="absolute -bottom-36 left-1/4 w-[560px] h-[560px] rounded-full bg-indigo-500/10 dark:bg-indigo-600/18 blur-[135px]" />

      {/* Precision Blueprint Grid */}
      <div className="vll-tech-grid absolute inset-0 opacity-65 dark:opacity-100" />

      {/* Dual-Layer Animated PCB Pathways, Pulses & DSO Waveforms */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.26] dark:opacity-[0.42]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="pcbCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="1" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pcbTeal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="1" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pcbAmber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
            <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base PCB Tracks */}
        <g stroke="currentColor" className="text-teal-600/20 dark:text-cyan-400/22" strokeWidth="1.2">
          <path d="M0 120 H250 L310 180 H600 L660 120 H970 L1030 180 H1440" />
          <path d="M0 390 H180 L240 330 H520 L580 390 H900 L960 330 H1440" />
          <path d="M0 690 H330 L390 630 H740 L800 690 H1160 L1220 630 H1440" />
          <path d="M310 0 V180 M970 0 V120 M580 390 V900 M1160 690 V900" />
          <path d="M240 330 V690 M800 120 V690" strokeDasharray="4 6" />
        </g>

        {/* Animated Flowing Current Pulses */}
        <path
          d="M0 120 H250 L310 180 H600 L660 120 H970 L1030 180 H1440"
          stroke="url(#pcbCyan)"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="vll-pulse-line"
        />
        <path
          d="M1440 390 H960 L900 390 H580 L520 330 H240 L180 390 H0"
          stroke="url(#pcbTeal)"
          strokeWidth="2.0"
          strokeLinecap="round"
          className="vll-pulse-line-slow"
        />
        <path
          d="M0 690 H330 L390 630 H740 L800 690 H1160 L1220 630 H1440"
          stroke="url(#pcbCyan)"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="vll-pulse-line"
        />

        {/* PCB Solder Nodes & Pads */}
        <g className="fill-teal-500/50 dark:fill-cyan-400/75">
          <circle cx="310" cy="180" r="3.6" />
          <circle cx="660" cy="120" r="3.6" />
          <circle cx="1030" cy="180" r="3.6" />
          <circle cx="240" cy="330" r="3.6" />
          <circle cx="580" cy="390" r="3.6" />
          <circle cx="960" cy="330" r="3.6" />
          <circle cx="390" cy="630" r="3.6" />
          <circle cx="800" cy="690" r="3.6" />
          <circle cx="1220" cy="630" r="3.6" />
        </g>
        <g className="stroke-cyan-500/35 dark:stroke-cyan-300/45" strokeWidth="1.1">
          <circle cx="310" cy="180" r="8" />
          <circle cx="580" cy="390" r="8" />
          <circle cx="1030" cy="180" r="8" />
          <circle cx="800" cy="690" r="8" />
        </g>

        {/* Dual-Channel Live Oscilloscope Waveform Traces */}
        <path
          d="M0 825 Q 60 780, 120 825 T 240 825 T 360 825 T 480 825 T 600 825 T 720 825 T 840 825 T 960 825 T 1080 825 T 1200 825 T 1320 825 T 1440 825"
          stroke="url(#pcbTeal)"
          strokeWidth="1.8"
          className="vll-wave-shift"
        />
        <path
          d="M0 825 Q 90 865, 180 825 T 360 825 T 540 825 T 720 825 T 900 825 T 1080 825 T 1260 825 T 1440 825"
          stroke="url(#pcbAmber)"
          strokeWidth="1.2"
          opacity="0.7"
          className="vll-pulse-line-slow"
        />
      </svg>

      {/* Subtle Floating Engineering Equation Watermarks */}
      <div className="hidden lg:block font-mono text-[11px] tracking-wider text-teal-900/18 dark:text-cyan-300/14">
        <span className="absolute top-28 right-16 vll-float-slow">e = -N (dΦ / dt)</span>
        <span className="absolute bottom-28 left-72 vll-float-delayed">Z = R + j(ωL - 1/ωC)</span>
        <span className="absolute top-2/3 right-24 vll-float-slow">B = μ₀ μᵣ H</span>
        <span className="absolute top-44 left-80 vll-float-delayed">P = √3 · V_L · I_L · cos(φ)</span>
      </div>
    </div>
  )
}

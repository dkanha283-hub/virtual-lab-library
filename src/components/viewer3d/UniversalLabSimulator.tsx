import { useMemo, useState } from 'react'
import { Plus, Trash2, Download, Sliders, Activity } from 'lucide-react'
import type { SimulationPresetId } from '../../types/lab'

interface UniversalLabSimulatorProps {
  preset: SimulationPresetId
  title: string
  code: string
}

interface ObservationRow {
  sl: number
  p1: string
  p2: string
  p3: string
  out1: string
  out2: string
}

interface SimConfig {
  p1Label: string
  p1Unit: string
  p1Min: number
  p1Max: number
  p1Step: number
  p1Init: number
  p2Label: string
  p2Unit: string
  p2Min: number
  p2Max: number
  p2Step: number
  p2Init: number
  p3Label: string
  p3Unit: string
  p3Min: number
  p3Max: number
  p3Step: number
  p3Init: number
  out1Label: string
  out1Unit: string
  out2Label: string
  out2Unit: string
  graphTitle: string
  xLabel: string
  yLabel: string
  compute: (p1: number, p2: number, p3: number) => {
    out1: number
    out2: number
    curve: { x: number; y: number }[]
    markerX: number
    markerY: number
  }
}

function getSimConfig(preset: SimulationPresetId): SimConfig {
  switch (preset) {
    case 'dc-motor-speed-control':
      return {
        p1Label: 'Armature Voltage (Va)',
        p1Unit: 'V',
        p1Min: 60,
        p1Max: 240,
        p1Step: 5,
        p1Init: 220,
        p2Label: 'Field Current (If)',
        p2Unit: 'A',
        p2Min: 0.35,
        p2Max: 1.2,
        p2Step: 0.05,
        p2Init: 0.8,
        p3Label: 'Load Torque (TL)',
        p3Unit: 'N·m',
        p3Min: 1,
        p3Max: 25,
        p3Step: 1,
        p3Init: 10,
        out1Label: 'Speed (N)',
        out1Unit: 'RPM',
        out2Label: 'Armature Current (Ia)',
        out2Unit: 'A',
        graphTitle: 'Speed (RPM) vs. Armature Voltage Characteristic',
        xLabel: 'Va (V)',
        yLabel: 'Speed (RPM)',
        compute: (va, ifld, tl) => {
          const ra = 0.8
          const kphi = 1.35 * ifld
          const ia = tl / Math.max(0.25, kphi)
          const eb = Math.max(0, va - ia * ra)
          const rpm = (eb / Math.max(0.25, kphi)) * 9.55
          const curve = []
          for (let v = 60; v <= 240; v += 15) {
            const n = (Math.max(0, v - ia * ra) / Math.max(0.25, kphi)) * 9.55
            curve.push({ x: v, y: n })
          }
          return { out1: rpm, out2: ia, curve, markerX: va, markerY: rpm }
        },
      }
    case 'thevenin-network':
      return {
        p1Label: 'Source Voltage (Vs)',
        p1Unit: 'V',
        p1Min: 5,
        p1Max: 50,
        p1Step: 1,
        p1Init: 24,
        p2Label: 'Thevenin Resistance (Rth)',
        p2Unit: 'Ω',
        p2Min: 10,
        p2Max: 200,
        p2Step: 5,
        p2Init: 50,
        p3Label: 'Load Resistance (RL)',
        p3Unit: 'Ω',
        p3Min: 10,
        p3Max: 300,
        p3Step: 5,
        p3Init: 50,
        out1Label: 'Load Current (IL)',
        out1Unit: 'A',
        out2Label: 'Load Power (PL)',
        out2Unit: 'W',
        graphTitle: 'Load Power Transfer (PL) vs. Load Resistance (RL)',
        xLabel: 'RL (Ω)',
        yLabel: 'PL (W)',
        compute: (vs, rth, rl) => {
          const il = vs / (rth + rl)
          const pl = il * il * rl
          const curve = []
          for (let r = 10; r <= 300; r += 15) {
            const i = vs / (rth + r)
            curve.push({ x: r, y: i * i * r })
          }
          return { out1: il, out2: pl, curve, markerX: rl, markerY: pl }
        },
      }
    case 'bernoulli-flow-rig':
      return {
        p1Label: 'Inlet Pressure Head (H)',
        p1Unit: 'm',
        p1Min: 1,
        p1Max: 25,
        p1Step: 0.5,
        p1Init: 10,
        p2Label: 'Orifice / Pipe Ratio',
        p2Unit: 'ratio',
        p2Min: 0.2,
        p2Max: 0.9,
        p2Step: 0.05,
        p2Init: 0.55,
        p3Label: 'Calibration Factor (Cd)',
        p3Unit: 'pu',
        p3Min: 0.6,
        p3Max: 1.0,
        p3Step: 0.02,
        p3Init: 0.85,
        out1Label: 'Flow Velocity (v)',
        out1Unit: 'm/s',
        out2Label: 'Discharge Rate (Q)',
        out2Unit: 'L/s',
        graphTitle: 'Discharge Rate (Q) vs. Pressure Head (H)',
        xLabel: 'Head H (m)',
        yLabel: 'Q (L/s)',
        compute: (h, ratio, cd) => {
          const g = 9.81
          const v = cd * Math.sqrt(2 * g * h)
          const area = 0.0025 * ratio
          const q = area * v * 1000
          const curve = []
          for (let hh = 1; hh <= 25; hh += 1.5) {
            const vv = cd * Math.sqrt(2 * g * hh)
            curve.push({ x: hh, y: area * vv * 1000 })
          }
          return { out1: v, out2: q, curve, markerX: h, markerY: q }
        },
      }
    case 'logic-gate-truth-table':
      return {
        p1Label: 'Input Voltage / Signal (Vin)',
        p1Unit: 'V',
        p1Min: 0,
        p1Max: 10,
        p1Step: 0.5,
        p1Init: 5,
        p2Label: 'Gain / Scaling Factor (Av)',
        p2Unit: '×',
        p2Min: 1,
        p2Max: 20,
        p2Step: 0.5,
        p2Init: 5,
        p3Label: 'Clock / Signal Freq (f)',
        p3Unit: 'kHz',
        p3Min: 1,
        p3Max: 100,
        p3Step: 1,
        p3Init: 10,
        out1Label: 'Output Voltage (Vout)',
        out1Unit: 'V',
        out2Label: 'Bandwidth Gain (dB)',
        out2Unit: 'dB',
        graphTitle: 'Frequency Response Magnitude (dB) vs. Signal Frequency',
        xLabel: 'f (kHz)',
        yLabel: 'Gain (dB)',
        compute: (vin, av, f) => {
          const fc = 35
          const atten = 1 / Math.sqrt(1 + (f / fc) ** 2)
          const vout = Math.min(15, vin * av * atten)
          const db = 20 * Math.log10(Math.max(0.01, av * atten))
          const curve = []
          for (let ff = 1; ff <= 100; ff += 5) {
            const a = 1 / Math.sqrt(1 + (ff / fc) ** 2)
            curve.push({ x: ff, y: 20 * Math.log10(Math.max(0.01, av * a)) })
          }
          return { out1: vout, out2: db, curve, markerX: f, markerY: db }
        },
      }
    case 'series-rlc-resonance':
    default:
      return {
        p1Label: 'Supply Frequency (f)',
        p1Unit: 'Hz',
        p1Min: 10,
        p1Max: 200,
        p1Step: 2,
        p1Init: 50,
        p2Label: 'Series Resistance (R)',
        p2Unit: 'Ω',
        p2Min: 5,
        p2Max: 100,
        p2Step: 5,
        p2Init: 20,
        p3Label: 'Supply Voltage (Vs)',
        p3Unit: 'V',
        p3Min: 5,
        p3Max: 120,
        p3Step: 5,
        p3Init: 30,
        out1Label: 'Circuit Current (I)',
        out1Unit: 'A',
        out2Label: 'Impedance (Z)',
        out2Unit: 'Ω',
        graphTitle: 'Resonance / Frequency Response Curve — Current (I) vs. Frequency (f)',
        xLabel: 'Frequency f (Hz)',
        yLabel: 'Current I (A)',
        compute: (f, r, vs) => {
          const L = 0.12
          const C = 84e-6
          const calcI = (freq: number) => {
            const w = 2 * Math.PI * freq
            const xl = w * L
            const xc = 1 / (w * C)
            const z = Math.sqrt(r * r + (xl - xc) ** 2)
            return { i: vs / z, z }
          }
          const cur = calcI(f)
          const curve = []
          for (let ff = 10; ff <= 200; ff += 5) {
            curve.push({ x: ff, y: calcI(ff).i })
          }
          return { out1: cur.i, out2: cur.z, curve, markerX: f, markerY: cur.i }
        },
      }
  }
}

export function UniversalLabSimulator({ preset, title, code }: UniversalLabSimulatorProps) {
  const cfg = useMemo(() => getSimConfig(preset), [preset])
  const [p1, setP1] = useState(cfg.p1Init)
  const [p2, setP2] = useState(cfg.p2Init)
  const [p3, setP3] = useState(cfg.p3Init)
  const [rows, setRows] = useState<ObservationRow[]>([])

  const result = useMemo(() => cfg.compute(p1, p2, p3), [cfg, p1, p2, p3])

  const minX = Math.min(...result.curve.map((c) => c.x))
  const maxX = Math.max(...result.curve.map((c) => c.x))
  const minY = Math.min(0, ...result.curve.map((c) => c.y))
  const maxY = Math.max(1, ...result.curve.map((c) => c.y)) * 1.12

  const W = 520
  const H = 220
  const pad = { l: 48, r: 18, t: 18, b: 34 }
  const mapX = (x: number) => pad.l + ((x - minX) / Math.max(1e-6, maxX - minX)) * (W - pad.l - pad.r)
  const mapY = (y: number) => H - pad.b - ((y - minY) / Math.max(1e-6, maxY - minY)) * (H - pad.t - pad.b)

  const pathD = result.curve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`)
    .join(' ')

  const recordReading = () => {
    setRows((prev) => [
      ...prev,
      {
        sl: prev.length + 1,
        p1: `${p1} ${cfg.p1Unit}`,
        p2: `${p2} ${cfg.p2Unit}`,
        p3: `${p3} ${cfg.p3Unit}`,
        out1: `${result.out1.toFixed(3)} ${cfg.out1Unit}`,
        out2: `${result.out2.toFixed(3)} ${cfg.out2Unit}`,
      },
    ])
  }

  const exportCsv = () => {
    const header = `Sl,${cfg.p1Label},${cfg.p2Label},${cfg.p3Label},${cfg.out1Label},${cfg.out2Label}\n`
    const body = rows.map((r) => `${r.sl},${r.p1},${r.p2},${r.p3},${r.out1},${r.out2}`).join('\n')
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${code}-observations.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="rounded-[14px] border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] overflow-hidden">
      <div className="px-4 py-3 bg-[#0B1628] border-b border-slate-800 text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[11px] font-semibold">
            <Sliders className="w-3.5 h-3.5" /> Interactive Virtual Simulator
          </span>
          <span className="text-xs font-semibold text-slate-200 truncate">
            {code} — {title}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={recordReading}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-semibold text-white cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Record Reading
          </button>
          {rows.length > 0 && (
            <>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> CSV
              </button>
              <button
                type="button"
                onClick={() => setRows([])}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-700 text-xs font-semibold text-slate-100 cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>
            </>
          )}
        </div>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-default)] space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[var(--text-primary)] mb-1">
                <span>{cfg.p1Label}</span>
                <span className="font-mono text-[var(--accent-primary)]">{p1} {cfg.p1Unit}</span>
              </div>
              <input
                type="range"
                min={cfg.p1Min}
                max={cfg.p1Max}
                step={cfg.p1Step}
                value={p1}
                onChange={(e) => setP1(Number(e.target.value))}
                className="w-full accent-teal-600 dark:accent-teal-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[var(--text-primary)] mb-1">
                <span>{cfg.p2Label}</span>
                <span className="font-mono text-[var(--accent-primary)]">{p2} {cfg.p2Unit}</span>
              </div>
              <input
                type="range"
                min={cfg.p2Min}
                max={cfg.p2Max}
                step={cfg.p2Step}
                value={p2}
                onChange={(e) => setP2(Number(e.target.value))}
                className="w-full accent-teal-600 dark:accent-teal-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[var(--text-primary)] mb-1">
                <span>{cfg.p3Label}</span>
                <span className="font-mono text-[var(--accent-primary)]">{p3} {cfg.p3Unit}</span>
              </div>
              <input
                type="range"
                min={cfg.p3Min}
                max={cfg.p3Max}
                step={cfg.p3Step}
                value={p3}
                onChange={(e) => setP3(Number(e.target.value))}
                className="w-full accent-teal-600 dark:accent-teal-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-[12px] bg-[var(--accent-soft)] border border-[var(--accent-border)]">
              <div className="text-[11px] font-bold uppercase text-[var(--accent-soft-text)]">{cfg.out1Label}</div>
              <div className="text-xl font-bold font-mono text-[var(--text-primary)] mt-0.5">
                {result.out1.toFixed(2)} <span className="text-xs font-semibold text-[var(--text-secondary)]">{cfg.out1Unit}</span>
              </div>
            </div>
            <div className="p-3.5 rounded-[12px] bg-sky-50 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-400/30">
              <div className="text-[11px] font-bold uppercase text-sky-800 dark:text-sky-300">{cfg.out2Label}</div>
              <div className="text-xl font-bold font-mono text-[var(--text-primary)] mt-0.5">
                {result.out2.toFixed(2)} <span className="text-xs font-semibold text-[var(--text-secondary)]">{cfg.out2Unit}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Plot */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-slate-950 border border-slate-800 text-white flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-teal-400" />
              {cfg.graphTitle}
            </span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const y = pad.t + t * (H - pad.t - pad.b)
              return (
                <line
                  key={t}
                  x1={pad.l}
                  x2={W - pad.r}
                  y1={y}
                  y2={y}
                  stroke="#1e293b"
                  strokeWidth="1"
                />
              )
            })}
            <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#475569" strokeWidth="1.5" />
            <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#475569" strokeWidth="1.5" />
            <path d={pathD} fill="none" stroke="#14b8a6" strokeWidth="2.8" />
            <circle
              cx={mapX(result.markerX)}
              cy={mapY(result.markerY)}
              r="5.5"
              fill="#f59e0b"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text x={W / 2} y={H - 8} fill="#94a3b8" fontSize="11" textAnchor="middle">
              {cfg.xLabel}
            </text>
            <text
              x={14}
              y={H / 2}
              fill="#94a3b8"
              fontSize="11"
              textAnchor="middle"
              transform={`rotate(-90 14 ${H / 2})`}
            >
              {cfg.yLabel}
            </text>
          </svg>
        </div>
      </div>

      {/* Live Observation Table */}
      <div className="px-5 pb-5">
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">
          Recorded Observation Table ({rows.length} readings)
        </div>
        {rows.length === 0 ? (
          <div className="p-4 rounded-[12px] bg-[var(--bg-muted)] border border-dashed border-[var(--border-strong)] text-xs text-[var(--text-muted)] text-center">
            Adjust the sliders above and click <strong>Record Reading</strong> to populate your laboratory observation table.
          </div>
        ) : (
          <div className="overflow-x-auto border border-[var(--border-default)] rounded-[12px]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--bg-muted)] text-[var(--text-secondary)] border-b border-[var(--border-default)]">
                <tr>
                  <th className="px-3 py-2 font-semibold">Sl.</th>
                  <th className="px-3 py-2 font-semibold">{cfg.p1Label}</th>
                  <th className="px-3 py-2 font-semibold">{cfg.p2Label}</th>
                  <th className="px-3 py-2 font-semibold">{cfg.p3Label}</th>
                  <th className="px-3 py-2 font-semibold">{cfg.out1Label}</th>
                  <th className="px-3 py-2 font-semibold">{cfg.out2Label}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)] font-mono text-[var(--text-primary)]">
                {rows.map((r) => (
                  <tr key={r.sl} className="hover:bg-[var(--bg-muted)]/60">
                    <td className="px-3 py-2 font-sans font-bold text-[var(--text-muted)]">{r.sl}</td>
                    <td className="px-3 py-2">{r.p1}</td>
                    <td className="px-3 py-2">{r.p2}</td>
                    <td className="px-3 py-2">{r.p3}</td>
                    <td className="px-3 py-2 font-bold text-[var(--accent-primary)]">{r.out1}</td>
                    <td className="px-3 py-2 font-bold text-sky-700 dark:text-sky-300">{r.out2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

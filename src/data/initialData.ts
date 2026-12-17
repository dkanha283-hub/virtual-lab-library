import type { Department, Laboratory, Experiment, ExperimentSectionConfig } from '../types/lab'

export const DEFAULT_SECTIONS_CONFIG: ExperimentSectionConfig[] = [
  { id: 'aim', title: '1. Aim & Objectives', enabled: true, order: 1 },
  { id: 'outcomes', title: '2. Learning Outcomes', enabled: true, order: 2 },
  { id: 'apparatus', title: '3. Apparatus Required', enabled: true, order: 3 },
  { id: 'theory', title: '4. Engineering Theory', enabled: true, order: 4 },
  { id: 'equations', title: '5. Mathematical Equations', enabled: true, order: 5 },
  { id: 'circuit_diagram', title: '6. Circuit / Schematic Diagram', enabled: true, order: 6 },
  { id: 'model_3d', title: '7. Interactive 3D Engineering Model', enabled: true, order: 7 },
  { id: 'simulation', title: '8. Virtual Laboratory Simulation', enabled: true, order: 8 },
  { id: 'procedure', title: '9. Step-by-Step Procedure', enabled: true, order: 9 },
  { id: 'observations', title: '10. Live Observation Table', enabled: true, order: 10 },
  { id: 'calculations', title: '11. Engineering Calculations', enabled: true, order: 11 },
  { id: 'graphs', title: '12. Characteristic Graphs & Waveforms', enabled: true, order: 12 },
  { id: 'results', title: '13. Results & Engineering Conclusions', enabled: true, order: 13 },
  { id: 'precautions', title: '14. Safety & Lab Precautions', enabled: true, order: 14 },
  { id: 'viva', title: '15. Viva-Voce Questions & Answers', enabled: true, order: 15 },
  { id: 'references', title: '16. Standard Textbooks & References', enabled: true, order: 16 },
  { id: 'downloads', title: '17. Downloadable Lab Manuals & 3D Assets', enabled: true, order: 17 },
]

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept-ee',
    slug: 'electrical-engineering',
    code: 'EE',
    name: 'Electrical Engineering',
    shortName: 'Electrical (EE)',
    description: 'Electrical Machines, Network Theory, Power Systems, Power Electronics, and High-Voltage Engineering laboratories.',
    iconName: 'Zap',
    accentColor: 'sky',
    published: true,
  },
  {
    id: 'dept-eee',
    slug: 'electrical-electronics-engineering',
    code: 'EEE',
    name: 'Electrical and Electronics Engineering',
    shortName: 'EEE',
    description: 'BPUT R23 (2023–24) Electrical & Electronics curriculum covering shared EE/EEE labs (Sem 1–4) plus ETPC-series Control, Power Systems, Microprocessors & DSP labs (Sem 5–6).',
    iconName: 'Zap',
    accentColor: '#0284C7',
    published: true,
  },
  {
    id: 'dept-me',
    slug: 'mechanical-engineering',
    code: 'ME',
    name: 'Mechanical Engineering',
    shortName: 'Mechanical (ME)',
    description: 'Fluid Mechanics, Hydraulic Machines, Thermodynamics, Heat Transfer, and Theory of Machines virtual workbenches.',
    iconName: 'Cog',
    accentColor: 'amber',
    published: true,
  },
  {
    id: 'dept-ce',
    slug: 'civil-engineering',
    code: 'CE',
    name: 'Civil Engineering',
    shortName: 'Civil (CE)',
    description: 'Strength of Materials, Structural Analysis, Geotechnical Engineering, Concrete Technology, and Environmental Hydraulics.',
    iconName: 'Building2',
    accentColor: 'emerald',
    published: true,
  },
  {
    id: 'dept-ece',
    slug: 'electronics-communication',
    code: 'ECE',
    name: 'Electronics and Communication Engineering',
    shortName: 'Electronics (ECE)',
    description: 'Analog & Digital Circuits, Microprocessors, VLSI Design, Digital Signal Processing, and Microwave Communication.',
    iconName: 'Radio',
    accentColor: 'purple',
    published: true,
  },
  {
    id: 'dept-cse',
    slug: 'computer-science',
    code: 'CSE',
    name: 'Computer Science and Engineering',
    shortName: 'Computer Science (CSE)',
    description: 'Computer Architecture, Digital Logic Design, Operating Systems, Computer Networks, and Embedded Systems labs.',
    iconName: 'Terminal',
    accentColor: 'indigo',
    published: true,
  },
  {
    id: 'dept-it',
    slug: 'information-technology',
    code: 'IT',
    name: 'Information Technology',
    shortName: 'Info Tech (IT)',
    description: 'IoT Sensor Networks, Cloud Infrastructure, Cybersecurity Protocols, Web Engineering, and Database Systems.',
    iconName: 'Globe',
    accentColor: 'cyan',
    published: true,
  },
  {
    id: 'dept-che',
    slug: 'chemical-engineering',
    code: 'CHE',
    name: 'Chemical Engineering',
    shortName: 'Chemical (CHE)',
    description: 'Chemical Reaction Engineering, Mass Transfer Operations, Process Control, and Shell-and-Tube Heat Exchangers.',
    iconName: 'FlaskConical',
    accentColor: 'rose',
    published: true,
  },
  {
    id: 'dept-auto',
    slug: 'automobile-engineering',
    code: 'AE',
    name: 'Automobile Engineering',
    shortName: 'Automobile (AE)',
    description: 'IC Engine Testing, EV Powertrain Dynamics, Automotive Transmission, Aerodynamics, and Braking Diagnostics.',
    iconName: 'Gauge',
    accentColor: 'orange',
    published: true,
  },
  {
    id: 'dept-ie',
    slug: 'instrumentation-engineering',
    code: 'IE',
    name: 'Instrumentation Engineering',
    shortName: 'Instrumentation (IE)',
    description: 'Transducers & Industrial Sensors, PID Process Control, Bridge Measurements, and Virtual Oscilloscope Telemetry.',
    iconName: 'Activity',
    accentColor: 'teal',
    published: true,
  },
  {
    id: 'dept-bme',
    slug: 'biomedical-engineering',
    code: 'BME',
    name: 'Biomedical Engineering',
    shortName: 'Biomedical (BME)',
    description: 'Bio-Signal Acquisition (ECG/EEG), Medical Imaging Physics, Biomechanics, and Diagnostic Instrumentation.',
    iconName: 'HeartPulse',
    accentColor: 'pink',
    published: true,
  },
]

export const INITIAL_LABORATORIES: Laboratory[] = [
  {
    id: 'lab-ee-em1',
    slug: 'electrical-machines-1-lab',
    code: 'EEPC-301',
    name: 'Electrical Machines - I Laboratory',
    departmentId: 'dept-ee',
    semester: 3,
    description: 'Hands-on testing and 3D electromagnetic inspection of DC Shunt/Series/Compound Motors, Generators, and Single/Three-Phase Transformers.',
    incharge: 'Prof. S. K. Dash (Machines Division)',
    roomNumber: 'EE High-Bay Machine Hall - G02',
    equipmentHighlights: ['220V 5HP DC Shunt Motor', '3-Point Starter', 'Optical Tachometer'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-ee-eca',
    slug: 'electric-circuit-analysis-lab',
    code: 'EEPC-2201',
    name: 'Electric Circuit Analysis (ECA) Laboratory',
    departmentId: 'dept-ee',
    semester: 3,
    description: 'Network Theorems (Thevenin, Norton, Superposition, Maximum Power Transfer), Series/Parallel RLC Resonance, and Transient Response.',
    incharge: 'Prof. A. K. Mohanty (Circuits Group)',
    roomNumber: 'EE Main Building - Room 204',
    equipmentHighlights: ['100 MHz Dual-Trace DSO', 'DDS Function Generator', 'Decade RLC Boxes'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-ee-bee',
    slug: 'basic-electrical-engineering-lab',
    code: 'BEEC-101',
    name: 'Basic Electrical Engineering (BEE) Laboratory',
    departmentId: 'dept-ee',
    semester: 1,
    description: 'First-year B.Tech foundational laboratory covering AC/DC circuit measurements, three-phase star-delta connections, and magnetic circuits.',
    incharge: 'Lab Instructor Team (First Year B.Tech)',
    roomNumber: 'Central Workshop Block - Room 108',
    equipmentHighlights: ['3-Phase Variac', 'Clamp Meters', 'Wattmeters'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-me-fm',
    slug: 'fluid-mechanics-hydraulic-machines-lab',
    code: 'MEPC-304',
    name: 'Fluid Mechanics & Hydraulic Machines Laboratory',
    departmentId: 'dept-me',
    semester: 4,
    description: 'Experimental verification of Bernoulli theorem, Venturimeter discharge, Orifice meter, and Centrifugal/Pelton Turbine characteristics.',
    incharge: 'Dr. R. K. Nayak (Thermal & Fluids)',
    roomNumber: 'Hydraulics Annex - Hall B1',
    equipmentHighlights: ['Volute Centrifugal Pump', 'Bourdon Pressure Gauge', 'Venturimeter'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-ece-dld',
    slug: 'digital-logic-design-lab',
    code: 'ECPC-202',
    name: 'Digital Logic & Integrated Circuits Laboratory',
    departmentId: 'dept-ece',
    semester: 3,
    description: 'Universal NAND/NOR realization, Combinational Adders/Multiplexers, Flip-Flops, and CMOS/TTL IC 74xx breadboard verification.',
    incharge: 'Prof. M. Pattnaik (VLSI & Digital Lab)',
    roomNumber: 'Electronics Block - Room 305',
    equipmentHighlights: ['74xx TTL IC Trainer', 'Logic Probe', '+5V Regulated Supply'],
    featured: true,
    published: true,
  },
  // === Verified BPUT Odisha R23 (2023–24) Sem 1–6 EE & EEE Labs (RES-04) ===
  {
    id: 'lab-bput-physics',
    slug: 'physics-laboratory-23bs1201',
    code: '23BS1201',
    name: 'Physics Laboratory (Sem 1/2)',
    departmentId: 'dept-ee',
    semester: 1,
    description: 'Official BPUT R23 first-year Physics lab: Bar pendulum, Newton rings, diffraction grating, sonometer resonance, RLC circuit, BJT characteristics, Helmholtz coil & e/m ratio.',
    incharge: 'Basic Science & Humanities Division',
    roomNumber: 'Physics Block - Room 102',
    equipmentHighlights: ['Spectrometer', 'Helmholtz Coil', 'Newton Rings Apparatus'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-bput-chemistry',
    slug: 'chemistry-laboratory-23bs1202',
    code: '23BS1202',
    name: 'Chemistry Laboratory (Sem 1/2)',
    departmentId: 'dept-ee',
    semester: 2,
    description: 'Official BPUT R23 first-year Engineering Chemistry laboratory covering volumetric titrations, electrochemistry, water hardness, pH & conductivity measurements.',
    incharge: 'Basic Science & Humanities Division',
    roomNumber: 'Chemistry Block - Room 104',
    equipmentHighlights: ['Digital pH Meter', 'Conductivity Meter', 'Analytical Balance'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-bput-basic-elec',
    slug: 'basic-electronics-lab-23es1202',
    code: '23ES1202',
    name: 'Basic Electronics Laboratory (Sem 1/2)',
    departmentId: 'dept-eee',
    semester: 2,
    description: 'Official BPUT R23 first-year Basic Electronics lab covering PN/Zener diode V-I characteristics, rectifiers, clippers/clampers, BJT CE/CB curves, and Op-Amp circuits.',
    incharge: 'ECE / EEE First-Year Lab Team',
    roomNumber: 'Electronics Block - Room 112',
    equipmentHighlights: ['Dual DC Supply', 'DSO 100 MHz', 'Breadboard Trainer'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-bput-prog',
    slug: 'programming-lab-23es1203',
    code: '23ES1203',
    name: 'Programming Lab — C & Data Structures (Sem 1/2)',
    departmentId: 'dept-ee',
    semester: 1,
    description: 'Official BPUT R23 first-year Programming in C and Data Structures laboratory covering arrays, pointers, recursion, linked lists, stacks, queues, and sorting.',
    incharge: 'CSE / Computing Division',
    roomNumber: 'Central Computing Centre - Lab 2',
    equipmentHighlights: ['GCC/Linux Workstations', 'Algorithm Visualizer'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-bput-eng-graphics',
    slug: 'engineering-graphics-design-lab-23es1205',
    code: '23ES1205',
    name: 'Engineering Graphics & Design Lab (Sem 1/2)',
    departmentId: 'dept-ee',
    semester: 1,
    description: 'Official BPUT R23 first-year Engineering Graphics lab covering orthographic projection, isometric views, sectioning, and 2D/3D CAD fundamentals.',
    incharge: 'Mechanical Drawing Division',
    roomNumber: 'CAD Studio - Block A',
    equipmentHighlights: ['Drafting Tables', 'AutoCAD Workstations'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-bput-workshop',
    slug: 'workshop-digital-manufacturing-lab-23es1206',
    code: '23ES1206',
    name: 'Workshop & Digital Manufacturing Lab (Sem 1/2)',
    departmentId: 'dept-ee',
    semester: 2,
    description: 'Official BPUT R23 first-year Workshop & Digital Manufacturing lab covering fitting, welding, carpentry, sheet metal, lathe basics, and 3D printing/CNC intro.',
    incharge: 'Central Workshop Division',
    roomNumber: 'Central Workshop Hall - W1',
    equipmentHighlights: ['Bench Lathe', 'Arc Welding Unit', 'FDM 3D Printer'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-ee-adec',
    slug: 'analog-digital-electronic-circuits-lab-eopc2202',
    code: 'EOPC2202',
    name: 'Analog & Digital Electronic Circuits Lab (Sem 3)',
    departmentId: 'dept-ee',
    semester: 3,
    description: 'Shared BPUT R23 Sem 3 EE & EEE lab covering BJT/MOSFET amplifiers, Op-Amp linear/non-linear circuits, active filters, combinational & sequential digital ICs.',
    incharge: 'EE & EEE Electronics Division',
    roomNumber: 'Electronics Block - Room 208',
    equipmentHighlights: ['Analog/Digital IC Trainer', 'Dual-Trace DSO', 'Function Generator'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-ee-em2',
    slug: 'electrical-machines-2-lab-eepc2203',
    code: 'EEPC2203',
    name: 'Electrical Machines - II Laboratory (Sem 4)',
    departmentId: 'dept-ee',
    semester: 4,
    description: 'Shared BPUT R23 Sem 4 EE & EEE lab covering 3-phase induction motors (no-load, blocked-rotor, load test), alternators (EMF/MMF/ZPF regulation), and synchronous motor V-curves.',
    incharge: 'Machines Division',
    roomNumber: 'EE High-Bay Machine Hall - G04',
    equipmentHighlights: ['3-Phase Induction Motor Rig', 'Alternator Set', '3-Phase Variac'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-ee-emi',
    slug: 'electrical-measurement-instrumentation-lab-eepc2204',
    code: 'EEPC2204',
    name: 'Electrical Measurement & Instrumentation Lab (Sem 4)',
    departmentId: 'dept-ee',
    semester: 4,
    description: 'Shared BPUT R23 Sem 4 EE & EEE lab covering AC/DC bridges (Kelvin, Wheatstone, Maxwell, Schering), CT/PT testing, energy meter calibration, and LVDT/RTD transducers.',
    incharge: 'Instrumentation Division',
    roomNumber: 'EE Main Building - Room 210',
    equipmentHighlights: ['AC Bridge Kit', 'LVDT Trainer', 'Standard Energy Meter'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-ee-pe',
    slug: 'power-electronics-lab-ecpc2202',
    code: 'ECPC2202',
    name: 'Power Electronics Laboratory (Sem 4)',
    departmentId: 'dept-ee',
    semester: 4,
    description: 'Shared BPUT R23 Sem 4 EE & EEE lab covering SCR/MOSFET/IGBT characteristics, controlled rectifiers, DC-DC choppers (Buck/Boost), single/three-phase VSIs, and AC voltage controllers.',
    incharge: 'Power Electronics Division',
    roomNumber: 'EE Main Building - Room 302',
    equipmentHighlights: ['SCR Triggering Kit', 'Buck-Boost Trainer', 'Isolated DSO Probes'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-ee-sns',
    slug: 'signals-and-systems-lab-eopc2203',
    code: 'EOPC2203',
    name: 'Signals & Systems Laboratory (Sem 4)',
    departmentId: 'dept-ee',
    semester: 4,
    description: 'Shared BPUT R23 Sem 4 EE & EEE simulation lab covering signal operations, convolution, Fourier series/transform, Laplace & Z-transform, and sampling theorem verification.',
    incharge: 'Signals & Systems Division',
    roomNumber: 'EE Simulation Lab - Room 306',
    equipmentHighlights: ['MATLAB / Octave', 'Python SciPy Suite'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-ee-cs',
    slug: 'control-system-lab-eepc3201',
    code: 'EEPC3201',
    name: 'Control System Laboratory (Sem 5 — EE)',
    departmentId: 'dept-ee',
    semester: 5,
    description: 'Official BPUT R23 Sem 5 EE Control System Lab: DC servomotor, synchro pair, PID controller tuning, time-response analysis, Bode/Nyquist/Root Locus stability plots.',
    incharge: 'Control & Automation Division',
    roomNumber: 'EE Control Lab - Room 310',
    equipmentHighlights: ['PID Controller Trainer', 'DC Position Servo', 'MATLAB Control Toolbox'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-eee-cs',
    slug: 'control-system-lab-etpc3201',
    code: 'ETPC3201',
    name: 'Control System Laboratory (Sem 5 — EEE)',
    departmentId: 'dept-eee',
    semester: 5,
    description: 'Official BPUT R23 Sem 5 EEE Control System Lab (ETPC3201): DC/AC servomotor, PID tuning, lead-lag compensators, and frequency-domain stability analysis.',
    incharge: 'EEE Control Division',
    roomNumber: 'EEE Control Lab - Room 310',
    equipmentHighlights: ['PID Controller Trainer', 'Synchro Transmitter-Receiver', 'DSO'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-ee-pss',
    slug: 'power-system-simulation-lab-eepc3202',
    code: 'EEPC3202',
    name: 'Power System Simulation Laboratory (Sem 5 — EE)',
    departmentId: 'dept-ee',
    semester: 5,
    description: 'Official BPUT R23 Sem 5 EE lab covering transmission line parameter calculation, Y-bus formation, load flow (GS/NR/FDLF), economic dispatch, and short-circuit fault analysis.',
    incharge: 'Power Systems Division',
    roomNumber: 'Power Simulation Lab - Room 314',
    equipmentHighlights: ['Power Flow Simulator', 'ETAP / MATLAB Simulink'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-eee-pss',
    slug: 'power-system-simulation-lab-etpc3202',
    code: 'ETPC3202',
    name: 'Power System Simulation Laboratory (Sem 5 — EEE)',
    departmentId: 'dept-eee',
    semester: 5,
    description: 'Official BPUT R23 Sem 5 EEE lab (ETPC3202): Transmission line modeling, Y-bus/Z-bus, Gauss-Seidel/Newton-Raphson load flow, and fault studies.',
    incharge: 'EEE Power Systems Division',
    roomNumber: 'Power Simulation Lab - Room 314',
    equipmentHighlights: ['Power Flow Simulator', 'Simulink'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-ee-mp',
    slug: 'microprocessor-microcontroller-lab-eepc3203',
    code: 'EEPC3203',
    name: 'Microprocessor & Microcontroller Lab (Sem 5 — EE)',
    departmentId: 'dept-ee',
    semester: 5,
    description: 'Official BPUT R23 Sem 5 EE lab covering 8085/8086 assembly programming, 8051 microcontroller timers/interrupts, ADC/DAC, stepper motor, and LCD interfacing.',
    incharge: 'Embedded Systems Division',
    roomNumber: 'Microprocessor Lab - Room 318',
    equipmentHighlights: ['8085/8051 Trainer Kit', 'Stepper Motor Interface', 'Logic Analyzer'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-eee-mp',
    slug: 'microprocessor-microcontroller-lab-etpc3203',
    code: 'ETPC3203',
    name: 'Microprocessor & Microcontroller Lab (Sem 5 — EEE)',
    departmentId: 'dept-eee',
    semester: 5,
    description: 'Official BPUT R23 Sem 5 EEE lab (ETPC3203): 8085 & 8051 assembly/embedded C programming, peripheral interfacing, PWM generation, and motor control.',
    incharge: 'EEE Embedded Division',
    roomNumber: 'Microprocessor Lab - Room 318',
    equipmentHighlights: ['8051 Dev Board', 'DAC0808 Module', 'Keil uVision'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-ee-ps',
    slug: 'power-system-lab-eepc3204',
    code: 'EEPC3204',
    name: 'Power System Laboratory (Sem 6 — EE)',
    departmentId: 'dept-ee',
    semester: 6,
    description: 'Official BPUT R23 Sem 6 EE Power System Lab: ABCD transmission parameters, Ferranti effect, string efficiency of insulators, overcurrent/impedance relay testing, and load-frequency control.',
    incharge: 'High Voltage & Power Division',
    roomNumber: 'EE Power Lab - Hall P2',
    equipmentHighlights: ['Transmission Line Model', 'Numerical Relay Kit', 'Oil BDV Tester'],
    featured: true,
    published: true,
  },
  {
    id: 'lab-eee-ps',
    slug: 'power-system-lab-etpc3204',
    code: 'ETPC3204',
    name: 'Power System Laboratory (Sem 6 — EEE)',
    departmentId: 'dept-eee',
    semester: 6,
    description: 'Official BPUT R23 Sem 6 EEE Power System Lab (ETPC3204): Protection relays, fault analysis, insulator string efficiency, and transient stability.',
    incharge: 'EEE Power Division',
    roomNumber: 'EE Power Lab - Hall P2',
    equipmentHighlights: ['Overcurrent Relay Rig', 'Artificial Line Model'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-ee-dsp',
    slug: 'digital-signal-processing-lab-eepc3205',
    code: 'EEPC3205',
    name: 'Digital Signal Processing Laboratory (Sem 6 — EE)',
    departmentId: 'dept-ee',
    semester: 6,
    description: 'Official BPUT R23 Sem 6 EE DSP Lab: DFT/FFT computation, circular convolution, FIR (windowing) & IIR (Butterworth/Chebyshev) digital filter design.',
    incharge: 'Signal Processing Division',
    roomNumber: 'DSP Lab - Room 322',
    equipmentHighlights: ['TMS320 DSP Kit', 'MATLAB / Octave DSP'],
    featured: false,
    published: true,
  },
  {
    id: 'lab-eee-dsp',
    slug: 'digital-signal-processing-lab-etpc3205',
    code: 'ETPC3205',
    name: 'Digital Signal Processing Laboratory (Sem 6 — EEE)',
    departmentId: 'dept-eee',
    semester: 6,
    description: 'Official BPUT R23 Sem 6 EEE DSP Lab (ETPC3205): FFT spectrum analysis, real-time FIR/IIR filtering, and DSP processor implementation.',
    incharge: 'EEE Signal Processing Division',
    roomNumber: 'DSP Lab - Room 322',
    equipmentHighlights: ['DSP Trainer Board', 'DSO Spectrum View'],
    featured: false,
    published: true,
  },

]

export const INITIAL_EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-dc-motor-speed',
    slug: 'speed-control-of-dc-shunt-motor',
    code: 'EM1-EXP-01',
    experimentNumber: 'EXP-01',
    title: 'Speed Control of DC Shunt Motor by Armature Voltage & Field Flux Control',
    status: 'published',
    viewsCount: 1420,
    createdAt: '2026-10-15',
    updatedAt: '2026-11-12',
    authorName: 'Prof. S. K. Dash',
    authorRole: 'instructor',
    topics: ['DC Machines', 'Speed Control', 'Flux Weakening', 'Armature Control', 'Back EMF'],
    has3dModel: true,
    hasSimulation: true,
    labId: 'lab-ee-em1',
    departmentId: 'dept-ee',
    semester: 3,
    difficulty: 'Intermediate',
    estimatedMinutes: 120,
    published: true,
    summary: 'Investigate the speed variations of a 220V, 5 HP, 1500 RPM Four-Pole DC Shunt Motor above and below rated base speed using Field Rheostat (Flux Weakening) and Armature Rheostat / Voltage Control.',
    aim: 'To perform speed control of a 220V DC Shunt Motor using: (a) Armature Voltage / Resistance Control (below rated speed) and (b) Field Flux Control (above rated speed), and to plot the N vs Va, N vs If, and N vs Torque curves.',
    objectives: [
      'Understand the fundamental back-EMF speed equation N ∝ (V_a - I_a R_a) / Φ of a DC machine.',
      'Obtain speeds below base speed (constant torque region) by varying effective armature voltage V_a.',
      'Obtain speeds above base speed (constant power region) by increasing field rheostat resistance R_f to weaken field flux Φ.',
      'Inspect the internal 4-pole stator, laminated armature core, commutator segments, and carbon brushes in 3D.'
    ],
    learningOutcomes: [
      'CO1: Ability to wire a 3-point starter, field rheostat, and armature rheostat safely with a 4-terminal DC shunt machine.',
      'CO2: Explain why a DC shunt motor must NEVER be started with an open field circuit (runaway speed hazard).',
      'CO3: Quantitatively compute Back EMF (E_b), armature copper loss (I_a² R_a), and shaft speed (RPM) from live instrument readings.'
    ],
    apparatus: [
      { name: 'DC Shunt Motor', specification: '220 V DC, 5 HP (3.7 kW), 1500 RPM, I_a = 19 A, R_a = 1.2 Ω, R_f = 220 Ω', quantity: 1 },
      { name: '3-Point DC Motor Starter', specification: '220 V, 25 A with No-Volt Release (NVR) and Overload Release (OLR)', quantity: 1 },
      { name: 'Field Rheostat (Wire-Wound)', specification: '0 – 300 Ω, 2.5 A continuous rating', quantity: 1 },
      { name: 'Armature Rheostat (Wire-Wound)', specification: '0 – 25 Ω, 20 A continuous rating', quantity: 1 },
      { name: 'DC Moving-Coil Voltmeter', specification: '0 – 300 V MC Type', quantity: 1 },
      { name: 'DC Moving-Coil Ammeters', specification: '0 – 2 A (Field) and 0 – 25 A (Armature)', quantity: 2 },
      { name: 'Digital Optical Tachometer', specification: '0 – 5000 RPM (±1 RPM accuracy)', quantity: 1 }
    ],
    theory: `The rotational speed N (in RPM) of a DC Shunt Motor is governed by the Induced Back-EMF equation:

E_b = (P · Φ · Z · N) / (60 · A)  =  k_e · Φ · ω

From Kirchhoff's Voltage Law applied to the armature circuit:
E_b = V_a - I_a · (R_a + R_ext)

Combining both expressions yields the fundamental speed equation:
N = [ V_a - I_a · (R_a + R_ext) ] / (k · Φ)

1. Armature Voltage / Resistance Control (Below Base Speed):
By keeping field current I_f constant at its rated value (field rheostat set to 0 Ω minimum), the magnetic flux Φ remains constant. Decreasing the applied armature voltage V_a (or inserting external resistance R_ext in series with the armature) reduces the back-EMF E_b and proportionally reduces motor speed N below the rated 1500 RPM.

2. Field Flux Control (Above Base Speed):
By keeping armature voltage V_a at rated 220 V and inserting external resistance R_f_ext into the shunt field circuit, the field current I_f = V_f / (R_f + R_f_ext) decreases. Since flux Φ is proportional to I_f (prior to severe magnetic saturation), weakening Φ forces the motor to accelerate above 1500 RPM to generate the required back-EMF E_b.`,
    equations: [
      {
        label: 'Back-EMF Equation',
        formula: 'E_b = V_a - I_a · (R_a + R_ext)   [Volts]',
        variables: 'V_a = Applied Armature Voltage (V), I_a = Armature Current (A), R_a = Armature Winding Resistance (1.2 Ω), R_ext = External Armature Rheostat (Ω)'
      },
      {
        label: 'Shunt Field Current & Flux Relation',
        formula: 'I_f = V_supply / (R_f + R_f_ext)   [Amperes]',
        variables: 'R_f = Field Winding Resistance (220 Ω), R_f_ext = External Field Rheostat (0 to 300 Ω)'
      },
      {
        label: 'Shaft Speed Equation',
        formula: 'N = N_rated · (E_b / E_b_rated) · (I_f_rated / I_f)   [RPM]',
        variables: 'N_rated = 1500 RPM at V_a = 220 V, I_f_rated = 1.0 A'
      },
      {
        label: 'Electromagnetic Torque',
        formula: 'T_e = (E_b · I_a) / (2π · N / 60)   [N·m]',
        variables: 'T_e = Developed Electromagnetic Torque (N·m), ω = 2πN/60 (rad/s)'
      }
    ],
    circuitDiagramSvgType: 'dc-shunt',
    circuitDiagramDescription: 'Standard 4-terminal DC Shunt Motor test bench schematic with 220V DC Supply, DPST Main Switch, 3-Point Starter (L, F, A terminals), Shunt Field Ammeter (0-2A) in series with Field Rheostat across Z-ZZ, and Armature Rheostat + Voltmeter across A-AA.',
    model3dPreset: 'dc-shunt-motor',
    simulationPreset: 'dc-motor-speed-control',
    procedure: [
      'Verify all circuit connections as per the schematic diagram before switching ON the 220V DC supply.',
      'Set the Field Rheostat to its MINIMUM resistance position (0 Ω cut-in) so that full rated field flux is present at starting.',
      'Set the Armature Rheostat to its MAXIMUM resistance position to limit initial starting inrush current.',
      'Close the DPST main switch and slowly move the 3-Point Starter handle from OFF to ON until the No-Volt Release (NVR) electromagnet holds it.',
      'Part A (Armature Control): Keep Field Current I_f constant at 1.0 A. Gradually vary the effective Armature Voltage V_a from 100 V to 220 V in steps of 20 V and record V_a, I_a, E_b, and Speed N (RPM) in the Observation Table.',
      'Part B (Field Flux Control): Keep Armature Voltage fixed at rated 220 V. Gradually increase Field Rheostat resistance to reduce I_f from 1.0 A down to 0.55 A in steps, recording I_f and Speed N (RPM) at each step.'
    ],
    sampleCalculations: `At Rated Base Point:
• Supply Voltage V_a = 220 V, Field Current I_f = 1.00 A, Load Armature Current I_a = 8.50 A, R_a = 1.20 Ω
• Back EMF: E_b = 220 - (8.50 × 1.20) = 220 - 10.20 = 209.80 V
• Speed N = 1500 × (209.80 / 209.80) × (1.00 / 1.00) = 1500 RPM

During Field Weakening (R_f_ext = 110 Ω):
• Field Current I_f = 220 / (220 + 110) = 0.667 A
• New Speed N = 1500 × (1.00 / 0.667) ≈ 2249 RPM`,
    resultsTemplate: '1. In Armature Voltage Control, speed varied linearly from 650 RPM to 1500 RPM below base speed with constant flux.\n2. In Field Flux Control, speed increased inversely with field current from 1500 RPM to 2450 RPM above base speed.',
    precautions: [
      'NEVER open the shunt field circuit while the motor is running—zero flux causes dangerously high runaway speed.',
      'Always keep the Field Rheostat at MINIMUM resistance (0 Ω) at the time of starting the motor.',
      'Ensure carbon brushes make smooth, spark-free contact with the copper commutator segments.',
      'Do not exceed 180% of rated base speed (2700 RPM) during field weakening to prevent centrifugal damage to rotor windings.'
    ],
    vivaQuestions: [
      {
        id: 'v1',
        question: 'Why should the field rheostat be kept at minimum resistance when starting a DC shunt motor?',
        answer: 'Starting torque T_e = k · Φ · I_a is directly proportional to field flux Φ. Keeping the field rheostat at minimum resistance (0 Ω) ensures maximum rated field current I_f and maximum starting flux Φ, producing high starting torque and preventing excessive starting armature current.'
      },
      {
        id: 'v2',
        question: 'What happens if the shunt field winding accidentally opens while a DC shunt motor is running on no-load?',
        answer: 'Since N ∝ E_b / Φ, if the field circuit opens, the flux Φ drops to a tiny residual magnetism value (~5%). To generate the required back-EMF, the motor accelerates to dangerously high runaway speeds that can mechanically destroy the commutator and rotor.'
      },
      {
        id: 'v3',
        question: 'Which speed control method is suitable for speeds below rated speed, and which for above rated speed?',
        answer: 'Armature voltage/resistance control provides speeds BELOW rated base speed (constant torque drive), whereas Field flux control provides speeds ABOVE rated base speed (constant power drive) because flux cannot be increased appreciably beyond rated saturation.'
      }
    ],
    references: [
      'P. S. Bimbhra, "Electrical Machinery", 7th Edition, Khanna Publishers.',
      'I. J. Nagrath & D. P. Kothari, "Electric Machines", 5th Edition, McGraw Hill Education.',
      'A. E. Fitzgerald, C. Kingsley, S. D. Umans, "Electric Machinery", 7th Edition, McGraw-Hill.'
    ],
    downloads: [
      {
        id: 'dl-em1-01',
        title: 'EM-I Lab Manual — Exp 01: DC Shunt Motor Speed Control (Complete Lab Sheet)',
        fileType: 'PDF',
        fileSize: '1.4 MB',
        url: '#manual-dc-shunt-motor',
        requiresAuth: false
      },
      {
        id: 'dl-em1-02',
        title: 'Four-Pole DC Shunt Machine CAD Assembly & Cutaway Reference (.GLB)',
        fileType: 'GLB',
        fileSize: '4.8 MB',
        url: '#glb-dc-shunt-motor',
        requiresAuth: true
      },
      {
        id: 'dl-em1-03',
        title: 'GATE EE Past Year Numerical Solutions on DC Motor Speed Control',
        fileType: 'PDF',
        fileSize: '890 KB',
        url: '#gate-ee-dc-motor-notes',
        requiresAuth: true
      }
    ],
    sectionsConfig: DEFAULT_SECTIONS_CONFIG
  },
  {
    id: 'exp-series-rlc-resonance',
    slug: 'frequency-response-series-rlc-circuit',
    code: 'EEPC2201-EXP-04',
    experimentNumber: 'EXP-04',
    title: 'Frequency Response & Resonance Analysis of a Series R-L-C Circuit',
    status: 'published',
    viewsCount: 1185,
    createdAt: '2026-10-22',
    updatedAt: '2026-11-14',
    authorName: 'Prof. A. K. Mohanty',
    authorRole: 'instructor',
    topics: ['Series Resonance', 'Quality Factor', 'Bandwidth', 'Impedance', 'Oscilloscope'],
    has3dModel: true,
    hasSimulation: true,
    labId: 'lab-ee-eca',
    departmentId: 'dept-ee',
    semester: 3,
    difficulty: 'Intermediate',
    estimatedMinutes: 90,
    published: true,
    summary: 'Determine the Resonant Frequency (f₀), Half-Power Cut-off Frequencies (f₁, f₂), Bandwidth (BW), and Quality Factor (Q) of a Series R-L-C circuit using a Digital Function Generator and Dual-Channel Oscilloscope.',
    aim: 'To plot the current vs. frequency resonance curve of a Series R-L-C circuit excited by a variable-frequency sinusoidal source, and to verify the resonant frequency f₀ = 1 / (2π√(LC)), Quality Factor Q₀ = (1/R)√(L/C), and Bandwidth BW = R / (2πL).',
    objectives: [
      'Observe the transition of circuit impedance Z(jω) = R + j(ωL - 1/ωC) from capacitive (f < f₀) to purely resistive (f = f₀) to inductive (f > f₀).',
      'Measure the maximum RMS current I_max = V_rms / R at series resonance when X_L = X_C.',
      'Locate the lower and upper -3 dB half-power frequencies (f₁ and f₂) where I = I_max / √2 = 0.707 · I_max.',
      'Inspect voltage magnification across the inductor (V_L = Q · V_s) and capacitor (V_C = Q · V_s) at resonance.'
    ],
    learningOutcomes: [
      'CO1: Operate a precision Function Generator and Dual-Trace CRO/DSO to capture frequency response and phase angle θ.',
      'CO2: Analytically and experimentally determine Quality Factor (Q) and selectivity of tuned RLC filters.',
      'CO3: Compare theoretical and experimental bandwidths and account for internal inductor winding resistance R_L.'
    ],
    apparatus: [
      { name: 'DDS Function Generator', specification: '1 Hz – 2 MHz, 0 – 20 Vpp Sine/Square/Triangle Output, 50 Ω', quantity: 1 },
      { name: 'Dual-Channel Digital Storage Oscilloscope (DSO)', specification: '100 MHz Bandwidth, 1 GS/s Sample Rate', quantity: 1 },
      { name: 'Decade Resistance Box', specification: '10 Ω to 1000 Ω, ±1% Precision', quantity: 1 },
      { name: 'Precision Air-Core Inductor Box', specification: '10 mH to 200 mH low-loss tapped inductor', quantity: 1 },
      { name: 'Decade Capacitance Box', specification: '0.01 µF to 10 µF polypropylene film capacitor', quantity: 1 }
    ],
    theory: `In a Series R-L-C circuit connected across an AC sinusoidal source V ∠0°, the total complex impedance is:
Z(f) = R + j (X_L - X_C) = R + j (2πfL - 1 / (2πfC))

The magnitude of impedance is:
|Z| = √[ R² + (2πfL - 1/(2πfC))² ]

Series Resonance occurs at the specific frequency f₀ where Inductive Reactance equals Capacitive Reactance (X_L = X_C):
2πf₀L = 1 / (2πf₀C)   ⇒   f₀ = 1 / [ 2π √(L · C) ]   [Hz]

At f = f₀:
1. Total impedance is minimum and purely resistive: Z_min = R.
2. Circuit current is maximum: I_max = V_rms / R, and is strictly in phase with supply voltage (Power Factor cos φ = 1.0).
3. Half-Power Frequencies (f₁ and f₂): The frequencies where current drops to I_max / √2 (power drops to half of P_max).
4. Bandwidth: BW = f₂ - f₁ = R / (2πL)  [Hz].
5. Quality Factor: Q₀ = f₀ / BW = (2πf₀L) / R = (1 / R) · √(L / C).`,
    equations: [
      {
        label: 'Resonant Frequency',
        formula: 'f₀ = 1 / (2π · √(L · C))   [Hz]',
        variables: 'L = Inductance in Henries (H), C = Capacitance in Farads (F)'
      },
      {
        label: 'Complex Impedance & Phase Angle',
        formula: '|Z| = √(R² + (X_L - X_C)²),   φ = tan⁻¹((X_L - X_C) / R)',
        variables: 'X_L = 2πfL (Ω), X_C = 1/(2πfC) (Ω), φ = Phase angle between V and I (deg)'
      },
      {
        label: 'Quality Factor & Bandwidth',
        formula: 'Q₀ = (1 / R) · √(L / C),   BW = f₂ - f₁ = f₀ / Q₀   [Hz]',
        variables: 'f₁ = Lower -3 dB cut-off frequency, f₂ = Upper -3 dB cut-off frequency'
      }
    ],
    circuitDiagramSvgType: 'series-rlc',
    circuitDiagramDescription: 'Series connection of Sine Wave Function Generator (Vs), non-inductive Resistor (R), Inductor (L), and Capacitor (C) with Channel-1 & Channel-2 CRO probes measuring source voltage and current sense resistor drop.',
    model3dPreset: 'rlc-workbench',
    simulationPreset: 'series-rlc-resonance',
    procedure: [
      'Connect the Function Generator, Decade Resistor R, Inductor L, and Capacitor C in a single series loop on the workbench.',
      'Set initial component values (e.g., R = 50 Ω, L = 100 mH, C = 1.0 µF) and set Function Generator RMS amplitude to V_s = 10 V.',
      'Sweep the source frequency f from 100 Hz up to 1200 Hz, taking closer frequency steps near the resonant peak around 503 Hz.',
      'At each frequency step, record frequency f (Hz), inductive reactance X_L, capacitive reactance X_C, impedance |Z|, RMS current I (mA), and phase angle φ.',
      'Plot the resonance curve (Current I in mA vs. Frequency f in Hz) and mark I_max, 0.707·I_max, f₁, f₀, and f₂.'
    ],
    sampleCalculations: `For R = 50 Ω, L = 100 mH (0.1 H), C = 1.0 µF (10⁻⁶ F), V_s = 10 V:
• Theoretical Resonant Frequency: f₀ = 1 / (2π √(0.1 × 10⁻⁶)) = 503.29 Hz
• Maximum Current at Resonance: I_max = V_s / R = 10 V / 50 Ω = 0.200 A = 200 mA
• Half-Power Current: I_hp = 200 / √2 = 141.42 mA
• Quality Factor: Q₀ = (1 / 50) × √(0.1 / 10⁻⁶) = 6.325
• Bandwidth: BW = f₀ / Q₀ = 503.29 / 6.325 = 79.58 Hz`,
    resultsTemplate: 'The Series R-L-C circuit exhibited sharp current resonance at f₀ = 503.3 Hz with I_max = 200 mA, Quality Factor Q₀ = 6.32, and -3 dB Bandwidth BW = 79.6 Hz.',
    precautions: [
      'Keep the Function Generator output amplitude constant across the entire frequency sweep.',
      'Account for the 50 Ω internal source impedance of the signal generator or measure terminal voltage directly with CRO Channel 1.',
      'At high Quality Factor (low R), voltage across L and C equals Q · V_s and can exceed supply voltage significantly—verify capacitor voltage rating.'
    ],
    vivaQuestions: [
      {
        id: 'rlc-v1',
        question: 'Why is a Series RLC resonant circuit called an Acceptor Circuit?',
        answer: 'At the resonant frequency f₀, the inductive and capacitive reactances cancel out (X_L = X_C), resulting in minimum impedance (Z = R) and maximum current. Thus, it readily accepts currents at f₀ while rejecting other frequencies.'
      },
      {
        id: 'rlc-v2',
        question: 'What is the nature of power factor of a Series RLC circuit below, at, and above resonant frequency?',
        answer: 'Below f₀ (f < f₀), X_C > X_L so the circuit is capacitive with a LEADING power factor. At f = f₀, X_L = X_C so it is purely resistive with UNITY (1.0) power factor. Above f₀ (f > f₀), X_L > X_C so it is inductive with a LAGGING power factor.'
      }
    ],
    references: [
      'M. E. Van Valkenburg, "Network Analysis", 3rd Edition, Pearson Education.',
      'C. K. Alexander & M. N. O. Sadiku, "Fundamentals of Electric Circuits", 6th Edition, McGraw-Hill.'
    ],
    downloads: [
      {
        id: 'dl-eca-01',
        title: 'EEPC-2201 Lab Manual — Series & Parallel RLC Resonance Experiment',
        fileType: 'PDF',
        fileSize: '1.1 MB',
        url: '#manual-series-rlc',
        requiresAuth: false
      },
      {
        id: 'dl-eca-02',
        title: '3D CRO & RLC Workbench Scene Asset (.GLB)',
        fileType: 'GLB',
        fileSize: '3.2 MB',
        url: '#glb-rlc-workbench',
        requiresAuth: true
      }
    ],
    sectionsConfig: DEFAULT_SECTIONS_CONFIG
  },
  {
    id: 'exp-centrifugal-pump',
    slug: 'performance-characteristics-of-centrifugal-pump',
    code: 'MEPC304-EXP-02',
    experimentNumber: 'EXP-02',
    title: 'Constant-Speed Performance Characteristics of a Single-Stage Centrifugal Pump',
    status: 'published',
    viewsCount: 890,
    createdAt: '2026-11-01',
    updatedAt: '2026-11-15',
    authorName: 'Dr. R. K. Nayak',
    authorRole: 'instructor',
    topics: ['Centrifugal Pump', 'Manometric Head', 'Best Efficiency Point', 'Hydraulics'],
    has3dModel: true,
    hasSimulation: true,
    labId: 'lab-me-fm',
    departmentId: 'dept-me',
    semester: 4,
    difficulty: 'Intermediate',
    estimatedMinutes: 120,
    published: true,
    summary: 'Evaluate Total Manometric Head (H_m), Discharge (Q), Water Power, Shaft Brake Power, and Overall Efficiency (η_o) of a Volute Centrifugal Pump at various delivery valve openings.',
    aim: 'To conduct a constant-speed test on a single-stage Centrifugal Pump and plot the operating characteristic curves: Total Head (H_m) vs. Discharge (Q), Shaft Power (P_s) vs. Discharge (Q), and Overall Efficiency (η) vs. Discharge (Q).',
    objectives: [
      'Measure suction vacuum head (h_s) and delivery pressure gauge head (h_d) across different flow rates.',
      'Calculate hydraulic output power P_w = ρ · g · Q · H_m in Watts.',
      'Determine the Best Efficiency Point (BEP) of the impeller-volute casing assembly.'
    ],
    learningOutcomes: [
      'CO1: Identify suction eye, backward-curved impeller vanes, volute casing, and mechanical stuffing box on a 3D pump.',
      'CO2: Apply Euler’s turbomachinery head equation and affinity laws (Q ∝ N, H ∝ N², P ∝ N³).'
    ],
    apparatus: [
      { name: 'Single-Stage Volute Centrifugal Pump', specification: '2 HP, 2880 RPM, 50 mm × 40 mm Suction/Delivery', quantity: 1 },
      { name: 'Bourdon Pressure Gauge (Delivery)', specification: '0 – 4 kg/cm²', quantity: 1 },
      { name: 'Vacuum Gauge (Suction)', specification: '0 – 760 mm Hg', quantity: 1 },
      { name: 'Sump & Measuring Tank with Piezometer', specification: '0.8 m × 0.6 m calibrated collecting tank', quantity: 1 }
    ],
    theory: `A Centrifugal Pump converts mechanical rotational energy of an impeller into kinetic and pressure energy of an incompressible fluid. As fluid enters the impeller eye axially and exits radially through backward-curved vanes into a gradually expanding volute casing, velocity head converts into static pressure head.

Total Manometric Head (H_m):
H_m = h_d + h_s + (V_d² - V_s²) / (2g)   [meters of water]

Hydraulic (Water) Power Output:
P_w = ρ · g · Q · H_m   [Watts]   (where ρ = 1000 kg/m³, g = 9.81 m/s²)

Overall Pump Efficiency:
η_o = (P_w / P_shaft) × 100   [%]`,
    equations: [
      {
        label: 'Manometric Head & Affinity Scaling',
        formula: 'H_m = H_shutoff · (N / N₀)² - K_f · Q²   [m]',
        variables: 'H_m = Total Head (m), Q = Discharge (L/s or m³/s), N = Impeller Speed (RPM)'
      },
      {
        label: 'Hydraulic Power & Efficiency',
        formula: 'P_w = ρ · g · Q · H_m   [W],   η = (P_w / P_shaft) × 100%',
        variables: 'ρ = 1000 kg/m³, g = 9.81 m/s², P_shaft = Input mechanical power (W)'
      }
    ],
    circuitDiagramSvgType: 'pump-loop',
    circuitDiagramDescription: 'Closed-loop hydraulic test rig showing Sump Tank, Foot Valve with Strainer, Suction Pipe with Vacuum Gauge, Volute Centrifugal Pump driven by 3-Phase Induction Motor, Delivery Pressure Gauge, Gate Control Valve, and Measuring Tank.',
    model3dPreset: 'centrifugal-pump',
    simulationPreset: 'bernoulli-flow-rig',
    procedure: [
      'Prime the centrifugal pump completely with water to expel any trapped air from the suction pipe and impeller casing.',
      'Close the delivery gate valve fully (Q = 0 shut-off condition) and switch ON the driving motor.',
      'Record the shut-off delivery pressure, suction vacuum reading, impeller speed N, and input motor power.',
      'Open the delivery gate valve in 6 progressive steps from 0% to 100% open, recording discharge Q (L/s), Total Head H_m (m), and Efficiency η (%).'
    ],
    sampleCalculations: `At Best Efficiency Point (BEP):
• Impeller Speed N = 2850 RPM, Discharge Q = 4.5 L/s (0.0045 m³/s), Total Head H_m = 18.4 m
• Water Power Output: P_w = 1000 × 9.81 × 0.0045 × 18.4 = 812.3 W
• Shaft Input Power: P_shaft = 1210 W
• Overall Efficiency: η = (812.3 / 1210) × 100 = 67.1%`,
    resultsTemplate: 'Best Efficiency Point (BEP) was achieved at Q = 4.5 L/s with Total Head H_m = 18.4 m and Peak Efficiency η_max = 67.1%.',
    precautions: [
      'Never run a centrifugal pump dry without priming—running dry destroys the mechanical seal and causes air binding.',
      'Always start the centrifugal pump with the delivery gate valve CLOSED to minimize starting load on the motor.'
    ],
    vivaQuestions: [
      {
        id: 'me-v1',
        question: 'Why is a centrifugal pump started with its delivery valve closed?',
        answer: 'For a centrifugal pump, shaft power consumption is minimum at zero discharge (Q = 0, shut-off head). Starting with the delivery valve closed reduces the starting current and mechanical load on the driving electric motor.'
      }
    ],
    references: [
      'R. K. Bansal, "A Textbook of Fluid Mechanics and Hydraulic Machines", Laxmi Publications.',
      'F. M. White, "Fluid Mechanics", 8th Edition, McGraw-Hill.'
    ],
    downloads: [
      {
        id: 'dl-me-01',
        title: 'Hydraulics Lab Manual — Centrifugal Pump Characteristic Curves',
        fileType: 'PDF',
        fileSize: '1.2 MB',
        url: '#manual-pump',
        requiresAuth: false
      }
    ],
    sectionsConfig: DEFAULT_SECTIONS_CONFIG
  }
,
  // === Batch 1: NEXORA ENG-01 + SIM-01 Verified BPUT R23 3D Labs ===
{
  "id": "exp-bee-transformer-oc-sc",
  "slug": "open-circuit-short-circuit-test-single-phase-transformer",
  "code": "23ES1201-EXP-06",
  "experimentNumber": "EXP-06",
  "title": "Open-Circuit (O.C.) & Short-Circuit (S.C.) Tests on a Single-Phase Transformer",
  "labId": "lab-ee-bee",
  "departmentId": "dept-ee",
  "semester": 1,
  "difficulty": "Intermediate",
  "estimatedMinutes": 120,
  "published": true,
  "status": "published",
  "viewsCount": 0,
  "createdAt": "2026-12-17",
  "updatedAt": "2026-12-17",
  "authorName": "NEXORA ENG-01 & SIM-01 (BPUT R23)",
  "authorRole": "instructor",
  "topics": [
    "Single-Phase Transformer",
    "O.C. Test",
    "S.C. Test",
    "Equivalent Circuit",
    "Efficiency",
    "Voltage Regulation"
  ],
  "summary": "Determine the equivalent circuit parameters (R0, Xm, Req, Xeq), core loss, full-load copper loss, efficiency, and voltage regulation of a 2 kVA, 230/115 V, 50 Hz single-phase shell-type transformer using indirect O.C. and S.C. tests.",
  "aim": "To perform Open-Circuit (O.C.) and Short-Circuit (S.C.) tests on a 2 kVA, 230/115 V, 50 Hz single-phase transformer in order to determine its equivalent circuit parameters and predetermine its efficiency and voltage regulation at any load and power factor.",
  "objectives": [
    "Perform the O.C. test on the LV side (115 V rated) with HV open to measure constant iron/core loss (W0) and magnetizing branch parameters (R0, Xm).",
    "Perform the S.C. test on the HV side at reduced voltage with LV shorted to measure rated full-load copper loss (Wsc) and series impedance parameters (Req, Xeq).",
    "Predetermine transformer efficiency across load fractions (0% to 125%) and voltage regulation across lagging, unity, and leading power factors.",
    "Inspect the laminated silicon-steel E-I core, concentric copper windings, and 3D wiring harness in cutaway and exploded modes."
  ],
  "learningOutcomes": [
    "CO1: Explain why the O.C. test is performed on the LV side and the S.C. test on the HV side for safe, accurate metering.",
    "CO2: Compute R0, Xm, Req, and Xeq referred to either winding from wattmeter, voltmeter, and ammeter readings.",
    "CO3: Predict maximum efficiency load fraction and voltage regulation without actually loading the transformer."
  ],
  "apparatus": [
    {
      "name": "Single-Phase Shell-Type Transformer",
      "specification": "2 kVA, 230/115 V, 50 Hz, Copper Winding",
      "quantity": 1
    },
    {
      "name": "Single-Phase Auto-Transformer (Variac)",
      "specification": "0–270 V AC, 10 A, 50 Hz",
      "quantity": 1
    },
    {
      "name": "AC Moving-Iron Voltmeters",
      "specification": "0–150 V (O.C.) & 0–30 V (S.C.)",
      "quantity": 2
    },
    {
      "name": "AC Moving-Iron Ammeters",
      "specification": "0–2 A (O.C.) & 0–10 A (S.C.)",
      "quantity": 2
    },
    {
      "name": "LPF & UPF Dynamometer Wattmeters",
      "specification": "150 V / 2 A (LPF) & 75 V / 10 A (UPF)",
      "quantity": 2
    },
    {
      "name": "DPST Knife Switch / MCB & Connecting Leads",
      "specification": "230 V, 16 A rated",
      "quantity": 1
    }
  ],
  "theory": "Direct load testing of large transformers wastes power and requires bulky load banks. Indirect testing via the Open-Circuit (O.C.) and Short-Circuit (S.C.) tests accurately separates constant core losses (hysteresis + eddy current) from variable I²R copper losses while consuming less than 5% of rated kVA. In the O.C. test, rated voltage is applied to the LV winding with HV open so no-load current I0 is tiny (2–5% of rated) and wattmeter reading W0 equals core loss Pi. In the S.C. test, the LV winding is firmly shorted and a low voltage (5–10% of rated) is applied to the HV side until rated current Isc flows; because core flux is very small, core loss is negligible and wattmeter reading Wsc equals full-load copper loss Pcu.",
  "equations": [
    {
      "label": "No-Load Power Factor & Shunt Branch",
      "formula": "\\cos\\phi_0 = \\frac{W_0}{V_0 I_0}, \\quad R_0 = \\frac{V_0}{I_0 \\cos\\phi_0}, \\quad X_m = \\frac{V_0}{I_0 \\sin\\phi_0}",
      "variables": "V0 = rated LV voltage (V), I0 = no-load current (A), W0 = core loss (W)"
    },
    {
      "label": "Series Equivalent Parameters (S.C. Test)",
      "formula": "Z_{eq} = \\frac{V_{sc}}{I_{sc}}, \\quad R_{eq} = \\frac{W_{sc}}{I_{sc}^2}, \\quad X_{eq} = \\sqrt{Z_{eq}^2 - R_{eq}^2}",
      "variables": "Vsc = short-circuit voltage (V), Isc = rated HV current (A), Wsc = copper loss (W)"
    },
    {
      "label": "Efficiency at Load Fraction x",
      "formula": "\\eta = \\frac{x \\cdot S \\cdot \\cos\\phi}{x \\cdot S \\cdot \\cos\\phi + W_0 + x^2 W_{sc}} \\times 100\\%",
      "variables": "S = rated VA (2000 VA), x = load fraction, cos(phi) = load power factor"
    },
    {
      "label": "Approximate Voltage Regulation",
      "formula": "\\%VR = \\frac{I_{2} (R_{eq2} \\cos\\phi \\pm X_{eq2} \\sin\\phi)}{V_2} \\times 100\\%",
      "variables": "+ for lagging PF, - for leading PF"
    }
  ],
  "circuitDiagramSvgType": "none",
  "circuitDiagramDescription": "O.C. Test: 230V AC supply → Variac → Ammeter (0–2A) → LPF Wattmeter (M-L-C-V) → LV Winding (115V) with Voltmeter across LV and HV open. S.C. Test: Variac → Ammeter (0–10A) → UPF Wattmeter → HV Winding with LV terminals solidly shorted.",
  "has3dModel": true,
  "model3dSource": "custom_html",
  "model3dPreset": "rlc-workbench",
  "customModelHtml": "/virtual-labs/html/electrical-engineering/basic-electrical-engineering-bee-laboratory/beec101-exp06-3d.html",
  "hasSimulation": true,
  "simulationSource": "custom_html",
  "simulationPreset": "series-rlc-resonance",
  "customSimulationHtml": "/virtual-labs/html/electrical-engineering/basic-electrical-engineering-bee-laboratory/beec101-exp06-3d.html",
  "procedure": [
    "Ensure the Variac knob is set to ZERO position and the mains MCB is OFF before making connections.",
    "Select O.C. Test mode and wire the LV winding (115 V) through the ammeter and LPF wattmeter, leaving the HV winding completely open.",
    "Close the mains switch and slowly increase the Variac voltage to rated LV voltage (115 V); record V0, I0, and W0.",
    "Return the Variac to ZERO, switch OFF mains, and switch to S.C. Test mode with the LV terminals solidly shorted.",
    "Energize mains and carefully raise the HV Variac voltage (~12–17 V) until rated HV current (8.7 A) flows; record Vsc, Isc, and Wsc.",
    "Compute R0, Xm, Req, Xeq, efficiency curve, and voltage regulation, then export your observation table as CSV."
  ],
  "sampleCalculations": "For 2 kVA, 230/115 V transformer: O.C. test at V0 = 115 V gives I0 = 0.98 A, W0 = 55.1 W → cos(phi0) = 0.489, R0 = 240 Ω, Xm = 135 Ω. S.C. test at Isc = 8.70 A gives Vsc = 16.15 V, Wsc = 64.3 W → Zeq = 1.856 Ω, Req = 0.85 Ω, Xeq = 1.65 Ω. Full-load efficiency at 0.8 PF lagging: η = (2000 × 0.8) / (1600 + 55.1 + 64.3) = 93.05%.",
  "resultsTemplate": "The O.C. and S.C. tests were successfully performed on the 2 kVA, 230/115 V single-phase transformer. Core loss = ____ W, Full-load copper loss = ____ W, Maximum efficiency = ____ % at load fraction x = ____.",
  "precautions": [
    "Always keep the Variac at zero before switching the AC supply ON or OFF.",
    "During the S.C. test, increase the Variac voltage very slowly so current never exceeds 110% of rated current.",
    "Use a Low Power Factor (LPF) wattmeter for the O.C. test because no-load power factor is typically 0.2–0.5.",
    "Ensure the HV terminals are properly insulated and untouched during the O.C. test."
  ],
  "vivaQuestions": [
    {
      "id": "v1",
      "question": "Why is the O.C. test usually conducted on the LV side?",
      "answer": "Rated LV voltage is safer and easily available, and the no-load current on the LV side is larger and easier to measure accurately with standard ammeters."
    },
    {
      "id": "v2",
      "question": "Why is core loss negligible during the Short-Circuit test?",
      "answer": "Only 5–10% of rated voltage is applied during the S.C. test, so core flux is tiny and core loss (proportional to V²) is less than 1% of its rated value."
    },
    {
      "id": "v3",
      "question": "At what load does a transformer achieve maximum efficiency?",
      "answer": "Maximum efficiency occurs when variable copper loss equals constant iron loss: x = sqrt(W0 / Wsc)."
    }
  ],
  "references": [
    "D. P. Kothari & I. J. Nagrath, Electric Machines, 5th Ed., McGraw Hill Education.",
    "B. L. Theraja, A Textbook of Electrical Technology, Vol. II, S. Chand.",
    "BPUT Odisha R23 (2023–24) Basic Electrical Engineering Laboratory (23ES1201) Syllabus."
  ],
  "downloads": [],
  "sectionsConfig": [
    {
      "id": "aim",
      "title": "1. Aim & Objectives",
      "enabled": true,
      "order": 1
    },
    {
      "id": "outcomes",
      "title": "2. Learning Outcomes",
      "enabled": true,
      "order": 2
    },
    {
      "id": "apparatus",
      "title": "3. Apparatus Required",
      "enabled": true,
      "order": 3
    },
    {
      "id": "theory",
      "title": "4. Engineering Theory",
      "enabled": true,
      "order": 4
    },
    {
      "id": "equations",
      "title": "5. Mathematical Equations",
      "enabled": true,
      "order": 5
    },
    {
      "id": "circuit_diagram",
      "title": "6. Circuit / Schematic Diagram",
      "enabled": true,
      "order": 6
    },
    {
      "id": "model_3d",
      "title": "7. Interactive 3D Engineering Model",
      "enabled": true,
      "order": 7
    },
    {
      "id": "simulation",
      "title": "8. Virtual Laboratory Simulation",
      "enabled": true,
      "order": 8
    },
    {
      "id": "procedure",
      "title": "9. Step-by-Step Procedure",
      "enabled": true,
      "order": 9
    },
    {
      "id": "observations",
      "title": "10. Live Observation Table",
      "enabled": true,
      "order": 10
    },
    {
      "id": "calculations",
      "title": "11. Engineering Calculations",
      "enabled": true,
      "order": 11
    },
    {
      "id": "graphs",
      "title": "12. Characteristic Graphs & Waveforms",
      "enabled": true,
      "order": 12
    },
    {
      "id": "results",
      "title": "13. Results & Engineering Conclusions",
      "enabled": true,
      "order": 13
    },
    {
      "id": "precautions",
      "title": "14. Safety & Lab Precautions",
      "enabled": true,
      "order": 14
    },
    {
      "id": "viva",
      "title": "15. Viva-Voce Questions & Answers",
      "enabled": true,
      "order": 15
    },
    {
      "id": "references",
      "title": "16. Standard Textbooks & References",
      "enabled": true,
      "order": 16
    },
    {
      "id": "downloads",
      "title": "17. Downloadable Lab Manuals & 3D Assets",
      "enabled": true,
      "order": 17
    }
  ]
},
{
  "id": "exp-eca-rc-filters",
  "slug": "frequency-response-low-pass-high-pass-rc-filters",
  "code": "EEPC2201-EXP-05",
  "experimentNumber": "EXP-05",
  "title": "Frequency Response of Passive Low-Pass & High-Pass RC Filters",
  "labId": "lab-ee-eca",
  "departmentId": "dept-ee",
  "semester": 3,
  "difficulty": "Intermediate",
  "estimatedMinutes": 120,
  "published": true,
  "status": "published",
  "viewsCount": 0,
  "createdAt": "2026-12-17",
  "updatedAt": "2026-12-17",
  "authorName": "NEXORA ENG-01 & SIM-01 (BPUT R23)",
  "authorRole": "instructor",
  "topics": [
    "Low-Pass Filter",
    "High-Pass Filter",
    "Bode Plot",
    "Cutoff Frequency",
    "Phase Shift",
    "ECA Lab"
  ],
  "summary": "Measure and plot the magnitude (dB) and phase (°) frequency response of first-order passive Low-Pass and High-Pass RC filters using a DDS Function Generator and Dual-Channel DSO, verifying the -3 dB cutoff frequency fc = 1/(2πRC) and -20 dB/decade roll-off.",
  "aim": "To construct passive first-order Low-Pass and High-Pass RC filter circuits, measure their output voltage and phase shift across 10 Hz to 100 kHz, and plot semi-log Bode magnitude and phase curves to verify the -3 dB cutoff frequency.",
  "objectives": [
    "Assemble first-order RC Low-Pass (output across C) and High-Pass (output across R) networks on the lab workbench.",
    "Measure Vin, Vout, gain in dB, and phase angle φ using dual-channel DSO time-delay cursors across 4 decades of frequency.",
    "Verify that |H(jω)| = 0.707 (-3.01 dB) and |φ| = 45° at the theoretical cutoff frequency fc = 1 / (2πRC).",
    "Confirm the stopband attenuation slope of ±20 dB/decade."
  ],
  "learningOutcomes": [
    "CO1: Design a first-order RC filter for any specified cutoff frequency fc.",
    "CO2: Interpret semi-log Bode magnitude and phase diagrams from experimental DSO measurements.",
    "CO3: Distinguish passband, transition/cutoff point (-3 dB), and stopband attenuation behavior."
  ],
  "apparatus": [
    {
      "name": "DDS Function Generator",
      "specification": "1 Hz – 1 MHz, 1–10 Vpp Sine Output",
      "quantity": 1
    },
    {
      "name": "Dual-Channel Digital Storage Oscilloscope (DSO)",
      "specification": "100 MHz, 1 GSa/s with 10x/1x BNC Probes",
      "quantity": 1
    },
    {
      "name": "Decade Resistance Box (DRB)",
      "specification": "100 Ω – 10 kΩ, 1% tolerance",
      "quantity": 1
    },
    {
      "name": "Decade Capacitance Box (DCB)",
      "specification": "10 nF – 1 µF film capacitor bank",
      "quantity": 1
    },
    {
      "name": "Breadboard & BNC Coaxial Leads",
      "specification": "Standard 50 Ω BNC-to-alligator",
      "quantity": 2
    }
  ],
  "theory": "Passive RC filters exploit the frequency-dependent capacitive reactance Xc = 1/(2πfC) to selectively pass or attenuate sinusoidal signals. In a Low-Pass RC filter, output is taken across C: at low frequencies Xc >> R so Vout ≈ Vin; at high frequencies Xc << R so the signal is shunted to ground at -20 dB/decade. Swapping R and C yields a High-Pass filter where DC and low frequencies are blocked by C while high frequencies pass to R. At the half-power (-3 dB) cutoff frequency fc = 1/(2πRC), Xc = R, output magnitude drops to 70.7% of input, and phase shift is -45° (LPF) or +45° (HPF).",
  "equations": [
    {
      "label": "Cutoff (-3 dB) Frequency",
      "formula": "f_c = \\frac{1}{2\\pi R C}",
      "variables": "R = resistance (Ω), C = capacitance (F)"
    },
    {
      "label": "Low-Pass Transfer Function & Phase",
      "formula": "|H_{LP}(f)| = \\frac{1}{\\sqrt{1 + (f/f_c)^2}}, \\quad \\phi_{LP} = -\\arctan\\left(\\frac{f}{f_c}\\right)",
      "variables": "f = signal frequency (Hz)"
    },
    {
      "label": "High-Pass Transfer Function & Phase",
      "formula": "|H_{HP}(f)| = \\frac{f/f_c}{\\sqrt{1 + (f/f_c)^2}}, \\quad \\phi_{HP} = 90^\\circ - \\arctan\\left(\\frac{f}{f_c}\\right)",
      "variables": "Gain (dB) = 20 log10(Vout / Vin)"
    }
  ],
  "circuitDiagramSvgType": "none",
  "circuitDiagramDescription": "LPF: Function Generator (+) → R → Node A (CH2 probe) → C → Ground; CH1 probe at Function Generator (+). HPF: Swap R and C so output is taken across R.",
  "has3dModel": true,
  "model3dSource": "custom_html",
  "model3dPreset": "rlc-workbench",
  "customModelHtml": "/virtual-labs/html/electrical-engineering/electric-circuit-analysis-eca-laboratory/eepc2201-exp05-3d.html",
  "hasSimulation": true,
  "simulationSource": "custom_html",
  "simulationPreset": "series-rlc-resonance",
  "customSimulationHtml": "/virtual-labs/html/electrical-engineering/electric-circuit-analysis-eca-laboratory/eepc2201-exp05-3d.html",
  "procedure": [
    "Select Low-Pass RC topology and set R = 1 kΩ, C = 100 nF (theoretical fc = 1591.5 Hz).",
    "Complete the circuit connections (Function Generator → Filter → DSO CH1 & CH2) and switch power ON.",
    "Set input amplitude to a constant Vin = 5 Vpp sine wave and keep it constant throughout the sweep.",
    "Sweep frequency logarithmically from 10 Hz to 100 kHz (or click Auto-Sweep), recording Vout, Gain (dB), and Phase (°) at key points including fc.",
    "Switch to High-Pass RC topology, repeat the frequency sweep, and compare both Bode magnitude and phase plots.",
    "Export your recorded observation table as CSV and verify the -3 dB cutoff point."
  ],
  "sampleCalculations": "With R = 1000 Ω and C = 0.1 µF: fc = 1 / (2π × 1000 × 10⁻⁷) = 1591.55 Hz. At f = fc with Vin = 5.00 Vpp: Vout = 5.00 / √2 = 3.536 Vpp, Gain = 20 log10(0.7071) = -3.01 dB, Phase = -45.0° (LPF) or +45.0° (HPF). At f = 10 fc (15.92 kHz), LPF gain = -20.04 dB.",
  "resultsTemplate": "Theoretical cutoff frequency fc = ____ Hz. Experimental -3 dB cutoff frequency = ____ Hz (LPF) and ____ Hz (HPF). Stopband roll-off slope verified at ≈ -20 dB/decade.",
  "precautions": [
    "Maintain constant input voltage Vin (peak-to-peak) on CH1 at every frequency step.",
    "Ensure common ground between the Function Generator and both DSO channels to avoid ground-loop shorts.",
    "Use 10x DSO probe attenuation at high frequencies to minimize probe capacitive loading."
  ],
  "vivaQuestions": [
    {
      "id": "v1",
      "question": "Why is the cutoff point called the -3 dB or half-power frequency?",
      "answer": "At fc, output voltage is 1/√2 = 0.707 of input, so output power (proportional to V²) drops to exactly half (0.5), and 10 log10(0.5) = -3.01 dB."
    },
    {
      "id": "v2",
      "question": "What is the roll-off rate of a first-order RC filter?",
      "answer": "20 dB per decade (or 6 dB per octave) in the stopband."
    },
    {
      "id": "v3",
      "question": "How do you increase filter steepness to -40 dB/decade?",
      "answer": "Cascade two RC sections (with a buffer op-amp to prevent loading) or design a second-order RLC / Sallen-Key active filter."
    }
  ],
  "references": [
    "M. E. Van Valkenburg, Network Analysis, 3rd Ed., Pearson Education.",
    "C. K. Alexander & M. N. O. Sadiku, Fundamentals of Electric Circuits, McGraw Hill.",
    "BPUT Odisha R23 (2023–24) Electrical Circuit Analysis Lab (EEPC2201) Syllabus."
  ],
  "downloads": [],
  "sectionsConfig": [
    {
      "id": "aim",
      "title": "1. Aim & Objectives",
      "enabled": true,
      "order": 1
    },
    {
      "id": "outcomes",
      "title": "2. Learning Outcomes",
      "enabled": true,
      "order": 2
    },
    {
      "id": "apparatus",
      "title": "3. Apparatus Required",
      "enabled": true,
      "order": 3
    },
    {
      "id": "theory",
      "title": "4. Engineering Theory",
      "enabled": true,
      "order": 4
    },
    {
      "id": "equations",
      "title": "5. Mathematical Equations",
      "enabled": true,
      "order": 5
    },
    {
      "id": "circuit_diagram",
      "title": "6. Circuit / Schematic Diagram",
      "enabled": true,
      "order": 6
    },
    {
      "id": "model_3d",
      "title": "7. Interactive 3D Engineering Model",
      "enabled": true,
      "order": 7
    },
    {
      "id": "simulation",
      "title": "8. Virtual Laboratory Simulation",
      "enabled": true,
      "order": 8
    },
    {
      "id": "procedure",
      "title": "9. Step-by-Step Procedure",
      "enabled": true,
      "order": 9
    },
    {
      "id": "observations",
      "title": "10. Live Observation Table",
      "enabled": true,
      "order": 10
    },
    {
      "id": "calculations",
      "title": "11. Engineering Calculations",
      "enabled": true,
      "order": 11
    },
    {
      "id": "graphs",
      "title": "12. Characteristic Graphs & Waveforms",
      "enabled": true,
      "order": 12
    },
    {
      "id": "results",
      "title": "13. Results & Engineering Conclusions",
      "enabled": true,
      "order": 13
    },
    {
      "id": "precautions",
      "title": "14. Safety & Lab Precautions",
      "enabled": true,
      "order": 14
    },
    {
      "id": "viva",
      "title": "15. Viva-Voce Questions & Answers",
      "enabled": true,
      "order": 15
    },
    {
      "id": "references",
      "title": "16. Standard Textbooks & References",
      "enabled": true,
      "order": 16
    },
    {
      "id": "downloads",
      "title": "17. Downloadable Lab Manuals & 3D Assets",
      "enabled": true,
      "order": 17
    }
  ]
},
{
  "id": "exp-em1-dc-shunt-gen",
  "slug": "occ-load-characteristics-dc-shunt-generator",
  "code": "EEPC2202-EXP-02",
  "experimentNumber": "EXP-02",
  "title": "Open-Circuit (OCC) & Load Characteristics of a DC Shunt Generator",
  "labId": "lab-ee-em1",
  "departmentId": "dept-ee",
  "semester": 3,
  "difficulty": "Intermediate",
  "estimatedMinutes": 120,
  "published": true,
  "status": "published",
  "viewsCount": 0,
  "createdAt": "2026-12-17",
  "updatedAt": "2026-12-17",
  "authorName": "NEXORA ENG-01 & SIM-01 (BPUT R23)",
  "authorRole": "instructor",
  "topics": [
    "DC Shunt Generator",
    "OCC",
    "Magnetization Curve",
    "Critical Resistance",
    "External Characteristics",
    "EM-I Lab"
  ],
  "summary": "Plot the Open-Circuit Characteristic (OCC: Eg vs If), determine critical field resistance Rfc and critical speed Nc, and obtain the Internal (Eg vs Ia) and External (Vt vs IL) load characteristics of a 220 V, 3 kW, 1500 RPM DC Shunt Generator.",
  "aim": "To obtain the Open-Circuit Characteristic (OCC) and Internal/External Load Characteristics of a 220 V, 3 kW, 1500 RPM DC Shunt Generator at constant rated speed and determine its critical field resistance and voltage regulation.",
  "objectives": [
    "Plot the nonlinear magnetization curve (Eg vs If) starting from residual magnetism up to magnetic saturation at rated speed (1500 RPM).",
    "Draw the tangent to the linear region of the OCC to determine Critical Field Resistance (Rfc).",
    "Load the generator progressively via the resistive lamp bank and plot External (Vt vs IL) and Internal (Eg vs Ia) characteristics.",
    "Inspect the 4-pole stator, copper commutator segments, carbon brushes, and armature in 3D cutaway and exploded views."
  ],
  "learningOutcomes": [
    "CO1: Explain the four essential conditions required for self-excitation voltage build-up in a DC shunt generator.",
    "CO2: Determine critical field resistance Rfc and critical speed Nc graphically from the OCC.",
    "CO3: Quantify voltage drop contributions from armature resistance (IaRa), armature reaction, and reduced field current."
  ],
  "apparatus": [
    {
      "name": "DC Shunt Generator Coupled to Prime Mover",
      "specification": "220 V DC, 3 kW, 13.6 A, 1500 RPM, Ra = 0.75 Ω",
      "quantity": 1
    },
    {
      "name": "Wire-Wound Field Rheostat",
      "specification": "0–350 Ω, 2 A rating",
      "quantity": 1
    },
    {
      "name": "Resistive Lamp-Bank Load",
      "specification": "230 V, 3.5 kW stepped load",
      "quantity": 1
    },
    {
      "name": "DC Moving-Coil Voltmeter & Ammeters",
      "specification": "0–300 V, 0–2 A (If), 0–20 A (IL)",
      "quantity": 3
    },
    {
      "name": "Digital Optical Tachometer",
      "specification": "0–3000 RPM, ±1 RPM accuracy",
      "quantity": 1
    }
  ],
  "theory": "A self-excited DC shunt generator builds up terminal voltage from residual magnetism Eres in its field poles when driven at rated speed N, provided field resistance Rf < critical field resistance Rfc and field polarity aids residual flux. The Open-Circuit Characteristic (OCC) relates generated EMF Eg to field current If at constant speed and exhibits a linear unsaturated region followed by magnetic saturation of the iron core. Under load, terminal voltage Vt droops below no-load EMF due to three cumulative effects: armature ohmic drop IaRa, demagnetizing armature reaction, and the resulting drop in shunt field current If = Vt/Rf.",
  "equations": [
    {
      "label": "Generated EMF & Speed Scaling",
      "formula": "E_g = \\frac{\\Phi Z N P}{60 A} \\propto \\Phi N",
      "variables": "Φ = flux/pole (Wb), N = speed (RPM), Z = armature conductors"
    },
    {
      "label": "Shunt Generator Terminal Voltage",
      "formula": "V_t = E_g - I_a R_a - V_{brush} - \\Delta V_{AR}, \\quad I_a = I_L + I_f",
      "variables": "Ra = 0.75 Ω, Vbrush = 2 V, If = Vt / Rf"
    },
    {
      "label": "Voltage Regulation",
      "formula": "\\%VR = \\frac{V_{NL} - V_{FL}}{V_{FL}} \\times 100\\%",
      "variables": "VNL = no-load voltage, VFL = full-load terminal voltage"
    }
  ],
  "circuitDiagramSvgType": "none",
  "circuitDiagramDescription": "OCC Mode: Armature (A1–A2) connected to Voltmeter; Shunt Field (F1–F2) excited via Field Rheostat & Ammeter (0–2A) with load switch open. Load Mode: Close DPST load switch across Lamp-Bank Load with Load Ammeter (0–20A) in series.",
  "has3dModel": true,
  "model3dSource": "custom_html",
  "model3dPreset": "dc-shunt-motor",
  "customModelHtml": "/virtual-labs/html/electrical-engineering/electrical-machines-1-laboratory/eepc2202-exp02-3d.html",
  "hasSimulation": true,
  "simulationSource": "custom_html",
  "simulationPreset": "dc-motor-speed-control",
  "customSimulationHtml": "/virtual-labs/html/electrical-engineering/electrical-machines-1-laboratory/eepc2202-exp02-3d.html",
  "procedure": [
    "Complete the circuit connections, ensure the load bank switches are OFF, and set the field rheostat to maximum resistance.",
    "Start the prime mover and bring generator speed to rated 1500 RPM (verify on the digital tachometer).",
    "In OCC mode, record the residual EMF Eres at If = 0 A, then gradually decrease field rheostat resistance in steps to record Eg vs If up to ~245 V.",
    "Adjust terminal voltage to rated 220 V at no-load, then switch to Load Test mode.",
    "Gradually switch ON resistive load bank steps while keeping speed constant at 1500 RPM; record Vt, IL, and If at each step.",
    "Inspect the OCC (with critical resistance tangent) and External/Internal curves, then export the observation table as CSV."
  ],
  "sampleCalculations": "At rated speed N = 1500 RPM: Eres = 8.5 V at If = 0 A; at If = 1.00 A, Eg = 222.3 V. At load IL = 10.0 A with If = 0.94 A: Ia = 10.94 A, IaRa = 8.21 V, Vbrush = 2.0 V, ΔVAR ≈ 3.8 V → Vt = 206.4 V, Pout = 2.06 kW.",
  "resultsTemplate": "Residual EMF = ____ V, Critical Field Resistance Rfc = ____ Ω. Full-load terminal voltage = ____ V at IL = ____ A, giving Voltage Regulation = ____ %.",
  "precautions": [
    "Keep generator speed strictly constant at 1500 RPM during every reading; speed drift distorts both OCC and load curves.",
    "During OCC ascending readings, increase field current monotonically without reversing, to avoid hysteresis loop errors.",
    "Remove all electrical load before shutting down the prime mover."
  ],
  "vivaQuestions": [
    {
      "id": "v1",
      "question": "Why does the OCC curve not start from the origin (0, 0)?",
      "answer": "Because of residual magnetism retained in the ferromagnetic field poles, which induces a small residual EMF (~6–10 V) even at zero field current."
    },
    {
      "id": "v2",
      "question": "What happens if total shunt field resistance exceeds Critical Field Resistance (Rfc)?",
      "answer": "The field resistance line lies above the OCC tangent, so the generator fails to self-excite and remains stuck near residual voltage."
    },
    {
      "id": "v3",
      "question": "Why does a DC shunt generator's terminal voltage droop faster than a separately excited generator?",
      "answer": "Because the shunt field is connected across the armature terminals; any drop in Vt reduces field current If, which further reduces flux and generated EMF."
    }
  ],
  "references": [
    "P. S. Bimbhra, Electrical Machinery, 7th Ed., Khanna Publishers.",
    "D. P. Kothari & I. J. Nagrath, Electric Machines, 5th Ed., McGraw Hill.",
    "BPUT Odisha R23 (2023–24) Electrical Machines - I Laboratory (EEPC2202) Syllabus."
  ],
  "downloads": [],
  "sectionsConfig": [
    {
      "id": "aim",
      "title": "1. Aim & Objectives",
      "enabled": true,
      "order": 1
    },
    {
      "id": "outcomes",
      "title": "2. Learning Outcomes",
      "enabled": true,
      "order": 2
    },
    {
      "id": "apparatus",
      "title": "3. Apparatus Required",
      "enabled": true,
      "order": 3
    },
    {
      "id": "theory",
      "title": "4. Engineering Theory",
      "enabled": true,
      "order": 4
    },
    {
      "id": "equations",
      "title": "5. Mathematical Equations",
      "enabled": true,
      "order": 5
    },
    {
      "id": "circuit_diagram",
      "title": "6. Circuit / Schematic Diagram",
      "enabled": true,
      "order": 6
    },
    {
      "id": "model_3d",
      "title": "7. Interactive 3D Engineering Model",
      "enabled": true,
      "order": 7
    },
    {
      "id": "simulation",
      "title": "8. Virtual Laboratory Simulation",
      "enabled": true,
      "order": 8
    },
    {
      "id": "procedure",
      "title": "9. Step-by-Step Procedure",
      "enabled": true,
      "order": 9
    },
    {
      "id": "observations",
      "title": "10. Live Observation Table",
      "enabled": true,
      "order": 10
    },
    {
      "id": "calculations",
      "title": "11. Engineering Calculations",
      "enabled": true,
      "order": 11
    },
    {
      "id": "graphs",
      "title": "12. Characteristic Graphs & Waveforms",
      "enabled": true,
      "order": 12
    },
    {
      "id": "results",
      "title": "13. Results & Engineering Conclusions",
      "enabled": true,
      "order": 13
    },
    {
      "id": "precautions",
      "title": "14. Safety & Lab Precautions",
      "enabled": true,
      "order": 14
    },
    {
      "id": "viva",
      "title": "15. Viva-Voce Questions & Answers",
      "enabled": true,
      "order": 15
    },
    {
      "id": "references",
      "title": "16. Standard Textbooks & References",
      "enabled": true,
      "order": 16
    },
    {
      "id": "downloads",
      "title": "17. Downloadable Lab Manuals & 3D Assets",
      "enabled": true,
      "order": 17
    }
  ]
}
]

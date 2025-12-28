
import { PatientData, Rule } from './types';

export const DEFAULT_OPTIONS = {
  systemicHealth: ["Healthy", "Diabetes (Controlled)", "Diabetes (Uncontrolled)", "Osteoporosis", "Hypertension"],
  parafunction: ["None", "Bruxism", "Clenching", "Tongue Thrust"],
  locations: ["Anterior", "Posterior", "Full Arch"],
  restorationTypes: ["Fixed", "Removable", "Hybrid"],
  workflows: ["Digital", "Analog", "Semi-Digital"]
};

export const INITIAL_PATIENT_DATA: PatientData = {
  age: 45,
  jaw: 'Maxilla',
  location: 'Full Arch',
  missingTeethCount: 4,
  boneWidth: 6.0,
  boneHeight: 10.0,
  boneDensity: 'D2',
  parafunction: 'None',
  smoker: false,
  vdoLoss: false,
  softTissueBiotype: 'Thick',
  restorationType: 'Fixed',
  workflow: 'Digital',
  estheticDemand: 'High',
  loading: 'Delayed',
  sinusProximity: false,
  nerveProximity: false,
  attachedGingiva: 'Adequate',
  systemicHealth: 'Healthy'
};

export const MAXILLA_COORDS: Record<number, [number, number]> = {
  17: [15, 85], 16: [20, 70], 15: [25, 55], 14: [30, 45], 13: [35, 35], 12: [40, 30], 11: [45, 25],
  21: [55, 25], 22: [60, 30], 23: [65, 35], 24: [70, 45], 25: [75, 55], 26: [80, 70], 27: [85, 85]
};

export const MANDIBLE_COORDS: Record<number, [number, number]> = {
  37: [15, 15], 36: [20, 30], 35: [25, 45], 34: [30, 55], 33: [35, 65], 32: [40, 70], 31: [45, 75],
  41: [55, 75], 42: [60, 70], 43: [65, 65], 44: [70, 55], 45: [75, 45], 46: [80, 30], 47: [85, 15]
};

export const DEFAULT_RULES: Rule[] = [
  {
    id: 'digital-guide',
    name: 'Digital Guided Surgery',
    conditions: [{ field: 'workflow', operator: '==', value: 'Digital' }],
    actions: [
      { type: 'ADD_PHASE_ITEM', phase: 'proprietary', title: 'Surgical Guide', desc: 'Fabricate 3D printed static guide with metal sleeves.' },
      { type: 'ADD_PHASE_ITEM', phase: 'proprietary', title: 'Digital IOS', desc: 'Pre-op intraoral scan for virtual plan integration.' },
      { type: 'ADD_JUSTIFICATION', item: 'Digital Workflow', rationale: 'Enables precise virtual planning, simulation, and fabrication of surgical guides for improved accuracy and reduced chair time.' }
    ]
  },
  {
    id: 'full-arch-all-on-x',
    name: 'Full Arch All-on-X',
    conditions: [{ field: 'location', operator: '==', value: 'Full Arch' }],
    actions: [
      { type: 'SET_ABUTMENT', abutmentType: 'Multi-Unit Abutments (Straight & Angled)' },
      { type: 'SET_IMPLANT_FEATURES', features: ['Tilted Posterior Implants', 'Splinted Framework'] },
      { type: 'ADD_JUSTIFICATION', item: 'Multi-Unit Abutments', rationale: 'Necessary to correct non-parallel implant trajectories for screw-retention.' }
    ]
  },
  {
    id: 'short-implant-height',
    name: 'Short Implant Protocol (Height)',
    conditions: [{ field: 'boneHeight', operator: '<', value: 8 }],
    actions: [
      { type: 'SET_IMPLANT_FEATURES', features: ['Short Implant (6mm)', 'Aggressive Thread Design'] },
      { type: 'ADD_RISK', level: 'Medium', msg: 'Limited vertical bone height. Short fixture protocol (6mm) engaged to maintain safety buffer.' },
      { type: 'ADD_JUSTIFICATION', item: '6mm Fixtures', rationale: 'Avoidance of vertical augmentation procedures while leveraging available native bone width.' }
    ]
  },
  {
    id: 'short-implant-nerve',
    name: 'Short Implant Protocol (Nerve Safety)',
    conditions: [{ field: 'nerveProximity', operator: 'true', value: true }],
    actions: [
      { type: 'SET_IMPLANT_FEATURES', features: ['Short Implant (6mm)', 'Nerve-Safe Depth Stop'] },
      { type: 'ADD_RISK', level: 'High', msg: 'IAN proximity detected. Mandatory use of 6mm short implants and surgical guide with depth stops.' },
      { type: 'ADD_JUSTIFICATION', item: 'Short Fixtures', rationale: 'Ensures a 2mm safety zone from the Inferior Alveolar Nerve without the morbidity of nerve lateralization.' }
    ]
  }
];


export type JawType = 'Maxilla' | 'Mandible';
export type LocationType = 'Anterior' | 'Posterior' | 'Full Arch';
export type ParafunctionType = 'None' | 'Bruxism' | 'Clenching';
export type BoneDensityType = 'D1' | 'D2' | 'D3' | 'D4';
export type BiotypeType = 'Thin' | 'Thick';
export type RestorationType = 'Fixed' | 'Removable';
export type WorkflowType = 'Digital' | 'Analog';
export type EstheticDemand = 'High' | 'Low';
export type LoadingType = 'Immediate' | 'Delayed';
export type SystemicHealth = 'Healthy' | 'Diabetes (Controlled)' | 'Diabetes (Uncontrolled)' | 'Osteoporosis';

export interface PatientData {
  age: number;
  jaw: JawType;
  location: LocationType;
  missingTeethCount: number;
  boneWidth: number;
  boneHeight: number;
  boneDensity: BoneDensityType;
  parafunction: ParafunctionType;
  smoker: boolean;
  vdoLoss: boolean;
  softTissueBiotype: BiotypeType;
  restorationType: RestorationType;
  workflow: WorkflowType;
  estheticDemand: EstheticDemand;
  loading: LoadingType;
  sinusProximity: boolean;
  nerveProximity: boolean;
  attachedGingiva: 'Adequate' | 'Inadequate';
  systemicHealth: SystemicHealth;
}

export type Operator = '==' | '!=' | '>' | '<' | 'true' | 'false' | 'includes';

export interface Condition {
  field: keyof PatientData;
  operator: Operator;
  value: any;
}

export type ActionType = 
  | 'ADD_PHASE_ITEM' 
  | 'ADD_TECHNIQUE' 
  | 'ADD_GRAFT' 
  | 'ADD_JUSTIFICATION' 
  | 'ADD_RISK'
  | 'SET_IMPLANT_FEATURES'
  | 'SET_ABUTMENT'
  | 'SET_OCCLUSION';

export interface Action {
  type: ActionType;
  phase?: 'proprietary' | 'surgical' | 'prosthetic';
  title?: string;
  desc?: string;
  value?: string;
  materials?: string[];
  technique?: string;
  item?: string;
  rationale?: string;
  level?: 'Low' | 'Medium' | 'High';
  msg?: string;
  features?: string[];
  abutmentType?: string;
  occlusionDetail?: string;
}

export interface Rule {
  id: string;
  name: string;
  conditions: Condition[];
  actions: Action[];
}

export interface ImplantSpec {
  position: number;
  diameter: string;
  length: string;
  features: string[];
}

export interface SurgicalPlan {
  implants: ImplantSpec[];
  techniques: string[];
  grafting: {
    type: string;
    materials: string[];
    technique: string;
  }[];
  phases: {
    proprietary: PhaseItem[];
    surgical: PhaseItem[];
    prosthetic: PhaseItem[];
  };
  details: {
    abutments: string[];
    occlusion: string[];
    suturing: string[];
  };
  justifications: Justification[];
  riskAlerts: RiskAlert[];
}

export interface PhaseItem {
  title: string;
  desc: string;
}

export interface Justification {
  item: string;
  rationale: string;
}

export interface RiskAlert {
  level: 'Low' | 'Medium' | 'High';
  msg: string;
}

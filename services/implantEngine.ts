
import { PatientData, SurgicalPlan, Rule, Condition, PhaseItem } from '../types';

const evaluateCondition = (data: PatientData, cond: Condition): boolean => {
  const val = data[cond.field];
  switch (cond.operator) {
    case '==': return val === cond.value;
    case '!=': return val !== cond.value;
    case '>': return Number(val) > Number(cond.value);
    case '<': return Number(val) < Number(cond.value);
    case 'true': return !!val;
    case 'false': return !val;
    case 'includes': return Array.isArray(val) && val.includes(cond.value);
    default: return false;
  }
};

export const calculatePlan = (data: PatientData, rules: Rule[]): SurgicalPlan => {
  const plan: SurgicalPlan = {
    implants: [],
    techniques: [],
    grafting: [],
    phases: { proprietary: [], surgical: [], prosthetic: [] },
    details: { abutments: [], occlusion: [], suturing: [] },
    justifications: [],
    riskAlerts: []
  };

  // Evaluate clinical rules
  rules.forEach(rule => {
    if (rule.conditions.every(c => evaluateCondition(data, c))) {
      rule.actions.forEach(action => {
        if (action.type === 'ADD_PHASE_ITEM' && action.phase) {
          plan.phases[action.phase].push({ title: action.title || '', desc: action.desc || '' });
        } else if (action.type === 'ADD_TECHNIQUE' && action.value) {
          plan.techniques.push(action.value);
        } else if (action.type === 'ADD_GRAFT') {
          plan.grafting.push({ type: action.title || 'Graft', materials: action.materials || [], technique: action.technique || '' });
        } else if (action.type === 'ADD_JUSTIFICATION') {
          plan.justifications.push({ item: action.item || '', rationale: action.rationale || '' });
        } else if (action.type === 'ADD_RISK') {
          plan.riskAlerts.push({ level: action.level || 'Low', msg: action.msg || '' });
        } else if (action.type === 'SET_ABUTMENT' && action.abutmentType) {
          plan.details.abutments.push(action.abutmentType);
        } else if (action.type === 'SET_OCCLUSION' && action.occlusionDetail) {
          plan.details.occlusion.push(action.occlusionDetail);
        }
      });
    }
  });

  const getDiameter = (pos: number, width: number) => {
    const isMolar = [16, 17, 26, 27, 36, 37, 46, 47].includes(pos);
    const isAnterior = [11, 12, 21, 22, 31, 32, 41, 42].includes(pos);
    if (isMolar) return width > 6.5 ? "5.0mm" : (width > 5.5 ? "4.1mm" : "3.3mm");
    if (isAnterior) return width > 4.5 ? "3.3mm" : "2.9mm";
    return width > 5.0 ? "4.1mm" : "3.3mm";
  };

  const getLength = (height: number, isShortProtocol: boolean) => {
    if (isShortProtocol) return "6mm";
    if (height > 12) return "12mm";
    if (height > 10) return "10mm";
    if (height > 8) return "8.5mm";
    return "6mm";
  };

  const isShortProtocol = plan.riskAlerts.some(r => r.msg.toLowerCase().includes('short'));

  if (data.location === 'Full Arch') {
    const sites = data.jaw === 'Maxilla' ? [16, 14, 12, 22, 24, 26] : [36, 34, 44, 46];
    sites.forEach(pos => {
      plan.implants.push({
        position: pos,
        diameter: getDiameter(pos, data.boneWidth),
        length: getLength(data.boneHeight, isShortProtocol),
        features: ["Standard Surface", pos > 20 ? "Angled (MUA)" : "Straight"]
      });
    });
  } else {
    for (let i = 0; i < data.missingTeethCount; i++) {
      const pos = data.location === 'Anterior' ? [12, 11, 21, 22][i] : [16, 15, 25, 26][i];
      if (pos) {
        plan.implants.push({
          position: pos,
          diameter: getDiameter(pos, data.boneWidth),
          length: getLength(data.boneHeight, isShortProtocol),
          features: ["Standard Surface"]
        });
      }
    }
  }

  return plan;
};

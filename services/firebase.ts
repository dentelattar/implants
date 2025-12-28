
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue, push, get } from "firebase/database";
import { Rule, PatientData } from "../types";

const firebaseConfig = {
  apiKey: "AIzaSyAIw0lst6wnpqnTijdZVM3y7cE736CmpMg",
  authDomain: "trackagoal.firebaseapp.com",
  databaseURL: "https://trackagoal-default-rtdb.firebaseio.com",
  projectId: "trackagoal",
  storageBucket: "trackagoal.firebasestorage.app",
  messagingSenderId: "1072743847063",
  appId: "1:1072743847063:web:abffd69148c10e60c405d2",
  measurementId: "G-76XRJ98Q3V"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export interface ClinicalOptions {
  systemicHealth: string[];
  parafunction: string[];
  locations: string[];
  restorationTypes: string[];
  workflows: string[];
}

// Sync Rules
export const syncRules = (callback: (rules: Rule[]) => void) => {
  const rulesRef = ref(db, 'implant_logic_v1/rules');
  return onValue(rulesRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      callback(data);
    }
  });
};

// Sync Options (Dropdowns/Buttons)
export const syncOptions = (callback: (options: ClinicalOptions) => void) => {
  const optionsRef = ref(db, 'implant_logic_v1/options');
  return onValue(optionsRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      callback(data);
    }
  });
};

export const saveRulesToCloud = async (rules: Rule[]) => {
  const rulesRef = ref(db, 'implant_logic_v1/rules');
  await set(rulesRef, rules);
};

export const saveOptionsToCloud = async (options: ClinicalOptions) => {
  const optionsRef = ref(db, 'implant_logic_v1/options');
  await set(optionsRef, options);
};

// Case saving
export const saveCase = async (patientData: PatientData, plan: any) => {
  const casesRef = ref(db, 'implant_logic_v1/cases');
  const newCaseRef = push(casesRef);
  await set(newCaseRef, {
    timestamp: Date.now(),
    patientData,
    plan: {
      implantCount: plan.implants.length,
      riskLevel: plan.riskAlerts.length > 0 ? 'High' : 'Low'
    }
  });
  return newCaseRef.key;
};

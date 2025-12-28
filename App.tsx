
import React, { useState, useMemo, useEffect } from 'react';
import { Activity, Settings2, Cloud, CloudOff, Save } from 'lucide-react';
import { INITIAL_PATIENT_DATA, DEFAULT_RULES, DEFAULT_OPTIONS } from './constants';
import { calculatePlan } from './services/implantEngine';
import InputSection from './components/InputSection';
import AnalysisSection from './components/AnalysisSection';
import LogicEditor from './components/LogicEditor';
import { Rule } from './types';
import { syncRules, saveRulesToCloud, saveCase, syncOptions, ClinicalOptions } from './services/firebase';

export default function App() {
  const [activeTab, setActiveTab] = useState<'input' | 'plan' | 'logic'>('input');
  const [data, setData] = useState(INITIAL_PATIENT_DATA);
  const [currentStep, setCurrentStep] = useState(0);
  const [rules, setRules] = useState<Rule[]>(DEFAULT_RULES);
  const [options, setOptions] = useState<ClinicalOptions>(DEFAULT_OPTIONS);
  const [isSynced, setIsSynced] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Real-time Cloud Sync for both Rules and Options
  useEffect(() => {
    const unsubRules = syncRules((cloudRules) => {
      setRules(cloudRules);
      setIsSynced(true);
    });
    const unsubOptions = syncOptions((cloudOptions) => {
      setOptions(cloudOptions);
    });
    return () => {
      unsubRules();
      unsubOptions();
    };
  }, []);

  const plan = useMemo(() => calculatePlan(data, rules), [data, rules]);

  const updateData = (key: keyof typeof INITIAL_PATIENT_DATA, val: any) => {
    setData(prev => ({ ...prev, [key]: val }));
  };

  const handleUpdateRules = (newRules: React.SetStateAction<Rule[]>) => {
    const updated = typeof newRules === 'function' ? newRules(rules) : newRules;
    setRules(updated);
    saveRulesToCloud(updated).catch(console.error);
  };

  const resetRules = () => {
    if (confirm('Reset clinical logic in the cloud?')) {
      handleUpdateRules(DEFAULT_RULES);
    }
  };

  const handleSaveCase = async () => {
    setSaveStatus('saving');
    try {
      await saveCase(data, plan);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (e) {
      console.error(e);
      setSaveStatus('idle');
      alert('Cloud save failed.');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-900 selection:bg-teal-500/20">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 sticky top-0 z-50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="bg-teal-500/10 p-2 rounded-xl relative">
            <Activity className="text-teal-600" size={24} />
            <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${isSynced ? 'bg-emerald-500' : 'bg-amber-500'}`} />
          </div>
          <div>
            <span className="font-black text-lg tracking-tighter uppercase block leading-none text-slate-900">
              ImplantLogic <span className="text-teal-600">OS</span>
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              {isSynced ? <Cloud size={10} className="text-emerald-500" /> : <CloudOff size={10} className="text-amber-500" />}
              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                {isSynced ? 'Cloud Connected' : 'Connecting...'}
              </span>
            </div>
          </div>
        </div>
        
        <nav className="flex gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar max-w-full">
          <TabButton active={activeTab === 'input'} onClick={() => setActiveTab('input')} label="INPUT" />
          <TabButton active={activeTab === 'plan'} onClick={() => setActiveTab('plan')} label="PLAN" />
          <TabButton 
            active={activeTab === 'logic'} 
            onClick={() => setActiveTab('logic')} 
            label="EDIT LOGIC" 
            icon={<Settings2 size={12} />}
          />
        </nav>

        {activeTab === 'plan' && (
          <button 
            onClick={handleSaveCase}
            disabled={saveStatus !== 'idle'}
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 transition-all active:scale-95 disabled:opacity-50 shadow-sm"
          >
            <Save size={14} className={saveStatus === 'saving' ? 'animate-pulse text-teal-600' : 'text-slate-600'} />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">
              {saveStatus === 'idle' ? 'Store Case' : saveStatus === 'saving' ? 'Storing...' : 'Case Stored'}
            </span>
          </button>
        )}
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {activeTab === 'input' && (
          <InputSection 
            data={data} 
            options={options}
            updateData={updateData} 
            currentStep={currentStep} 
            setCurrentStep={setCurrentStep}
            onFinalize={() => setActiveTab('plan')}
            riskAlerts={plan.riskAlerts}
          />
        )}

        {activeTab === 'plan' && (
          <AnalysisSection 
            data={data} 
            plan={plan} 
            onReset={() => {
              setActiveTab('input');
              setCurrentStep(0);
            }}
          />
        )}

        {activeTab === 'logic' && (
          <LogicEditor 
            rules={rules} 
            setRules={handleUpdateRules} 
            onReset={resetRules} 
          />
        )}
      </main>

      <footer className="py-12 text-center opacity-30">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">
          Firebase Linked: {options.systemicHealth.length} Health Presets Active
        </p>
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, label, special, icon }: { active: boolean, onClick: () => void, label: string, special?: boolean, icon?: React.ReactNode }) {
  return (
    <button 
      onClick={onClick} 
      className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
        active 
          ? special ? 'bg-indigo-600 text-white shadow-md' : 'bg-teal-600 text-white shadow-md shadow-teal-500/20' 
          : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
      }`}
    >
      {icon} {label}
    </button>
  );
}

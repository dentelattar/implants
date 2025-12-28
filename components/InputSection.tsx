
import React from 'react';
import { Skull, Ruler, AlertTriangle, ChevronRight, ChevronLeft, Boxes, User, Sparkles, Activity, CheckCircle2 } from 'lucide-react';
import { PatientData, RiskAlert } from '../types';
import { ClinicalOptions } from '../services/firebase';

interface InputSectionProps {
  data: PatientData;
  options: ClinicalOptions;
  updateData: (key: keyof PatientData, val: any) => void;
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  onFinalize: () => void;
  riskAlerts: RiskAlert[];
}

const InputSection: React.FC<InputSectionProps> = ({ 
  data, options, updateData, currentStep, setCurrentStep, onFinalize, riskAlerts 
}) => {

  const steps = [
    { title: "Basics", icon: User },
    { title: "Anatomy", icon: Skull },
    { title: "Clinical Details", icon: Activity },
    { title: "Bone Metrics", icon: Ruler },
    { title: "Workflow", icon: Boxes }
  ];

  const handleChoice = (field: keyof PatientData, value: any) => {
    updateData(field, value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-2 space-y-6">
        {/* Step Progress */}
        <div className="flex justify-between items-center px-4 mb-8 overflow-x-auto no-scrollbar">
          {steps.map((s, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 min-w-[80px]">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${
                currentStep >= idx ? 'bg-teal-600 border-teal-500 text-white shadow-md shadow-teal-500/20' : 'bg-white border-slate-200 text-slate-400'
              }`}>
                {currentStep > idx ? <CheckCircle2 size={20} /> : <s.icon size={20} />}
              </div>
              <span className={`text-[9px] font-black uppercase tracking-widest ${currentStep === idx ? 'text-teal-600' : 'text-slate-400'}`}>{s.title}</span>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-[3rem] p-10 shadow-xl shadow-slate-200/50 relative overflow-hidden min-h-[500px] flex flex-col">
          <div className="absolute top-0 right-0 opacity-[0.03] p-12 pointer-events-none text-teal-600"><Sparkles size={300} /></div>
          
          <div className="flex-1">
            {currentStep === 0 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black tracking-tight text-slate-900">Patient Information</h2>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Base demographic parameters</p>
                </div>
                <SliderBox label="Patient Age" value={data.age} min={18} max={95} step={1} onChange={v => handleChoice('age', v)} />
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Arch</p>
                  <div className="grid grid-cols-2 gap-4">
                    <OptionCard active={data.jaw === 'Maxilla'} onClick={() => handleChoice('jaw', 'Maxilla')} label="Maxilla" sub="Upper - Pneumatized Sinus Risk" />
                    <OptionCard active={data.jaw === 'Mandible'} onClick={() => handleChoice('jaw', 'Mandible')} label="Mandible" sub="Lower - IAN Proximity Risk" />
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Systemic Health</p>
                  <div className="grid grid-cols-2 gap-3">
                    {options.systemicHealth.map(h => (
                      <OptionCard key={h} active={data.systemicHealth === h} onClick={() => handleChoice('systemicHealth', h)} label={h} sub="" />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black tracking-tight text-slate-900">Site Configuration</h2>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Anatomical and site limitations</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {options.locations.map(l => (
                    <OptionCard key={l} active={data.location === l} onClick={() => handleChoice('location', l)} label={l} sub="" />
                  ))}
                </div>
                {data.location !== 'Full Arch' && (
                  <SliderBox label="Missing Teeth Count" value={data.missingTeethCount} min={1} max={14} step={1} onChange={v => handleChoice('missingTeethCount', v)} />
                )}
                <div className="grid grid-cols-2 gap-4">
                   <OptionCard active={data.sinusProximity} onClick={() => handleChoice('sinusProximity', !data.sinusProximity)} label="Sinus Proximity" sub="Vertical Limitation" />
                   <OptionCard active={data.nerveProximity} onClick={() => handleChoice('nerveProximity', !data.nerveProximity)} label="Nerve Proximity" sub="IAN Safety Required" />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black tracking-tight text-slate-900">Biology & Risks</h2>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Periodontal and functional status</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Parafunction</p>
                    <div className="flex flex-col gap-2">
                      {options.parafunction.map(p => (
                        <button key={p} onClick={() => handleChoice('parafunction', p)} className={`p-4 rounded-2xl text-[10px] font-black text-left transition-all ${data.parafunction === p ? 'bg-teal-600 text-white shadow-lg' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>{p.toUpperCase()}</button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <OptionCard active={data.smoker} onClick={() => handleChoice('smoker', !data.smoker)} label="Active Smoker" sub="Vascular compromise" />
                    <OptionCard active={data.vdoLoss} onClick={() => handleChoice('vdoLoss', !data.vdoLoss)} label="VDO Loss" sub="Requires bite prep" />
                    <OptionCard active={data.estheticDemand === 'High'} onClick={() => handleChoice('estheticDemand', data.estheticDemand === 'High' ? 'Low' : 'High')} label="High Esthetic Demand" sub="Grafting likely" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <OptionCard active={data.softTissueBiotype === 'Thin'} onClick={() => handleChoice('softTissueBiotype', data.softTissueBiotype === 'Thin' ? 'Thick' : 'Thin')} label="Thin Soft Tissue" sub="Recession risk" />
                  <OptionCard active={data.attachedGingiva === 'Inadequate'} onClick={() => handleChoice('attachedGingiva', data.attachedGingiva === 'Inadequate' ? 'Adequate' : 'Inadequate')} label="Lack of Attached Gingiva" sub="Mucogingival risk" />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black tracking-tight text-slate-900">Imaging (CBCT)</h2>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Morphological measurements</p>
                </div>
                <SliderBox label="Bone Width (mm)" value={data.boneWidth} min={1} max={15} step={0.1} onChange={v => handleChoice('boneWidth', v)} />
                <SliderBox label="Bone Height (mm)" value={data.boneHeight} min={1} max={25} step={0.1} onChange={v => handleChoice('boneHeight', v)} />
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Bone Density (D1-D4)</p>
                  <div className="grid grid-cols-4 gap-3">
                    {['D1', 'D2', 'D3', 'D4'].map(d => (
                      <button key={d} onClick={() => handleChoice('boneDensity', d)} className={`p-4 rounded-2xl border-2 font-black transition-all ${data.boneDensity === d ? 'border-teal-500 text-teal-600 bg-teal-50 shadow-sm' : 'border-slate-100 bg-slate-50 text-slate-400'}`}>{d}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black tracking-tight text-slate-900">Clinical Strategy</h2>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Workflow and Loading choice</p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Workflow</p>
                    {options.workflows.map(w => (
                      <OptionCard key={w} active={data.workflow === w} onClick={() => handleChoice('workflow', w)} label={w} sub="" />
                    ))}
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Loading Protocol</p>
                    <OptionCard active={data.loading === 'Immediate'} onClick={() => handleChoice('loading', 'Immediate')} label="Immediate Loading" sub="Function within 48h" />
                    <OptionCard active={data.loading === 'Delayed'} onClick={() => handleChoice('loading', 'Delayed')} label="Delayed (Standard)" sub="Osseointegration period" />
                  </div>
                </div>
                <div className="space-y-4 pt-4 border-t border-slate-100">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Restoration Goal</p>
                   <div className="grid grid-cols-2 gap-4">
                      {options.restorationTypes.map(rt => (
                        <OptionCard key={rt} active={data.restorationType === rt} onClick={() => handleChoice('restorationType', rt)} label={rt} sub="" />
                      ))}
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex gap-4 mt-12 pt-8 border-t border-slate-100 relative z-10">
            <button disabled={currentStep === 0} onClick={() => setCurrentStep(s => s - 1)} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-[1.5rem] font-black uppercase disabled:opacity-30 flex items-center justify-center gap-2 text-xs transition-all hover:bg-slate-200">
              <ChevronLeft size={18} /> Previous
            </button>
            {currentStep < 4 ? (
              <button onClick={() => setCurrentStep(s => s + 1)} className="flex-1 py-5 bg-teal-600 text-white rounded-[1.5rem] font-black uppercase flex items-center justify-center gap-2 text-xs shadow-xl shadow-teal-500/20 transition-all hover:bg-teal-700 active:scale-95">
                Continue <ChevronRight size={18} />
              </button>
            ) : (
              <button onClick={onFinalize} className="flex-[2] py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase text-xs tracking-widest shadow-2xl shadow-indigo-500/20 transition-all hover:bg-indigo-700 active:scale-95">
                Calculate Analysis
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="hidden lg:block space-y-4">
         <div className="bg-white border border-slate-200 rounded-[3rem] p-8 sticky top-28 shadow-xl shadow-slate-200/50 overflow-hidden group">
            <div className="absolute top-0 right-0 opacity-[0.05] p-6 -mr-8 -mt-8 group-hover:scale-110 transition-transform duration-1000 text-red-600"><AlertTriangle size={150} /></div>
            <h3 className="text-[11px] font-black text-teal-600 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
              <Boxes size={18} /> Dynamic Risk Log
            </h3>
            <div className="space-y-4 overflow-y-auto max-h-[500px] pr-2 scrollbar-hide relative z-10">
              {riskAlerts.length === 0 ? (
                <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-3xl text-center">
                  <CheckCircle2 size={32} className="text-emerald-500 mx-auto mb-3 opacity-40" />
                  <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Biological Status: Clear</p>
                  <p className="text-[9px] text-slate-400 mt-2 italic">Parameters within standard tolerances.</p>
                </div>
              ) : (
                riskAlerts.map((r, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 bg-red-50 border border-red-100 rounded-3xl animate-in slide-in-from-right-2">
                    <AlertTriangle size={24} className="text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] font-black text-red-600 uppercase tracking-tight">{r.level} Logic Trigger</div>
                      <div className="text-[11px] text-slate-600 leading-normal mt-1 font-medium">{r.msg}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
         </div>
      </div>
    </div>
  );
};

interface OptionCardProps {
  active: boolean;
  onClick: () => void;
  label: string;
  sub: string;
}

// Fixed OptionCard type to allow React standard props like 'key' and fix type inference issues
const OptionCard: React.FC<OptionCardProps> = ({ active, onClick, label, sub }) => {
  return (
    <button 
      onClick={onClick} 
      className={`p-5 rounded-[1.5rem] border-2 transition-all text-left flex flex-col gap-1 w-full relative overflow-hidden group/opt ${
        active 
          ? 'bg-teal-50 border-teal-500 text-teal-700 shadow-md' 
          : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-white hover:border-slate-200'
      }`}
    >
      <div className={`absolute top-0 right-0 p-2 transition-opacity ${active ? 'opacity-100 text-teal-600' : 'opacity-0'}`}>
        <CheckCircle2 size={16} />
      </div>
      <span className={`font-black text-[11px] uppercase tracking-tighter ${active ? 'text-teal-700' : 'text-slate-500'}`}>{label}</span>
      {sub && <span className={`text-[9px] opacity-70 font-medium uppercase tracking-tight ${active ? 'text-teal-600' : 'text-slate-400'}`}>{sub}</span>}
    </button>
  );
};

interface SliderBoxProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}

// Fixed SliderBox type to improve type safety and consistency
const SliderBox: React.FC<SliderBoxProps> = ({ label, value, min, max, step, onChange }) => {
  return (
    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 group hover:border-slate-200 transition-colors">
      <div className="flex justify-between items-end mb-6">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{label}</span>
          <p className="text-[9px] text-slate-400 font-bold uppercase">Clinical range: {min}-{max}</p>
        </div>
        <span className="text-4xl font-black text-teal-600 tabular-nums transition-transform group-hover:scale-110">
          {value}{label.toLowerCase().includes('mm') ? 'mm' : ''}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(parseFloat(e.target.value))} className="w-full accent-teal-600 bg-slate-200 h-2.5 rounded-full appearance-none cursor-pointer" />
    </div>
  );
};

export default InputSection;

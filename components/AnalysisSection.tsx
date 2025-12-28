
import React from 'react';
import { 
  Info, PenTool, Scissors, Anchor, RefreshCcw, 
  Settings, Layers, Activity, ShieldCheck, 
  ChevronRight, Thermometer, Target, Beaker,
  FileText, ClipboardCheck, ArrowUpRight
} from 'lucide-react';
import { PatientData, SurgicalPlan } from '../types';
import ArchDiagram from './ArchDiagram';

interface AnalysisSectionProps {
  data: PatientData;
  plan: SurgicalPlan;
  onReset: () => void;
}

const AnalysisSection: React.FC<AnalysisSectionProps> = ({ data, plan, onReset }) => {
  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-6 duration-700">
      
      {/* SECTION: EXECUTIVE SUMMARY & ARCH OVERVIEW */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        
        {/* Fixture Inventory Card */}
        <div className="xl:col-span-8 bg-white p-8 md:p-12 rounded-[3.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 relative overflow-hidden group h-full flex flex-col">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-[0.02] group-hover:scale-105 transition-transform duration-[3s] pointer-events-none text-teal-600">
            <Activity size={600} />
          </div>
          
          <div className="relative z-10 flex-1">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
               <div className="flex items-center gap-5">
                 <div className="w-20 h-20 bg-teal-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-teal-500/30 transform group-hover:rotate-12 transition-transform duration-500">
                    <Target size={40} />
                 </div>
                 <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <h2 className="text-7xl font-black tracking-tighter leading-none text-slate-900">{plan.implants.length}</h2>
                      <span className="text-xl font-bold text-slate-300 uppercase tracking-[0.2em]">Fixtures</span>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Digital Prescription Generated
                    </p>
                 </div>
               </div>
               
               <div className="flex gap-2">
                 <Badge color="teal" label={`${data.jaw} Arch`} />
                 <Badge color="slate" label={data.location} />
                 <Badge color="indigo" label={`${data.boneWidth}mm Width`} />
               </div>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
               {plan.implants.map((imp, idx) => (
                 <div key={idx} className="bg-slate-50/50 p-6 rounded-[2.5rem] border border-slate-100 hover:border-teal-400/50 transition-all duration-300 group/item hover:bg-white hover:shadow-2xl hover:shadow-teal-500/5">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest">Tooth Site</span>
                        <span className="text-3xl font-black text-slate-900 tracking-tighter">{imp.position}</span>
                      </div>
                      <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-teal-600 group-hover/item:scale-110 transition-transform">
                        <Activity size={14} />
                      </div>
                    </div>
                    
                    <div className="flex items-baseline gap-1 mb-5">
                      <span className="text-2xl font-black text-slate-800 tabular-nums">{imp.diameter}</span>
                      <span className="text-xs text-slate-300 font-bold uppercase">dia</span>
                      <span className="mx-1 text-slate-200">/</span>
                      <span className="text-2xl font-black text-slate-800 tabular-nums">{imp.length}</span>
                      <span className="text-xs text-slate-300 font-bold uppercase">len</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                       {imp.features.map(f => (
                         <span key={f} className="text-[8px] font-black bg-white border border-slate-200 px-2 py-1 rounded-lg text-slate-500 uppercase group-hover/item:border-teal-200 transition-colors">
                           {f}
                         </span>
                       ))}
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Arch Map Card */}
        <div className="xl:col-span-4 bg-white rounded-[3.5rem] p-10 border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden shadow-xl shadow-slate-200/40 group">
           <div className="absolute top-0 left-0 p-8 opacity-[0.03] font-black text-8xl tracking-tighter text-slate-900 pointer-events-none select-none group-hover:translate-x-4 transition-transform duration-1000 uppercase">Map</div>
           <div className="relative z-10 w-full">
              <ArchDiagram jaw={data.jaw} positions={plan.implants.map(i => i.position)} />
           </div>
           <div className="mt-8 pt-8 border-t border-slate-100 w-full text-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Positional Accuracy: High</span>
           </div>
        </div>
      </div>

      {/* SECTION: SURGICAL & PROSTHETIC SPECS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Surgical Specification */}
        <div className="bg-white border border-slate-200 p-10 md:p-12 rounded-[3.5rem] shadow-xl shadow-slate-200/30 relative overflow-hidden h-full">
          <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600 opacity-20" />
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-1">
              <h3 className="text-3xl font-black uppercase tracking-tighter text-indigo-600 flex items-center gap-3">
                <Scissors size={28} /> Surgical Protocol
              </h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary Osteotomy & Soft Tissue</p>
            </div>
            <div className="px-4 py-2 bg-indigo-50 rounded-2xl border border-indigo-100 flex flex-col items-end">
              <span className="text-[10px] font-black text-indigo-600 uppercase leading-none">{plan.techniques.length} Active</span>
              <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-tighter mt-1">Logic Modules</span>
            </div>
          </div>
          
          <div className="space-y-4 flex-1">
            {plan.techniques.map(t => (
              <div key={t} className="flex items-center gap-5 p-5 bg-slate-50/50 rounded-3xl border border-slate-100 group hover:bg-white hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all">
                 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Activity size={20} />
                 </div>
                 <div className="text-xs font-black text-slate-700 uppercase tracking-widest leading-relaxed">{t}</div>
                 <ArrowUpRight size={14} className="ml-auto text-slate-300 group-hover:text-indigo-400 transition-colors" />
              </div>
            ))}

            {plan.grafting.length > 0 && (
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-2 mb-2 px-2">
                  <div className="h-px bg-slate-100 flex-1" />
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Augmentation Lab</span>
                  <div className="h-px bg-slate-100 flex-1" />
                </div>
                {plan.grafting.map((g, i) => (
                  <div key={i} className="p-6 bg-indigo-50/30 rounded-[2rem] border border-indigo-100 relative group/graft">
                    <div className="flex items-center gap-3 mb-4">
                       <div className="p-2 bg-indigo-600 text-white rounded-lg"><Layers size={14} /></div>
                       <span className="text-sm font-black text-slate-900 uppercase tracking-tight">{g.type}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {g.materials.map(m => (
                        <span key={m} className="text-[9px] font-bold bg-white px-3 py-1.5 rounded-full text-indigo-600 uppercase border border-indigo-100 shadow-sm">{m}</span>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between text-[10px] font-black uppercase text-indigo-400 tracking-tighter italic">
                      <span>Method: {g.technique}</span>
                      <ShieldCheck size={14} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Prosthetic Specification */}
        <div className="bg-white border border-slate-200 p-10 md:p-12 rounded-[3.5rem] shadow-xl shadow-slate-200/30 relative overflow-hidden h-full">
          <div className="absolute top-0 right-0 w-2 h-full bg-teal-600 opacity-20" />
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-1">
              <h3 className="text-3xl font-black uppercase tracking-tighter text-teal-600 flex items-center gap-3">
                <Anchor size={28} /> Bio-Restoration
              </h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Restorative & Functional Design</p>
            </div>
            <div className="px-4 py-2 bg-teal-50 rounded-2xl border border-teal-100 flex flex-col items-end">
              <span className="text-[10px] font-black text-teal-600 uppercase leading-none">{data.restorationType}</span>
              <span className="text-[8px] font-bold text-teal-400 uppercase tracking-tighter mt-1">Primary Mode</span>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 px-2">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Component Interface</p>
              </div>
              {plan.details.abutments.length > 0 ? plan.details.abutments.map(a => (
                <div key={a} className="p-5 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-teal-400/50 transition-all hover:shadow-xl hover:shadow-teal-500/5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-teal-100/50 rounded-xl flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Settings size={18} />
                    </div>
                    <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{a}</span>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </div>
              )) : (
                <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-center gap-4 text-slate-400 italic">
                  <Beaker size={20} />
                  <span className="text-[11px] font-medium uppercase tracking-tight">Standard Emergence Protocol Active</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 px-2">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Functional Loading</p>
              </div>
              {plan.details.occlusion.length > 0 ? plan.details.occlusion.map(o => (
                <div key={o} className="p-6 bg-teal-600 text-white rounded-[2.5rem] shadow-2xl shadow-teal-600/20 group relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-teal-700 opacity-50" />
                   <div className="relative z-10 flex items-center gap-4">
                      <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                        <Thermometer size={20} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-teal-200 uppercase tracking-widest mb-1">Occlusal Matrix</span>
                        <span className="text-xs font-black uppercase tracking-tight leading-tight">{o}</span>
                      </div>
                   </div>
                </div>
              )) : (
                <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-center gap-4 text-slate-400 italic">
                  <Activity size={20} />
                  <span className="text-[11px] font-medium uppercase tracking-tight">Anterior Guidance Established (Default)</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: STEP-BY-STEP WORKFLOW */}
      <div className="space-y-6">
        <div className="flex items-center gap-4 px-6">
          <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900">Clinical Workflow</h3>
          <div className="h-px bg-slate-200 flex-1" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PhaseBox num="1" title="Imaging & Prep" items={plan.phases.proprietary} icon={PenTool} color="indigo" />
          <PhaseBox num="2" title="Surgical Event" items={plan.phases.surgical} icon={Scissors} color="teal" />
          <PhaseBox num="3" title="Final Restoration" items={plan.phases.prosthetic} icon={Anchor} color="indigo" />
        </div>
      </div>

      {/* SECTION: BIOLOGICAL JUSTIFICATIONS (Clinical Pearls) */}
      <div className="bg-white p-10 md:p-14 rounded-[4rem] border border-slate-200 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-[0.03] text-teal-600 pointer-events-none group-hover:rotate-12 transition-transform duration-[4s]">
          <ClipboardCheck size={400} />
        </div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-14">
            <div className="flex items-center gap-6">
              <div className="p-5 bg-teal-50 rounded-[2rem] text-teal-600 border border-teal-100 shadow-inner">
                <Beaker size={32} />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase tracking-tight text-slate-900 leading-none">Biological Evidence</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mt-2">The 'Why' Behind the 'How'</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100 text-[10px] font-black uppercase text-slate-500 tracking-widest">
              <ShieldCheck size={16} className="text-emerald-500" /> Evidence-Based Planning
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plan.justifications.length > 0 ? plan.justifications.map((j, i) => (
              <div key={i} className="group p-10 bg-slate-50/50 rounded-[3.5rem] border border-slate-100 relative transition-all duration-500 hover:bg-white hover:shadow-2xl hover:border-teal-400/30">
                <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity text-teal-600">
                  <FileText size={80} />
                </div>
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-3 h-3 rounded-full bg-teal-500 shadow-lg shadow-teal-500/50 group-hover:scale-125 transition-transform" />
                   <span className="text-[11px] font-black text-teal-700 uppercase tracking-[0.2em]">{j.item}</span>
                </div>
                <div className="relative">
                  <span className="absolute -left-4 -top-2 text-4xl font-serif text-teal-100 pointer-events-none">"</span>
                  <p className="text-[13px] text-slate-600 leading-relaxed font-semibold italic border-l-2 border-slate-200 pl-6 group-hover:border-teal-500 transition-colors">
                    {j.rationale}
                  </p>
                  <span className="absolute -right-2 -bottom-4 text-4xl font-serif text-teal-100 pointer-events-none rotate-180">"</span>
                </div>
              </div>
            )) : (
              <div className="md:col-span-2 p-12 text-center bg-slate-50 rounded-[3rem] border border-dashed border-slate-200 text-slate-400">
                <Info size={40} className="mx-auto mb-4 opacity-30" />
                <p className="text-sm font-bold uppercase tracking-widest">Standard Bio-Protocol in effect. No specific overrides detected.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FINAL ACTION: RESET/NEW CASE */}
      <div className="flex justify-center pb-12">
        <button 
          onClick={onReset} 
          className="group relative px-12 py-8 flex flex-col items-center gap-4 text-slate-400 hover:text-teal-600 transition-all duration-500"
        >
          <div className="absolute inset-0 bg-teal-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="p-6 rounded-[2.5rem] border border-slate-200 group-hover:border-teal-500 group-hover:rotate-180 transition-all duration-1000 bg-white shadow-xl group-active:scale-90 relative z-10">
            <RefreshCcw size={40} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[1em] relative z-10 group-hover:translate-y-1 transition-transform">New Clinical Case</span>
        </button>
      </div>
    </div>
  );
};

// UI HELPER COMPONENTS
function Badge({ color, label }: { color: 'teal' | 'indigo' | 'slate', label: string }) {
  const styles = {
    teal: 'bg-teal-50 border-teal-100 text-teal-600',
    indigo: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    slate: 'bg-slate-50 border-slate-200 text-slate-500'
  };
  return (
    <span className={`px-4 py-2 rounded-xl border text-[9px] font-black uppercase tracking-widest shadow-sm ${styles[color]}`}>
      {label}
    </span>
  );
}

function PhaseBox({ num, title, items, icon: Icon, color }: { num: string, title: string, items: any[], icon: any, color: 'teal' | 'indigo' }) {
  const colors = color === 'teal' ? 'text-teal-600 bg-teal-50 border-teal-100' : 'text-indigo-600 bg-indigo-50 border-indigo-100';
  return (
    <div className="bg-white border border-slate-200 rounded-[3.5rem] overflow-hidden flex flex-col h-full group hover:-translate-y-2 transition-all duration-500 shadow-xl shadow-slate-200/30">
      <div className="p-8 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <div className={`w-14 h-14 ${colors} border rounded-[1.5rem] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
              <Icon size={24} />
           </div>
           <div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Step 0{num}</span>
              <h4 className="text-xl font-black text-slate-900 uppercase leading-none mt-1 tracking-tight">{title}</h4>
           </div>
        </div>
      </div>
      <div className="p-10 space-y-8 flex-1">
        {items.length > 0 ? items.map((it, i) => (
          <div key={i} className="relative pl-10 group/item">
            {/* Timeline Line */}
            <div className="absolute left-[15px] top-[30px] bottom-[-45px] w-px bg-slate-100 last:hidden" />
            {/* Dot */}
            <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-teal-400 transition-colors">
              <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-teal-500 transition-colors" />
            </div>
            
            <div className="pt-0.5">
              <div className="text-xs font-black text-slate-800 uppercase tracking-tight mb-2 flex items-center gap-2">
                {it.title}
                {i === 0 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{it.desc}</p>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center h-full py-10 opacity-30">
            <ClipboardCheck size={40} className="text-slate-300 mb-4" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Automatic Protocol</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalysisSection;

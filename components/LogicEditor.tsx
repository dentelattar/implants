
import React, { useState } from 'react';
import { Plus, Trash2, ShieldAlert, Zap, Layers, FileText, Info, Save, RotateCcw, Boxes, Settings } from 'lucide-react';
import { Rule, Action, Condition, PatientData, ActionType, Operator } from '../types';

interface LogicEditorProps {
  rules: Rule[];
  setRules: React.Dispatch<React.SetStateAction<Rule[]>>;
  onReset: () => void;
}

const FIELDS: (keyof PatientData)[] = [
  'age', 'jaw', 'location', 'boneWidth', 'boneHeight', 'boneDensity', 
  'parafunction', 'smoker', 'vdoLoss', 'softTissueBiotype', 
  'restorationType', 'workflow', 'estheticDemand', 'loading',
  'sinusProximity', 'nerveProximity', 'attachedGingiva', 'systemicHealth'
];

const OPERATORS: Operator[] = ['==', '!=', '>', '<', 'true', 'false', 'includes'];
const ACTION_TYPES: ActionType[] = [
  'ADD_PHASE_ITEM', 'ADD_TECHNIQUE', 'ADD_GRAFT', 'ADD_JUSTIFICATION', 'ADD_RISK',
  'SET_IMPLANT_FEATURES', 'SET_ABUTMENT', 'SET_OCCLUSION'
];

export default function LogicEditor({ rules, setRules, onReset }: LogicEditorProps) {
  const [editingId, setEditingId] = useState<string | null>(null);

  const addRule = () => {
    const newRule: Rule = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'New Clinical Rule',
      conditions: [{ field: 'boneWidth', operator: '<', value: 5 }],
      actions: [{ type: 'ADD_RISK', level: 'Medium', msg: 'Biological risk detected.' }]
    };
    setRules([...rules, newRule]);
    setEditingId(newRule.id);
  };

  const deleteRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
  };

  const updateRule = (id: string, updates: Partial<Rule>) => {
    setRules(rules.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="flex justify-between items-end bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-200/50">
        <div>
          <h2 className="text-5xl font-black tracking-tighter text-slate-900">Clinical Logic</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.4em] mt-2">Dynamic Surgical Protocol Engine</p>
        </div>
        <div className="flex gap-4">
          <button onClick={onReset} className="px-6 py-4 bg-slate-50 text-slate-500 rounded-2xl hover:bg-red-50 hover:text-red-600 transition-all flex items-center gap-2 text-[10px] font-black uppercase border border-slate-100">
            <RotateCcw size={16} /> Factory Reset
          </button>
          <button onClick={addRule} className="px-8 py-4 bg-teal-600 text-white rounded-2xl hover:bg-teal-700 transition-all shadow-xl shadow-teal-500/20 flex items-center gap-3 text-[11px] font-black uppercase tracking-widest">
            <Plus size={18} /> Add Protocol
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {rules.map((rule) => (
          <div key={rule.id} className={`bg-white border-2 ${editingId === rule.id ? 'border-teal-500 shadow-2xl shadow-teal-500/10' : 'border-slate-100'} rounded-[3.5rem] p-10 transition-all duration-500`}>
            <div className="flex justify-between items-start mb-8">
              <div className="flex-1 space-y-3">
                <input 
                  value={rule.name}
                  onChange={(e) => updateRule(rule.id, { name: e.target.value })}
                  className="bg-transparent text-3xl font-black text-slate-900 outline-none w-full border-b-2 border-transparent focus:border-teal-500/20 pb-2 transition-all"
                  placeholder="Rule Name"
                />
                <div className="flex gap-3">
                  <span className="text-[10px] bg-slate-100 px-3 py-1 rounded-full text-slate-500 font-black uppercase tracking-widest border border-slate-200">Protocol {rule.id.toUpperCase()}</span>
                  <span className="text-[10px] bg-teal-50 px-3 py-1 rounded-full text-teal-600 font-black uppercase tracking-widest border border-teal-100">{rule.conditions.length} Conditions</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setEditingId(editingId === rule.id ? null : rule.id)}
                  className={`p-4 rounded-2xl transition-all shadow-sm ${editingId === rule.id ? 'bg-teal-600 text-white' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}
                >
                  <Settings size={22} />
                </button>
                <button onClick={() => deleteRule(rule.id)} className="p-4 bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all border border-slate-100">
                  <Trash2 size={22} />
                </button>
              </div>
            </div>

            {editingId === rule.id && (
              <div className="space-y-12 animate-in slide-in-from-top-4 duration-500 pt-8 border-t border-slate-100">
                {/* Conditions Panel */}
                <section className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-xs font-black text-teal-600 uppercase tracking-[0.3em] flex items-center gap-3"><Zap size={18}/> Diagnostic Triggers</h4>
                    <button 
                      onClick={() => updateRule(rule.id, { conditions: [...rule.conditions, { field: 'boneWidth', operator: '==', value: 0 }] })}
                      className="text-[10px] font-black text-slate-400 hover:text-teal-600 uppercase tracking-widest transition-colors"
                    >
                      + Add Logic Barrier
                    </button>
                  </div>
                  <div className="space-y-3">
                    {rule.conditions.map((c, idx) => (
                      <div key={idx} className="flex gap-3 p-4 bg-white rounded-[1.5rem] border border-slate-200 items-center shadow-sm">
                        <select 
                          value={c.field}
                          onChange={(e) => {
                            const newConds = [...rule.conditions];
                            newConds[idx].field = e.target.value as keyof PatientData;
                            updateRule(rule.id, { conditions: newConds });
                          }}
                          className="bg-slate-50 text-[11px] font-black p-3 rounded-xl outline-none flex-1 appearance-none border border-slate-100 focus:border-teal-500/30 text-slate-700"
                        >
                          {FIELDS.map(f => <option key={f} value={f}>{f.toUpperCase()}</option>)}
                        </select>
                        <select 
                          value={c.operator}
                          onChange={(e) => {
                            const newConds = [...rule.conditions];
                            newConds[idx].operator = e.target.value as Operator;
                            updateRule(rule.id, { conditions: newConds });
                          }}
                          className="bg-slate-50 text-[11px] font-black p-3 rounded-xl outline-none w-24 text-center border border-slate-100 focus:border-teal-500/30 text-slate-700"
                        >
                          {OPERATORS.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <input 
                          value={c.value}
                          onChange={(e) => {
                            const newConds = [...rule.conditions];
                            newConds[idx].value = e.target.value;
                            updateRule(rule.id, { conditions: newConds });
                          }}
                          className="bg-slate-50 text-[11px] font-black p-3 rounded-xl outline-none w-32 border border-slate-100 focus:border-teal-500/30 text-slate-700"
                          placeholder="Value"
                        />
                        <button onClick={() => updateRule(rule.id, { conditions: rule.conditions.filter((_, i) => i !== idx) })} className="p-3 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Actions Panel */}
                <section className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-xs font-black text-indigo-600 uppercase tracking-[0.3em] flex items-center gap-3"><Layers size={18}/> Resulting Clinical Actions</h4>
                    <button 
                      onClick={() => updateRule(rule.id, { actions: [...rule.actions, { type: 'ADD_RISK', level: 'Medium', msg: '' }] })}
                      className="text-[10px] font-black text-slate-400 hover:text-indigo-600 uppercase tracking-widest transition-colors"
                    >
                      + Add Effect
                    </button>
                  </div>
                  <div className="space-y-6">
                    {rule.actions.map((a, idx) => (
                      <div key={idx} className="p-8 bg-white rounded-[2rem] border border-slate-200 space-y-6 group/action shadow-sm">
                        <div className="flex justify-between items-center">
                          <select 
                            value={a.type}
                            onChange={(e) => {
                              const newActions = [...rule.actions];
                              newActions[idx] = { ...newActions[idx], type: e.target.value as ActionType };
                              updateRule(rule.id, { actions: newActions });
                            }}
                            className="bg-indigo-50 text-indigo-600 text-[11px] font-black p-3 rounded-xl outline-none border border-indigo-100 appearance-none uppercase tracking-widest"
                          >
                            {ACTION_TYPES.map(at => <option key={at} value={at}>{at.replace(/_/g, ' ')}</option>)}
                          </select>
                          <button onClick={() => updateRule(rule.id, { actions: rule.actions.filter((_, i) => i !== idx) })} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in zoom-in-95">
                          {a.type === 'ADD_PHASE_ITEM' && (
                            <>
                              <select 
                                value={a.phase}
                                onChange={(e) => {
                                  const newActions = [...rule.actions];
                                  newActions[idx].phase = e.target.value as any;
                                  updateRule(rule.id, { actions: newActions });
                                }}
                                className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700"
                              >
                                <option value="proprietary">Proprietary</option>
                                <option value="surgical">Surgical</option>
                                <option value="prosthetic">Restorative</option>
                              </select>
                              <input placeholder="Short Title" value={a.title} onChange={e => {
                                const na = [...rule.actions]; na[idx].title = e.target.value; updateRule(rule.id, { actions: na });
                              }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700" />
                              <textarea placeholder="Clinical Description..." value={a.desc} onChange={e => {
                                const na = [...rule.actions]; na[idx].desc = e.target.value; updateRule(rule.id, { actions: na });
                              }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700 md:col-span-2 h-24" />
                            </>
                          )}
                          {a.type === 'ADD_RISK' && (
                            <>
                              <select value={a.level} onChange={e => {
                                const na = [...rule.actions]; na[idx].level = e.target.value as any; updateRule(rule.id, { actions: na });
                              }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700">
                                <option value="Low">Low Risk</option>
                                <option value="Medium">Medium Risk</option>
                                <option value="High">High Critical Risk</option>
                              </select>
                              <input placeholder="Biological warning message..." value={a.msg} onChange={e => {
                                const na = [...rule.actions]; na[idx].msg = e.target.value; updateRule(rule.id, { actions: na });
                              }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700" />
                            </>
                          )}
                          {a.type === 'SET_ABUTMENT' && (
                            <input placeholder="Abutment Type (e.g., Titanium Base, MUAs)" value={a.abutmentType} onChange={e => {
                              const na = [...rule.actions]; na[idx].abutmentType = e.target.value; updateRule(rule.id, { actions: na });
                            }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700 md:col-span-2" />
                          )}
                          {a.type === 'SET_OCCLUSION' && (
                            <input placeholder="Occlusion Detail (e.g., Lingualized, Canine Guidance)" value={a.occlusionDetail} onChange={e => {
                              const na = [...rule.actions]; na[idx].occlusionDetail = e.target.value; updateRule(rule.id, { actions: na });
                            }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700 md:col-span-2" />
                          )}
                          {a.type === 'ADD_JUSTIFICATION' && (
                            <>
                               <input placeholder="Clinical Item" value={a.item} onChange={e => {
                                const na = [...rule.actions]; na[idx].item = e.target.value; updateRule(rule.id, { actions: na });
                              }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700" />
                               <input placeholder="Scientific Rationale" value={a.rationale} onChange={e => {
                                const na = [...rule.actions]; na[idx].rationale = e.target.value; updateRule(rule.id, { actions: na });
                              }} className="bg-slate-50 p-3 rounded-xl text-xs font-bold outline-none border border-slate-100 text-slate-700" />
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

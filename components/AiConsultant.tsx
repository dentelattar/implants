
import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, Bot, User, Loader2, BrainCircuit } from 'lucide-react';
import { PatientData, SurgicalPlan } from '../types';
import { getAiConsultation } from '../services/gemini';

interface AiConsultantProps {
  data: PatientData;
  plan: SurgicalPlan;
}

interface Message {
  role: 'user' | 'ai';
  text: string;
}

const AiConsultant: React.FC<AiConsultantProps> = ({ data, plan }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initAi = async () => {
      setLoading(true);
      const initialAnalysis = await getAiConsultation(plan, data);
      setMessages([{ role: 'ai', text: initialAnalysis }]);
      setLoading(false);
    };
    initAi();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const aiResponse = await getAiConsultation(plan, data, input);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto bg-white border border-slate-200 rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
      {/* Header */}
      <div className="p-8 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <BrainCircuit className="text-white" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">AI Biological Consultant</h3>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Specialist Consultation Mode</p>
          </div>
        </div>
        <div className="px-4 py-1.5 bg-white border border-indigo-200 rounded-full text-[10px] font-black text-indigo-600 uppercase animate-pulse shadow-sm">
          Online
        </div>
      </div>

      {/* Message Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide bg-slate-50/30"
      >
        {messages.map((m, i) => (
          <div 
            key={i} 
            className={`flex items-start gap-4 animate-in slide-in-from-bottom-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-slate-200 shadow-sm ${
              m.role === 'user' ? 'bg-white' : 'bg-indigo-600'
            }`}>
              {m.role === 'user' ? <User size={18} className="text-slate-600" /> : <Bot size={18} className="text-white" />}
            </div>
            <div className={`max-w-[80%] p-6 rounded-3xl text-sm leading-relaxed shadow-sm ${
              m.role === 'user' 
                ? 'bg-white text-slate-700 rounded-tr-none border border-slate-200' 
                : 'bg-indigo-600 text-white rounded-tl-none whitespace-pre-wrap'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center animate-pulse border border-indigo-200">
              <Sparkles size={18} className="text-indigo-600" />
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none flex items-center gap-3 shadow-sm">
              <Loader2 className="animate-spin text-indigo-600" size={16} />
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Analyzing Clinical Parameters...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-slate-200">
        <div className="relative group">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about tissue management, site prep, or surgical pearls..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 pr-20 text-sm focus:ring-2 ring-indigo-500 outline-none transition-all placeholder:text-slate-400 text-slate-800"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="absolute right-3 top-3 bottom-3 px-6 bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest disabled:opacity-20 transition-all hover:bg-indigo-700 flex items-center gap-2 group-active:scale-95 shadow-md shadow-indigo-500/20"
          >
            <Send size={14} /> Send
          </button>
        </div>
        <p className="mt-4 text-[9px] text-center text-slate-400 uppercase font-bold tracking-[0.2em]">
          AI may provide suggestions, clinical judgment remains with the surgeon.
        </p>
      </div>
    </div>
  );
};

export default AiConsultant;

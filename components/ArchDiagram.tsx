
import React from 'react';
import { Crosshair } from 'lucide-react';
import { MAXILLA_COORDS, MANDIBLE_COORDS } from '../constants';
import { JawType } from '../types';

interface ArchDiagramProps {
  jaw: JawType;
  positions: number[];
}

const ArchDiagram: React.FC<ArchDiagramProps> = ({ jaw, positions }) => {
  const isMaxilla = jaw === 'Maxilla';
  const coords = isMaxilla ? MAXILLA_COORDS : MANDIBLE_COORDS;

  return (
    <div className="relative w-full aspect-square max-w-[360px] mx-auto bg-slate-50 rounded-[4rem] p-10 border border-slate-200 shadow-inner group/arch">
      {/* Background Arch Path */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-12">
        <div className={`w-full h-full border-[3px] rounded-[50%] opacity-10 transition-all duration-1000 group-hover/arch:opacity-20 ${
          isMaxilla ? 'border-t-transparent' : 'border-b-transparent'
        } border-teal-600 border-dashed`} />
      </div>
      
      {Object.entries(coords).map(([fdiStr, [x, y]]) => {
        const fdi = parseInt(fdiStr);
        const isActive = positions.includes(fdi);
        return (
          <div 
            key={fdi} 
            className="absolute transition-all duration-700 hover:z-50" 
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
          >
            <div className={`
              w-10 h-10 rounded-full flex flex-col items-center justify-center transition-all duration-500 
              ${isActive 
                ? 'bg-teal-600 border-teal-400 text-white scale-125 shadow-lg shadow-teal-500/40 animate-pulse' 
                : 'bg-white border-slate-200 text-slate-400 hover:border-slate-400 hover:scale-110 shadow-sm'
              } border-2 relative group/tooth cursor-default
            `}>
              {isActive ? (
                <Crosshair size={18} strokeWidth={3} />
              ) : (
                <span className="text-[9px] font-black leading-none">{fdi}</span>
              )}
              
              {/* Tooltip */}
              <div className="absolute bottom-full mb-3 opacity-0 group-hover/tooth:opacity-100 transition-opacity bg-white border border-slate-200 px-3 py-1.5 rounded-xl whitespace-nowrap pointer-events-none z-[100] shadow-xl">
                 <p className="text-[8px] font-black text-teal-600 uppercase tracking-widest">Tooth Site {fdi}</p>
                 <p className="text-[10px] text-slate-800 font-bold">{isActive ? 'IMPLANT PLANNED' : 'NATURAL / MISSING'}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ArchDiagram;

import React from 'react';
import { PromptTemplate } from '../types';
import { ArrowRight, Image as ImageIcon, MapPin } from 'lucide-react';

interface PromptCardProps {
  prompt: PromptTemplate;
  onClick: (prompt: PromptTemplate) => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, onClick }) => {
  // Extract the --ar value for visual hint if it exists
  const arMatch = prompt.text.match(/--ar (\d+:\d+)/);
  const aspectRatio = arMatch ? arMatch[1] : '16:9';
  
  return (
    <button 
      onClick={() => onClick(prompt)}
      className="group flex flex-col text-left bg-white border border-estepona-clay/40 rounded-xl overflow-hidden hover:shadow-lg hover:border-estepona-terracotta/40 transition-all duration-300 h-full"
    >
      <div className="h-32 bg-estepona-sand w-full relative overflow-hidden">
         <div className="absolute inset-0 flex items-center justify-center text-estepona-clay opacity-50 group-hover:scale-105 transition-transform duration-700">
           {aspectRatio === '1:1' ? <div className="w-16 h-16 border-2 border-current rounded-sm"/> : 
            aspectRatio === '9:16' ? <div className="w-10 h-16 border-2 border-current rounded-sm"/> :
            <div className="w-20 h-12 border-2 border-current rounded-sm"/>}
         </div>
         <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-estepona-olive uppercase tracking-wider">
            {prompt.category}
         </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-serif text-lg font-semibold text-estepona-black mb-2 group-hover:text-estepona-terracotta transition-colors">
          {prompt.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-3 mb-4 flex-grow">
          {prompt.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <MapPin size={12} />
            <span>Costa del Sol</span>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-estepona-teal group-hover:translate-x-1 transition-transform">
            Seleziona <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </button>
  );
};

export default PromptCard;
import React, { useState, useEffect } from 'react';
import { PromptTemplate } from '../types';
import { MODIFIERS } from '../constants';
import { Copy, Check, Sparkles, RefreshCcw, Plus } from 'lucide-react';
import { refinePromptWithAI } from '../services/geminiService';

interface PromptBuilderProps {
  basePrompt: PromptTemplate;
}

const PromptBuilder: React.FC<PromptBuilderProps> = ({ basePrompt }) => {
  const [currentText, setCurrentText] = useState(basePrompt.text);
  const [copied, setCopied] = useState(false);
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Reset when base prompt changes
  useEffect(() => {
    setCurrentText(basePrompt.text);
    setSelectedModifiers([]);
  }, [basePrompt]);

  const handleAddModifier = (mod: string) => {
    if (selectedModifiers.includes(mod)) return;
    
    const newModifiers = [...selectedModifiers, mod];
    setSelectedModifiers(newModifiers);
    
    // Simple append logic (user can refine with AI later)
    // We try to insert before the parameters --ar
    const parts = currentText.split('--');
    const mainText = parts[0].trim();
    const params = parts.slice(1).map(p => '--' + p).join(' ');
    
    // Ensure proper punctuation
    const separator = mainText.endsWith('.') ? ' ' : ', ';
    const newText = `${mainText}${separator}${mod}. ${params}`;
    
    setCurrentText(newText);
  };

  const handleAIRefine = async () => {
    if (selectedModifiers.length === 0) return;
    
    setIsGenerating(true);
    try {
      // Use the original base text + collected modifiers to avoid double appending issues
      const refined = await refinePromptWithAI(basePrompt.text, selectedModifiers);
      setCurrentText(refined);
    } catch (err) {
      console.error("AI refinement failed", err);
      alert("Impossibile connettersi a Gemini. Verifica la chiave API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setCurrentText(basePrompt.text);
    setSelectedModifiers([]);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Modifiers */}
      <div className="lg:col-span-5 space-y-8">
        <div>
          <h2 className="font-serif text-2xl font-bold text-estepona-black mb-1">
            Personalizza
          </h2>
          <p className="text-sm text-gray-500">
            Aggiungi dettagli per modificare lo stile, i materiali o la luce.
          </p>
        </div>

        <div className="space-y-6 h-[calc(100vh-250px)] overflow-y-auto pr-2 custom-scrollbar">
          {MODIFIERS.map((category) => (
            <div key={category.id} className="bg-white p-5 rounded-xl border border-estepona-clay/30 shadow-sm">
              <h3 className="font-medium text-estepona-olive mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAddModifier(option)}
                    disabled={selectedModifiers.includes(option)}
                    className={`w-full text-left text-sm p-3 rounded-lg transition-all duration-200 flex items-start gap-2 group
                      ${selectedModifiers.includes(option) 
                        ? 'bg-estepona-teal/10 text-estepona-teal border border-estepona-teal/20 cursor-default' 
                        : 'bg-gray-50 text-gray-700 hover:bg-estepona-sand hover:text-estepona-black border border-transparent'
                      }`}
                  >
                    <Plus size={16} className={`mt-0.5 shrink-0 ${selectedModifiers.includes(option) ? 'opacity-0' : 'text-gray-400 group-hover:text-estepona-terracotta'}`} />
                    <span>{option}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Output Editor */}
      <div className="lg:col-span-7 sticky top-24">
        <div className="bg-white rounded-2xl shadow-xl border border-estepona-clay/40 overflow-hidden flex flex-col h-[calc(100vh-140px)]">
          
          {/* Toolbar */}
          <div className="bg-estepona-sand/50 p-4 border-b border-estepona-clay/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 rounded bg-white border border-gray-200 text-xs font-mono text-gray-500">
                 {basePrompt.id}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleReset}
                className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Reset to original"
              >
                <RefreshCcw size={18} />
              </button>
            </div>
          </div>

          {/* Text Area */}
          <div className="flex-grow p-6 relative">
            <textarea
              value={currentText}
              onChange={(e) => setCurrentText(e.target.value)}
              className="w-full h-full resize-none outline-none text-lg leading-relaxed text-gray-700 font-serif placeholder-gray-300 bg-transparent"
              spellCheck={false}
            />
          </div>

          {/* Actions Footer */}
          <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
            
            {/* Modifiers Tag List */}
            {selectedModifiers.length > 0 && (
               <div className="flex flex-wrap gap-2">
                 {selectedModifiers.map((mod, i) => (
                   <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-estepona-teal/10 text-estepona-teal border border-estepona-teal/20">
                     {mod.substring(0, 20)}...
                   </span>
                 ))}
               </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
               <button
                onClick={handleAIRefine}
                disabled={isGenerating || selectedModifiers.length === 0}
                className={`flex-1 py-3 px-6 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 shadow-md
                  ${isGenerating || selectedModifiers.length === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg hover:scale-[1.02]'
                  }`}
              >
                {isGenerating ? (
                  <span className="animate-pulse">Elaborazione in corso...</span>
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span>Refine with Gemini AI</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopy}
                className={`flex-1 py-3 px-6 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 shadow-md
                  ${copied 
                    ? 'bg-green-500 text-white' 
                    : 'bg-estepona-black text-white hover:bg-gray-800 hover:shadow-lg hover:scale-[1.02]'
                  }`}
              >
                {copied ? (
                  <>
                    <Check size={18} />
                    <span>Copiato!</span>
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    <span>Copia Prompt</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-center text-gray-400 mt-2">
              *Usa "Refine with Gemini" per unire i modificatori in modo naturale usando l'AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptBuilder;
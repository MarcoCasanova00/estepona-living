import React, { useState } from 'react';
import Header from './components/Header';
import PromptCard from './components/PromptCard';
import PromptBuilder from './components/PromptBuilder';
import { PROMPTS } from './constants';
import { PromptTemplate } from './types';

const App: React.FC = () => {
  const [selectedPrompt, setSelectedPrompt] = useState<PromptTemplate | null>(null);

  // Filter prompts by category
  const generalPrompts = PROMPTS.filter(p => p.category === 'General');
  const detailPrompts = PROMPTS.filter(p => p.category === 'Detail');

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-gray-800 font-sans selection:bg-estepona-terracotta/30">
      <Header 
        showBack={!!selectedPrompt} 
        onBack={() => setSelectedPrompt(null)} 
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!selectedPrompt ? (
          <div className="space-y-12 animate-fadeIn">
            {/* Hero Section */}
            <div className="text-center max-w-2xl mx-auto pt-8 pb-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-estepona-black mb-4">
                Estepona Living
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Genera immagini fotorealistiche e stilisticamente coerenti per clienti o portfolio, riflettendo l'estetica unica della Costa del Sol.
              </p>
            </div>

            {/* Section 1: General */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-xl font-serif font-bold text-estepona-olive">Ambientazioni Generali</h3>
                <div className="h-px bg-estepona-clay flex-grow opacity-50"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {generalPrompts.map(prompt => (
                  <PromptCard 
                    key={prompt.id} 
                    prompt={prompt} 
                    onClick={setSelectedPrompt} 
                  />
                ))}
              </div>
            </div>

            {/* Section 2: Details */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-xl font-serif font-bold text-estepona-olive">Dettagli & Materiali</h3>
                <div className="h-px bg-estepona-clay flex-grow opacity-50"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {detailPrompts.map(prompt => (
                  <PromptCard 
                    key={prompt.id} 
                    prompt={prompt} 
                    onClick={setSelectedPrompt} 
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-slideUp">
            <PromptBuilder basePrompt={selectedPrompt} />
          </div>
        )}
      </main>
      
      <footer className="py-8 text-center text-gray-400 text-sm border-t border-gray-100 mt-12">
        <p>© 2024 Estepona Design Studio. Powered by Gemini 2.5.</p>
      </footer>
    </div>
  );
};

export default App;
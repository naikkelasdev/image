import React, { useState } from 'react';
import { MOCK_REFERENCES } from '../constants';

export const GeneratePage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedModel, setSelectedModel] = useState('Naikkelas Image');
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);

  const models = [
    { id: 'Naikkelas Image', name: 'Naikkelas Image', desc: 'Standard Quality', disabled: false },
    { id: 'Naikkelas HD', name: 'Naikkelas HD', desc: 'High Detail', disabled: true }
  ];

  const maxReferences = selectedModel === 'Naikkelas HD' ? 14 : 5;

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
      <div className="max-w-8xl mx-auto h-full flex flex-col lg:flex-row gap-6 pb-24 md:pb-8">
        
        {/* Left Column */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Prompt Section */}
          <div className="bg-surface-dark rounded-2xl p-6 border border-border-dark shadow-xl shadow-black/20">
            <label className="block text-sm font-medium text-text-muted mb-3 flex items-center justify-between">
              <span>Enter Prompt</span>
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded border border-primary/20">Pro Mode</span>
            </label>
            <div className="relative">
              <textarea
                className="w-full h-32 bg-background-dark border border-border-dark rounded-xl p-4 text-white placeholder-text-muted/50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow resize-none text-lg leading-relaxed"
                placeholder="Describe the image you want to generate in detail... e.g., A futuristic cyberpunk street market at night, neon lights, rain on pavement, highly detailed, 8k resolution"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                <button className="p-2 hover:bg-surface-hover rounded-lg text-text-muted hover:text-white transition-colors" title="Add Negative Prompt">
                  <span className="material-symbols-outlined text-xl">remove_circle_outline</span>
                </button>
                <button className="p-2 hover:bg-surface-hover rounded-lg text-text-muted hover:text-white transition-colors" title="Use Prompt Template">
                  <span className="material-symbols-outlined text-xl">magic_button</span>
                </button>
              </div>
            </div>

            {/* AI Model Selector */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-text-muted mb-2">AI Model</label>
              <div className="relative">
                <button 
                  onClick={() => setIsModelDropdownOpen(!isModelDropdownOpen)}
                  className="w-full bg-background-dark border border-border-dark rounded-xl px-4 py-3 text-left flex items-center justify-between hover:border-gray-600 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">AI</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{selectedModel}</div>
                      <div className="text-[10px] text-text-muted">{models.find(m => m.id === selectedModel)?.desc}</div>
                    </div>
                  </div>
                  <span className={`material-icons-outlined text-text-muted group-hover:text-white transition-transform duration-200 ${isModelDropdownOpen ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
                
                {isModelDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-background-dark border border-border-dark rounded-xl shadow-xl overflow-hidden z-20">
                    {models.map((model) => (
                      <div 
                        key={model.id}
                        onClick={() => {
                          if (!model.disabled) {
                            setSelectedModel(model.id);
                            setIsModelDropdownOpen(false);
                          }
                        }}
                        className={`px-4 py-3 flex items-center justify-between group ${model.disabled ? 'cursor-not-allowed opacity-60 bg-surface-darker' : 'cursor-pointer hover:bg-surface-hover'}`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                             <div className={`text-sm font-medium transition-colors ${!model.disabled ? 'text-white group-hover:text-primary' : 'text-text-muted'}`}>{model.name}</div>
                             {model.disabled && <span className="text-[9px] uppercase font-bold tracking-wider bg-white/10 text-text-muted px-1.5 py-0.5 rounded">Coming Soon</span>}
                          </div>
                          <div className="text-[10px] text-text-muted">{model.desc}</div>
                        </div>
                        {selectedModel === model.id && (
                          <span className="material-icons-outlined text-primary text-sm">check</span>
                        )}
                        {model.disabled && selectedModel !== model.id && (
                           <span className="material-icons-outlined text-text-muted text-sm">lock</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs text-text-muted flex items-center gap-2">
                <span className="material-symbols-outlined text-base">info</span>
                Be specific about style, lighting, and composition.
              </div>
            </div>
          </div>

          {/* Reference Images Section */}
          <div className="flex-1 bg-surface-dark rounded-2xl p-6 border border-border-dark shadow-xl shadow-black/20 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">collections_bookmark</span>
                  Reference Images
                </h3>
                <p className="text-text-muted text-xs mt-1">Upload 5-{maxReferences} images to influence style and composition.</p>
              </div>
              <div className="bg-surface-hover text-text-muted text-xs font-medium px-3 py-1.5 rounded-full border border-border-dark">
                {MOCK_REFERENCES.length} / {maxReferences} Selected
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-y-auto pr-2 custom-scrollbar flex-1 min-h-[200px]">
              <div className="aspect-[3/4] rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer group bg-background-dark/50 hover:bg-surface-hover/50 border-dashed border-2 border-border-dark hover:border-primary">
                <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <span className="material-icons-outlined text-2xl text-text-muted group-hover:text-primary transition-colors">add_photo_alternate</span>
                </div>
                <p className="text-text-muted text-xs text-center px-2">Drop images or <span className="text-primary group-hover:underline">browse</span></p>
              </div>
              
              {MOCK_REFERENCES.map((ref) => (
                <div key={ref.id} className={`aspect-[3/4] relative group rounded-xl overflow-hidden border border-border-dark bg-background-dark shadow-lg cursor-pointer ${ref.isMain ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface-dark' : ''}`}>
                  <img
                    alt="Reference"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${ref.isMain ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'}`}
                    src={ref.url}
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all z-10">
                    <button className="w-6 h-6 bg-rose-500 hover:bg-rose-600 rounded-full flex items-center justify-center text-white shadow-md">
                      <span className="material-symbols-outlined text-[14px]">close</span>
                    </button>
                  </div>
                  {ref.isMain && (
                     <div className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">Main</div>
                  )}
                  {!ref.isMain && (
                    <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-all">
                       <span className="text-[10px] text-white/90 font-medium uppercase tracking-wider">Style Ref</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Settings) & Generate Button */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <div className="flex flex-col gap-6 lg:sticky lg:top-6">
            <div className="bg-surface-dark rounded-2xl p-5 border border-border-dark shadow-xl shadow-black/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-white">Generation Settings</h3>
                <button className="text-text-muted hover:text-white transition-colors">
                  <span className="material-symbols-outlined">restart_alt</span>
                </button>
              </div>
              <div className="space-y-6">
                
                {/* Aspect Ratio */}
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-3">Aspect Ratio</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="aspect-square rounded-lg border border-primary bg-primary/10 flex flex-col items-center justify-center gap-1 transition-all">
                      <div className="w-6 h-6 border-2 border-primary rounded-sm"></div>
                      <span className="text-xs font-medium text-primary">1:1</span>
                    </button>
                    <button className="aspect-square rounded-lg border border-border-dark bg-background-dark hover:bg-surface-hover hover:border-gray-600 flex flex-col items-center justify-center gap-1 transition-all text-text-muted hover:text-white group">
                      <div className="w-8 h-5 border-2 border-current rounded-sm opacity-50 group-hover:opacity-100"></div>
                      <span className="text-xs font-medium">16:9</span>
                    </button>
                    <button className="aspect-square rounded-lg border border-border-dark bg-background-dark hover:bg-surface-hover hover:border-gray-600 flex flex-col items-center justify-center gap-1 transition-all text-text-muted hover:text-white group">
                      <div className="w-5 h-8 border-2 border-current rounded-sm opacity-50 group-hover:opacity-100"></div>
                      <span className="text-xs font-medium">9:16</span>
                    </button>
                  </div>
                </div>

                {/* Cost Indicator */}
                <div className="pt-4 border-t border-border-dark">
                  <div className="flex items-center justify-between text-xs text-text-muted mb-3">
                    <span>Cost per generation</span>
                    <span className="text-white font-medium flex items-center gap-1">
                      <span className="material-icons-outlined text-[14px] text-yellow-500">token</span>
                      4 Credits
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Generate Button - Static on mobile */}
            <div className="lg:static z-30">
              <button className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 px-4 md:py-4 md:px-8 rounded-xl md:rounded-2xl shadow-xl shadow-primary/25 transition-all transform hover:-translate-y-1 active:translate-y-0 active:scale-95 flex items-center justify-center space-x-2 md:space-x-3 group border border-primary/20 backdrop-blur-md">
                  <span className="material-icons-outlined text-xl md:text-2xl group-hover:animate-pulse">auto_awesome</span>
                  <span className="text-sm md:text-lg">Generate Image</span>
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
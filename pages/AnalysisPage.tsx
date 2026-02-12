import React, { useEffect, useState } from 'react';
import { ANALYSIS_MOCK } from '../constants';
import { AnalysisData } from '../types';

interface AnalysisPageProps {
  initialData?: AnalysisData | null;
  onClear?: () => void;
}

export const AnalysisPage: React.FC<AnalysisPageProps> = ({ initialData, onClear }) => {
  const [data, setData] = useState<AnalysisData>(ANALYSIS_MOCK);

  useEffect(() => {
    if (initialData) {
      setData(initialData);
    }
  }, [initialData]);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 lg:p-8">
      <div className="max-w-md md:max-w-5xl mx-auto flex flex-col gap-6 md:gap-8 pb-4 md:pb-20">
        
        {/* Source Analysis Panel */}
        <section className="glass-panel rounded-2xl p-4 md:p-6 relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent rounded-2xl pointer-events-none"></div>
          <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-start relative z-10">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-dashed border-border-dark bg-surface-darker group-hover:border-primary/50 transition-colors">
                <img
                  alt="Analyzed Source"
                  className="w-full h-full object-contain bg-black/40"
                  src={data.url || "https://lh3.googleusercontent.com/aida-public/AB6AXuAk0D-TCwsWPa-hUOcwc7peYL3mmejDG-tyPYqx2Btdhv5Hm8WBJYRQrPMYwCKBqbadpAkfboSGhRlRM2l0olfLOtcCbodW9PPT1i-ICkTVSp7HxCqL3gmJRXTbGdfVtWW78PB_xSOXp5o-XQpnVWVARP4fvlAFlNs-bGRSU1L-RC5807l4sJBD5Dxk9uKY-wISRHvvu-KbGdZwz6FvzF5XA1dr_WHvkx6tS0-j9TDZYb0MYQsiYnnv32xR6tA0NlHmyO3mriS3NB4i"}
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <button className="p-2 bg-black/60 backdrop-blur-md text-white border border-white/10 rounded-lg hover:bg-black/80 transition-colors" title="Full View">
                    <span className="material-symbols-outlined text-lg">zoom_in</span>
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/70 backdrop-blur-md rounded text-[10px] text-white font-mono border border-white/10">
                  PNG • 2.4MB
                </div>
              </div>
            </div>
            
            <div className="w-full space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <h2 className="text-sm md:text-lg font-semibold text-white flex items-center gap-2">
                  Source Analysis
                  <span className="material-symbols-outlined text-green-400 text-base md:text-lg">check_circle</span>
                </h2>
                <button 
                  onClick={onClear}
                  className="text-[10px] md:text-xs font-medium px-2 py-1 md:px-3 md:py-1.5 rounded bg-surface-darker border border-border-dark text-gray-400 hover:text-red-400 transition-all"
                >
                   Clear Data
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3">
                <div className="bg-surface-darker p-3 rounded-lg border border-border-dark">
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Dimensions</p>
                  <p className="text-xs md:text-sm font-mono text-white">{data.dimensions}</p>
                </div>
                <div className="bg-surface-darker p-3 rounded-lg border border-border-dark">
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Model Hash</p>
                  <p className="text-xs md:text-sm font-mono text-accent-purple truncate">{data.modelHash}</p>
                </div>
                <div className="bg-surface-darker p-3 rounded-lg border border-border-dark">
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Sampler</p>
                  <p className="text-xs md:text-sm font-mono text-white truncate">{data.sampler}</p>
                </div>
                <div className="bg-surface-darker p-3 rounded-lg border border-border-dark">
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Steps</p>
                  <p className="text-xs md:text-sm font-mono text-white">{data.steps}</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
                  <div>
                    <h4 className="text-xs md:text-sm font-medium text-white">Complete Metadata Found</h4>
                    <p className="text-[10px] md:text-xs text-gray-400 mt-0.5">Parameters extracted successfully from generation data.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Editor Section */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm md:text-lg font-semibold text-white">Smart Editor</h3>
            <div className="flex items-center gap-2 text-xs">
              <div className="flex bg-surface-darker rounded-lg p-0.5 border border-border-dark">
                <button className={`px-2 py-1 rounded-md ${data.structuredPrompt ? 'bg-surface-dark text-white' : 'text-gray-400'} shadow-sm text-[10px] md:text-xs font-medium`}>Visual</button>
                <button className="px-2 py-1 rounded-md text-gray-400 hover:text-white transition-colors text-[10px] md:text-xs font-medium">JSON</button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:grid md:grid-cols-2 md:gap-4">
            
            {/* Conditional Rendering: Structured Prompt Editor OR Raw Prompt Textarea */}
            {data.structuredPrompt ? (
              <div className="md:col-span-2 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Subject */}
                  <div className="md:col-span-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1.5 block">Subject</label>
                     <input 
                      type="text" 
                      defaultValue={data.structuredPrompt.subject} 
                      className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                     />
                  </div>

                  {/* Medium & Style */}
                  <div>
                     <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1.5 block">Medium</label>
                     <input 
                      type="text" 
                      defaultValue={data.structuredPrompt.medium} 
                      className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                     />
                  </div>
                  <div>
                     <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1.5 block">Style</label>
                     <input 
                      type="text" 
                      defaultValue={data.structuredPrompt.style} 
                      className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                     />
                  </div>

                  {/* Lighting & Composition */}
                  <div>
                     <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1.5 block">Lighting</label>
                     <input 
                      type="text" 
                      defaultValue={data.structuredPrompt.lighting} 
                      className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                     />
                  </div>
                  <div>
                     <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1.5 block">Composition</label>
                     <input 
                      type="text" 
                      defaultValue={data.structuredPrompt.composition} 
                      className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                     />
                  </div>
                </div>
                
                <div className="flex justify-end pt-2">
                   <button className="text-xs text-primary hover:text-white transition-colors flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">auto_fix_high</span> Optimize Prompts
                   </button>
                </div>
              </div>
            ) : (
              <details className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden shadow-sm group md:col-span-2" open>
                <summary className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-darker/50 transition-colors select-none">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="material-symbols-outlined text-primary text-lg">edit_note</span>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-0.5">Prompt</span>
                      <p className="text-xs text-gray-400 truncate font-mono">{data.prompt.substring(0, 40)}...</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-gray-500 chevron transition-transform duration-300 text-lg">expand_more</span>
                </summary>
                <div className="px-3 pb-3 pt-0 border-t border-border-dark/50 bg-surface-darker/20">
                  <div className="mt-2 relative">
                    <textarea
                      className="w-full bg-surface-darker border-none rounded-lg text-xs leading-relaxed text-gray-200 focus:ring-1 focus:ring-primary p-3 min-h-[80px] resize-none font-mono"
                      spellCheck={false}
                      defaultValue={data.prompt}
                      key={data.prompt}
                    />
                    <div className="flex justify-end mt-2">
                      <button className="text-[10px] text-primary hover:text-white transition-colors flex items-center gap-1">
                          <span className="material-symbols-outlined text-[10px]">content_copy</span> Copy
                      </button>
                    </div>
                  </div>
                </div>
              </details>
            )}

            <details className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden shadow-sm group md:col-span-2">
               <summary className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-darker/50 transition-colors select-none">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                   <span className="material-symbols-outlined text-red-400 text-lg">block</span>
                   <div className="flex-1 min-w-0 flex flex-col">
                     <span className="text-[10px] font-bold uppercase tracking-widest text-red-400 mb-0.5">Neg Prompt</span>
                     <p className="text-xs text-gray-400 truncate font-mono">{data.negativePrompt.substring(0, 40)}...</p>
                   </div>
                </div>
                <span className="material-symbols-outlined text-gray-500 chevron transition-transform duration-300 text-lg">expand_more</span>
              </summary>
              <div className="px-3 pb-3 pt-0 border-t border-border-dark/50 bg-red-500/5">
                <div className="mt-2 relative">
                  <textarea
                     className="w-full bg-surface-darker border-none rounded-lg text-xs leading-relaxed text-gray-300 focus:ring-1 focus:ring-red-500/50 p-3 min-h-[60px] resize-none font-mono"
                     spellCheck={false}
                     defaultValue={data.negativePrompt}
                     key={data.negativePrompt}
                  />
                </div>
              </div>
            </details>

            <details className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-darker/50 transition-colors select-none">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                     <span className="material-symbols-outlined text-gray-500 text-lg">casino</span>
                     <div className="flex-1 min-w-0 flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-0.5">Seed</span>
                        <p className="text-xs text-accent-purple font-mono truncate">{data.seed}</p>
                     </div>
                  </div>
                   <span className="material-symbols-outlined text-gray-500 chevron transition-transform duration-300 text-lg">expand_more</span>
                </summary>
                <div className="px-3 pb-3 pt-0 border-t border-border-dark/50 bg-surface-darker/20">
                   <div className="mt-2 flex items-center gap-2">
                     <input className="bg-surface-darker w-full border border-border-dark rounded-lg px-3 py-2 text-xs font-mono text-accent-purple focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all" type="text" defaultValue={data.seed} key={data.seed}/>
                     <button className="p-2 text-gray-500 hover:text-white rounded-lg hover:bg-surface-darker transition-colors" title="Randomize">
                       <span className="material-symbols-outlined text-lg">refresh</span>
                     </button>
                   </div>
                </div>
            </details>

            <details className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-darker/50 transition-colors select-none">
                   <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="material-symbols-outlined text-gray-500 text-lg">model_training</span>
                      <div className="flex-1 min-w-0 flex flex-col">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-0.5">Model</span>
                         <p className="text-xs text-white font-mono truncate">{data.model}</p>
                      </div>
                   </div>
                   <span className="material-symbols-outlined text-gray-500 chevron transition-transform duration-300 text-lg">expand_more</span>
                </summary>
                <div className="px-3 pb-3 pt-0 border-t border-border-dark/50 bg-surface-darker/20">
                   <div className="mt-2 relative">
                     <select className="w-full bg-surface-darker border border-border-dark rounded-lg px-3 py-2 text-xs text-white focus:ring-1 focus:ring-primary focus:border-primary/50 appearance-none pr-8 cursor-pointer" defaultValue={data.model} key={data.model}>
                       <option>Stable Diffusion XL 1.0</option>
                       <option>Stable Diffusion 1.5</option>
                       <option>Midjourney v5</option>
                       <option>Midjourney v6</option>
                     </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400">
                         <span className="material-symbols-outlined text-sm">expand_more</span>
                      </div>
                   </div>
                </div>
            </details>
             
            <details className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-darker/50 transition-colors select-none">
                   <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="material-symbols-outlined text-gray-500 text-lg">tune</span>
                      <div className="flex-1 min-w-0 flex flex-col">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-0.5">Guidance</span>
                         <p className="text-xs text-white font-mono truncate">{data.cfgScale}</p>
                      </div>
                   </div>
                   <span className="material-symbols-outlined text-gray-500 chevron transition-transform duration-300 text-lg">expand_more</span>
                </summary>
                <div className="px-3 pb-3 pt-0 border-t border-border-dark/50 bg-surface-darker/20">
                   <div className="mt-2 flex items-center gap-3">
                     <input className="flex-1 accent-primary h-1 bg-surface-darker rounded-lg appearance-none cursor-pointer" max="20" min="1" step="0.5" type="range" defaultValue={data.cfgScale} key={data.cfgScale}/>
                     <span className="bg-surface-darker border border-border-dark px-2 py-1 rounded text-xs font-mono w-10 text-center">{data.cfgScale}</span>
                   </div>
                </div>
            </details>

            <details className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden shadow-sm">
                <summary className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-darker/50 transition-colors select-none">
                   <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="material-symbols-outlined text-gray-500 text-lg">science</span>
                      <div className="flex-1 min-w-0 flex flex-col">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-0.5">Sampler</span>
                         <p className="text-xs text-white font-mono truncate">{data.sampler}</p>
                      </div>
                   </div>
                   <span className="material-symbols-outlined text-gray-500 chevron transition-transform duration-300 text-lg">expand_more</span>
                </summary>
                <div className="px-3 pb-3 pt-0 border-t border-border-dark/50 bg-surface-darker/20">
                   <div className="mt-2 relative">
                     <select className="w-full bg-surface-darker border border-border-dark rounded-lg px-3 py-2 text-xs text-white focus:ring-1 focus:ring-primary focus:border-primary/50 appearance-none pr-8 cursor-pointer" defaultValue={data.sampler} key={data.sampler}>
                       <option>DPM++ 2M Karras</option>
                       <option>Euler a</option>
                       <option>DDIM</option>
                     </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400">
                         <span className="material-symbols-outlined text-sm">expand_more</span>
                      </div>
                   </div>
                </div>
            </details>
          </div>
        </section>

        {/* Recent Extracts */}
        <div>
            <h3 className="text-xs font-semibold text-gray-400 mb-3">Recent Extracts</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-surface-dark p-2 rounded-lg border border-border-dark hover:border-primary/50 cursor-pointer transition-all group flex flex-col gap-2">
                    <div className="w-full aspect-video rounded-md bg-surface-darker overflow-hidden">
                        <img alt="Thumb" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSGIbplT0SUL__L8Vtu7nGooaIpk9x7nkoAohcjymljB98UrjEKuLVcBbYecSOxss3ph3nfaeFPSQiB39Lh-xm47gSwmx5i0yBAgAPmOxMVvTjdpgDnA5LjjDXrPC4owtMr3MbKq7KzbXaseeZFbmAiKZjod0OdxFFehDtXsOS2vwB0VlN2zifGzitmy7rL4PmsAFKLyzp_-YdHlvdPIbQ8WiMkWXj8WviMQyLRs6b22U2kIKkPJyUDDdJxqiGuu-EyAMuaP_Q_Oyk"/>
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-medium text-white truncate">Cyberpunk Warrior</p>
                        <p className="text-[9px] text-gray-500">SD 1.5</p>
                    </div>
                </div>
                <div className="bg-surface-dark p-2 rounded-lg border border-border-dark hover:border-primary/50 cursor-pointer transition-all group flex flex-col gap-2">
                    <div className="w-full aspect-video rounded-md bg-surface-darker overflow-hidden">
                        <img alt="Thumb" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9YysT3kaJCAzlvmEC8lf3QZyePwzDzeR2E7e2eeiK0g4ZRHjz91BdZwPkG31SlpTRxx28ygiOlKnAw1QlIbcRvP2p23BlEunGoKeWh2nGQQ_GX27G8qN7rdohqxNYs1JhMeUq9PrqEMu7JCuO22s-2kvtLElAIlZSgh2x_BRyldUBFc3W-_EVIXCt6TZzR23X5Mw5aFb8p_FnSEzaKiR781CPtCQONXhrrxfGSkrUF6ktVJqpLdhb_oAl-5R5ntaw9d_ZPJbGkAJQ"/>
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-medium text-white truncate">Abstract Fluid</p>
                        <p className="text-[9px] text-gray-500">Midjourney v5</p>
                    </div>
                </div>
                <div className="bg-surface-dark p-2 rounded-lg border border-border-dark hover:border-primary/50 cursor-pointer transition-all group flex flex-col gap-2">
                    <div className="w-full aspect-video rounded-md bg-surface-darker overflow-hidden">
                        <img alt="Thumb" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG91HjckGdD8Z73O0auRz-duVKIsM_P8mNdera_f2IUVqGa2veRZj84mrNbpS5xlwMuG5MZcT53XhRkAVmojYu9w6cHvMW3MuPZNgij5FbEyIRP9yc13FqDpTM7sjjXuKNcwBcagu6Y1SimXvmaAqMrtStfB69XP5XIr_AqHE32kP8gyexu9snXSnQqC8DCDYs574rDpxu_yveHvmyu3nUJyaVPqhfpq5uVTAjPk7hYRuZ1_D76UjLZJPIb1vAL_lFTqURsHlNyq6H"/>
                    </div>
                    <div className="min-w-0">
                         <p className="text-xs font-medium text-white truncate">Isometric Room</p>
                        <p className="text-[9px] text-gray-500">DALL-E 3</p>
                    </div>
                </div>
                <div className="bg-surface-dark p-2 rounded-lg border border-border-dark hover:border-primary/50 cursor-pointer transition-all group flex flex-col gap-2">
                    <div className="w-full aspect-video rounded-md bg-surface-darker overflow-hidden">
                        <img alt="Thumb" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTmOpJjAXDgpXuLQvpRCw9Zsu_UhDL8GbHPIVllb1aEuApfjy3-RcCNniBtNK5djOfNkF6TzP_8YfVBh_5eOexldFcBqyvXqPGtf8VbpV944w-iivcqzPfsoVaFrA1GFYp-Gb3jinOeypCb7E6KUPxL7FSF996dlL2YwsOz0_I2XeHX4tUhVpWUimSc-iKj3aumTfBh-7CkpOWWsE13LSLsHcYKFOGzgs1oi0gz8px_tBqxyeG5b1qMPakp787spfYptdjQ-T1n2FS"/>
                    </div>
                    <div className="min-w-0">
                         <p className="text-xs font-medium text-white truncate">Oil Painting</p>
                        <p className="text-[9px] text-gray-500">SDXL</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Floating Action Bar */}
        <div className="fixed bottom-[72px] left-0 right-0 px-4 pointer-events-none z-40 md:sticky md:bottom-0 md:bg-background-dark/80 md:backdrop-blur-xl md:border-t md:border-border-dark md:p-4 md:-mx-6 md:mt-4 md:pointer-events-auto">
           <div className="max-w-md mx-auto flex gap-3 pointer-events-auto md:max-w-none md:justify-end">
              <button className="flex-1 md:flex-none md:w-auto md:px-6 py-3 rounded-xl bg-surface-darker border border-border-dark text-white text-sm font-medium hover:bg-border-dark transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/50">
                 <span className="material-symbols-outlined text-lg">content_copy</span>
                 Copy
              </button>
              <button className="flex-[2] md:flex-none md:w-auto md:px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/50">
                 <span className="material-symbols-outlined text-lg">auto_fix_high</span>
                 Generate
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};
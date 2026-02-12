import React from 'react';

export const GenerationResultPage: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto pb-24 md:pb-0 custom-scrollbar bg-background-dark">
      <div className="w-full md:max-w-6xl mx-auto p-4 md:p-6 lg:p-8 flex flex-col gap-6 h-full">
        
        {/* Main Image Display Area */}
        <div className="flex-1 flex flex-col gap-8">
          <div className="flex-1 flex flex-col gap-6 items-center justify-center relative min-h-[400px] md:min-h-[500px]">
            
            {/* Image Card */}
            <div className="relative group w-full max-w-md md:max-w-4xl rounded-2xl overflow-hidden border border-border-dark bg-surface-dark shadow-2xl shadow-black/50 aspect-[4/5] md:aspect-video ring-1 ring-white/5">
              <img 
                alt="Generated Result Main" 
                className="w-full h-full object-cover md:object-contain bg-black/50" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaP9kQ2alLqmBTWtcMNzRX6ST4WThWy5EJ7uhGzz-TU3a-P19Emf8sn2CfeEWvpVoTF0gMuoQf59FZz06sI1Pb0NPKtrYyyeX0-bIqKY44R4YupQF8xBvyKJnjKBCWlRDIGe_f9zyFqmITAxth3LfnTLFWVrfjJiywSKcyAUO_2EZLVwNaJJkV9BJDlrglreXTHWnjuokk8CtUyJHDOmiS8cnw53imqZDf4kDJ2RQ8-CNt2_tEVRwanB8zSc2nmPvOyHHfQRBEQxGv"
              />
              <div className="absolute top-3 right-3 md:top-4 md:right-4 flex space-x-1.5 md:space-x-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-2 py-0.5 md:py-1 bg-black/60 backdrop-blur text-[10px] md:text-xs font-mono text-white rounded border border-white/10">1024x1024</span>
                <span className="px-2 py-0.5 md:py-1 bg-black/60 backdrop-blur text-[10px] md:text-xs font-mono text-white rounded border border-white/10">V6</span>
              </div>
            </div>

            {/* Floating Action Bar (Desktop style adapted for responsive) */}
            <div className="w-full md:w-auto overflow-x-auto md:overflow-visible no-scrollbar">
                <div className="flex items-center justify-between md:justify-center gap-2 md:gap-3 p-2 bg-surface-dark/90 backdrop-blur-xl border border-border-dark rounded-2xl shadow-xl shadow-black/20 md:-mt-6 z-10 min-w-max mx-auto">
                    <button className="flex flex-col items-center gap-1 p-2 md:p-3 rounded-xl hover:bg-surface-hover text-text-muted hover:text-white transition-all group w-14 md:w-20" title="Save Prompt">
                        <span className="material-symbols-outlined text-xl md:text-2xl group-hover:text-primary transition-colors">bookmark</span>
                        <span className="text-[9px] md:text-[10px] font-medium">Save</span>
                    </button>
                    <div className="w-px h-5 md:h-8 bg-border-dark"></div>
                    <button className="flex flex-col items-center gap-1 p-2 md:p-3 rounded-xl hover:bg-surface-hover text-text-muted hover:text-white transition-all group w-14 md:w-20" title="Share">
                        <span className="material-symbols-outlined text-xl md:text-2xl group-hover:text-primary transition-colors">share</span>
                        <span className="text-[9px] md:text-[10px] font-medium">Share</span>
                    </button>
                    <div className="w-px h-5 md:h-8 bg-border-dark"></div>
                    <button className="flex flex-col items-center gap-1 md:flex-row md:justify-center p-2 md:p-3 rounded-xl bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/25 transition-all w-16 md:w-32" title="Continue Editing">
                        <span className="material-symbols-outlined text-xl md:text-2xl">edit_note</span>
                        <span className="text-[9px] md:text-[10px] font-medium md:ml-1">Edit</span>
                    </button>
                    <div className="w-px h-5 md:h-8 bg-border-dark"></div>
                    <button className="flex flex-col items-center gap-1 p-2 md:p-3 rounded-xl hover:bg-surface-hover text-text-muted hover:text-white transition-all group w-14 md:w-20" title="Favorite">
                        <span className="material-symbols-outlined text-xl md:text-2xl group-hover:text-rose-500 transition-colors">favorite</span>
                        <span className="text-[9px] md:text-[10px] font-medium">Like</span>
                    </button>
                    <div className="w-px h-5 md:h-8 bg-border-dark"></div>
                    <button className="flex flex-col items-center gap-1 p-2 md:p-3 rounded-xl hover:bg-surface-hover text-text-muted hover:text-white transition-all group w-14 md:w-20" title="Download">
                        <span className="material-symbols-outlined text-xl md:text-2xl group-hover:text-primary transition-colors">download</span>
                        <span className="text-[9px] md:text-[10px] font-medium">Save Img</span>
                    </button>
                </div>
            </div>
          </div>

          {/* Controls & Info Section */}
          <div className="flex flex-col gap-4">
            
            {/* Prompt Input Area */}
            <div className="bg-surface-dark rounded-2xl p-4 border border-border-dark shadow-xl shadow-black/20 flex flex-col md:flex-row gap-4 items-start md:items-center">
              <div className="flex-1 w-full relative group">
                <div className="absolute top-3 left-3 md:inset-y-0 md:left-0 md:pl-3 flex items-start md:items-center pointer-events-none">
                  <span className="material-symbols-outlined text-text-muted group-focus-within:text-primary transition-colors">magic_button</span>
                </div>
                <textarea 
                  className="w-full bg-background-dark border border-border-dark rounded-xl py-3 pl-10 pr-10 md:pr-12 text-white placeholder-text-muted/50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm resize-none md:resize-y h-20 md:h-12 leading-relaxed md:leading-normal" 
                  placeholder="Enter your prompt here..."
                  defaultValue="A futuristic cyberpunk street market at night, neon lights, rain on pavement, highly detailed, 8k resolution"
                />
                <div className="absolute top-2 right-2 md:inset-y-0 md:right-0 md:pr-2 flex items-start md:items-center">
                  <button className="p-1 hover:bg-surface-hover rounded-lg text-text-muted hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-lg">tune</span>
                  </button>
                </div>
              </div>
              <button className="w-full md:w-auto bg-surface-hover hover:bg-border-dark text-white border border-border-dark font-medium py-3 px-6 rounded-xl transition-all flex items-center justify-center space-x-2 whitespace-nowrap active:scale-95">
                <span className="material-icons-outlined text-lg">autorenew</span>
                <span>Regenerate</span>
              </button>
            </div>

            {/* References Section */}
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Influences</span>
                    <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-md">3 Active</span>
                </div>
                <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {[
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuAplXsEfA9ZB74sigYaUefpL9BPs6wQcGh2esCgaAcdvBKbQxw3uMTcjImBOfgQOe5suJGy6x3fg1YtAWRPIcsV1Ie_9WVpG9NdvwmM6wv-wFzpaTTmxtl_hU-haWCJu7XdvTGuouZ60RdR6RvncHRSKE80S7UbSotoYtopnFCJTFfl3JhuL38NeU1b9gyfZ368DAwK5GGYulJ5S0_BeN2qrrZmPoF5zu4FnsTiNC7-MkK3v_05m1lCMzMxIOXq6qDs2d4dW4lI8jDM',
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuBKMMausIaSwD1u0IeP_5M1GTjbf2VEzL6jYN1cgkA3ZlGdsZTsuxwrLaJMFQMSpQTHVfT_mjBpFyQKdQdbHdD6acIaCRcCLkU0caIb9b0szamTJOa9rbZ9jRDq2fPKVI9TWslZNf2XmqAyPwUb_K-ArNtgiWHbpPBwkkGtf9EEjczzIxR23dTN9IEK5bc8kLqW_9W-ERnRKy6Gfl4z8emO6CLP6C9f_av5JjUAWJMoJt_Ir_sSS8ZN03mGSWam1imrvgYOohsLl5X-',
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuBba-y8K0FheycvH9rWpOqozxbBLVBxtdnTpQCNNMexVzL2NGNUEGCmz5Sceux6qAWRYjfEY_uZS9L6mhR-V8NwAwawS6sIHM_OhS6h93G16GvnYrB9mSDvmj6bN8qYHmJPe4V_jROdq3b_4cqoAnEq1L0fOsknwb-yLJtaFXG9zgjdjQBxCBG5eJ0b-UCWFT8BfPc-XVoGCWfYxEbLta3uaJrAHKQbfk1S9_XEMO7-Z27Jrb4DZN2LXvZFbRi7uJl-NvfFwk2exiq5'
                    ].map((url, idx) => (
                        <div key={idx} className="relative flex-shrink-0 group w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl overflow-hidden border border-border-dark cursor-pointer ring-offset-2 ring-offset-background-dark hover:ring-2 hover:ring-primary active:ring-2 active:ring-primary transition-all shadow-md">
                            <img alt={`Reference ${idx + 1}`} className="w-full h-full object-cover" src={url} />
                            <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center">
                                <span className="material-symbols-outlined text-white text-xs">visibility</span>
                            </div>
                        </div>
                    ))}
                    <button className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl border border-dashed border-border-dark bg-surface-dark hover:bg-surface-hover flex items-center justify-center text-text-muted hover:text-primary transition-colors hover:border-primary/50" title="Add Reference">
                        <span className="material-icons-outlined text-xl md:text-2xl">add</span>
                    </button>
                </div>
            </div>

            {/* Console/Logs Area */}
            <div className="w-full mt-2 p-3 md:p-4 rounded-xl md:rounded-2xl bg-surface-dark border border-border-dark text-[10px] md:text-xs font-mono text-gray-500 overflow-y-auto max-h-32 shadow-inner">
              <div className="flex flex-col space-y-1 md:space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500/70"></span>
                  <span>System initialized</span>
                  <span className="text-gray-700 ml-auto">10:42:01</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-500/70 material-symbols-outlined text-[10px] md:text-xs">info</span>
                  <span className="truncate">Model loaded: Stable Diffusion XL 1.0</span>
                  <span className="text-gray-700 ml-auto">10:42:05</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-500/70 material-symbols-outlined text-[10px] md:text-xs">info</span>
                  <span className="truncate">Sampler: DPM++ 2M Karras, Steps: 30, CFG: 7.0</span>
                  <span className="text-gray-700 ml-auto">10:42:05</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500/70 material-symbols-outlined text-[10px] md:text-xs">warning</span>
                  <span className="truncate">Using mixed precision (fp16) for inference</span>
                  <span className="text-gray-700 ml-auto">10:42:06</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <span className="text-green-500 material-symbols-outlined text-[10px] md:text-xs">check</span>
                  <span>Generation complete (3.4s)</span>
                  <span className="text-gray-700 ml-auto">10:42:09</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
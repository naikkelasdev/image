import React, { useState } from 'react';
import { INSPIRATION_IMAGES } from '../constants';
import { AnalysisData, InspirationItem } from '../types';

interface ReferencePageProps {
  onRecreate?: (data: AnalysisData) => void;
}

export const ReferencePage: React.FC<ReferencePageProps> = ({ onRecreate }) => {
  const [selectedImage, setSelectedImage] = useState<InspirationItem | null>(null);

  const handleImageClick = (img: InspirationItem) => {
    setSelectedImage(img);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleRecreateClick = () => {
    if (!selectedImage || !onRecreate) return;
    onRecreate(selectedImage.analysis);
  };

  return (
    <div className="flex-1 overflow-y-auto px-2 py-4 md:p-8 custom-scrollbar pb-4 md:pb-8 bg-background-dark w-full">
      {/* Search and Filters */}
      <div className="flex flex-col gap-4 mb-6">
        {/* Mobile Search */}
        <div className="md:hidden relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            <span className="material-symbols-rounded text-lg">search</span>
          </span>
          <input 
            className="w-full bg-card-dark border border-border-dark text-sm rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary outline-none text-white placeholder-gray-500" 
            placeholder="Search inspiration..." 
            type="text"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar -mx-2 px-2 md:mx-0 md:px-0">
          <button className="whitespace-nowrap px-4 py-1.5 rounded-full bg-primary text-white text-xs font-medium shadow-md shadow-primary/20 transition-transform active:scale-95">
            All
          </button>
          {['3D Render', 'Anime', 'Realistic', 'Architecture', 'Cyberpunk', 'Oil Painting'].map((tag) => (
            <button key={tag} className="whitespace-nowrap px-4 py-1.5 rounded-full bg-card-dark border border-border-dark text-text-muted hover:text-white hover:border-gray-600 active:text-primary text-xs font-medium transition-colors">
              {tag}
            </button>
          ))}
        </div>
      </div>
      
      {/* Grid */}
      <div className="masonry-grid pb-4">
        {INSPIRATION_IMAGES.map((img) => (
          <div key={img.id} className="masonry-item group relative rounded-xl overflow-hidden bg-card-dark border border-border-dark shadow-sm hover:shadow-lg hover:border-gray-700 transition-all duration-300 cursor-pointer" onClick={() => handleImageClick(img)}>
            <div className="relative w-full">
              <img alt={img.title} className="w-full h-auto object-cover" src={img.url}/>
              <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:opacity-0 opacity-100">
                <button className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/80" onClick={(e) => e.stopPropagation()}>
                  <span className="material-symbols-rounded text-base">content_copy</span>
                </button>
              </div>
            </div>
            <div className="p-3">
              <h3 className="font-semibold text-sm text-white truncate">{img.title}</h3>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[10px] text-text-muted bg-white/5 px-1.5 py-0.5 rounded border border-white/5">{img.model}</span>
                <div className="flex items-center gap-0.5 text-[10px] text-text-muted">
                  <span className="material-symbols-rounded text-xs">visibility</span>
                  {img.views}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Load More */}
      <div className="flex justify-center pb-8">
        <button className="px-6 py-2.5 rounded-xl border border-border-dark bg-card-dark text-text-muted hover:text-white hover:border-primary transition-colors text-sm font-medium">
          Load more
        </button>
      </div>

      {/* Modal Popup */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4">
          <div className="absolute inset-0 bg-background-dark/95 backdrop-blur-sm transition-opacity" onClick={closeModal}></div>
          <div className="relative w-full h-full md:w-full md:max-w-5xl md:h-[85vh] bg-surface-dark md:rounded-2xl shadow-2xl border border-border-dark flex flex-col md:flex-row overflow-hidden animate-[fadeIn_0.3s_ease-out]">
            {/* Image Side */}
            <div className="h-[40vh] md:h-full md:w-[60%] w-full relative bg-black flex items-center justify-center overflow-hidden group shrink-0">
              <button className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/70 transition-colors md:hidden" onClick={closeModal}>
                <span className="material-symbols-rounded text-xl">close</span>
              </button>
              <img alt={selectedImage.title} className="w-full h-full object-contain" src={selectedImage.url}/>
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-dark to-transparent opacity-80 pointer-events-none md:block hidden"></div>
              <div className="absolute bottom-4 right-4 flex items-center gap-2 md:bottom-6 md:left-6 md:right-auto">
                <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/60 transition-colors tooltip-trigger" title="Download">
                  <span className="material-symbols-rounded text-lg md:text-xl">download</span>
                </button>
                <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/60 transition-colors tooltip-trigger" title="Share">
                  <span className="material-symbols-rounded text-lg md:text-xl">share</span>
                </button>
              </div>
            </div>
            {/* Details Side */}
            <div className="flex-1 flex flex-col bg-card-dark h-full border-t md:border-t-0 md:border-l border-border-dark min-h-0">
              {/* Header */}
              <div className="flex-shrink-0 flex items-start justify-between p-5 border-b border-border-dark bg-card-dark z-10">
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-white mb-1">{selectedImage.title}</h2>
                  <div className="flex items-center gap-2 text-text-muted text-sm">
                    <div className="w-5 h-5 rounded-full overflow-hidden border border-border-dark">
                      <img alt="Creator" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaTs3qvyKCfEskQVPBAEYq8Cc0YVevXgw6e8A5n5OoLUI_swjN3HqZLNGfeAwWG3DOVXpYaLglQz-rTo9ujaXtCcyRigHMbbrHxLaG6moXbBQ11-tdLBm0ZUCjfzpCtBgPOIGEGy3lmqKTiDKJJEad-c-ybJz4_o6NMord5ZDSI4DFwYvUYGWSJpuNwDGxPiQfl3W1JsfIMUw14DbhJSxbPikz26A8GVQEM1eF35ERfEIOiXGZ6vYzV3pWofQhBYZXG-DMSvOsJfEv"/>
                    </div>
                    <span className="hover:text-white cursor-pointer transition-colors text-xs">@creator</span>
                  </div>
                </div>
                <button className="hidden md:flex w-8 h-8 rounded-full hover:bg-white/10 items-center justify-center text-text-muted hover:text-white transition-colors" onClick={closeModal}>
                  <span className="material-symbols-rounded text-xl">close</span>
                </button>
              </div>
              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-5 py-5 custom-scrollbar">
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">Prompt</h3>
                    <button className="text-xs text-primary hover:text-primary-hover font-medium flex items-center gap-1 transition-colors">
                      <span className="material-symbols-rounded text-[16px]">content_copy</span> Copy
                    </button>
                  </div>
                  <div className="bg-background-dark border border-border-dark rounded-xl p-3.5 text-gray-300 text-sm leading-relaxed font-mono shadow-inner select-text">
                    {selectedImage.analysis.prompt}
                  </div>
                </div>
                <div className="mb-2">
                  <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Negative Prompt</h3>
                  <div className="bg-background-dark border border-border-dark rounded-xl p-3 text-xs text-gray-500 font-mono select-text">
                    {selectedImage.analysis.negativePrompt}
                  </div>
                </div>
              </div>
              {/* Footer */}
              <div className="p-5 border-t border-border-dark bg-card-dark mt-auto flex-shrink-0 sticky bottom-0 z-10 safe-area-bottom">
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-3 px-4 rounded-xl border border-border-dark text-white font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2 group text-sm active:bg-white/10">
                    <span className="material-symbols-rounded text-lg group-hover:scale-110 transition-transform">favorite</span>
                    Save
                  </button>
                  <button onClick={handleRecreateClick} className="py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-purple-600 hover:from-primary-hover hover:to-purple-700 text-white font-medium shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 group text-sm active:scale-[0.98]">
                    <span className="material-symbols-rounded text-lg group-hover:rotate-180 transition-transform duration-500">sync</span>
                    Recreate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
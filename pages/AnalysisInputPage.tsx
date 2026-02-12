import React from 'react';
import { AnalysisData } from '../types';
import { ANALYSIS_MOCK } from '../constants';

interface AnalysisInputPageProps {
  onAnalyze: (data: AnalysisData) => void;
}

export const AnalysisInputPage: React.FC<AnalysisInputPageProps> = ({ onAnalyze }) => {
  const handleUploadClick = () => {
    // Simulate uploading and analyzing by setting the mock data
    onAnalyze(ANALYSIS_MOCK);
  };

  const handleRecentClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onAnalyze(ANALYSIS_MOCK);
  };

  const recentItems = [
    {
      id: 1,
      title: "Cyberpunk Warrior",
      model: "SD 1.5",
      time: "2h ago",
      desc: "Cyberpunk warrior in neon rain, futuristic city background, highly detailed armor...",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSGIbplT0SUL__L8Vtu7nGooaIpk9x7nkoAohcjymljB98UrjEKuLVcBbYecSOxss3ph3nfaeFPSQiB39Lh-xm47gSwmx5i0yBAgAPmOxMVvTjdpgDnA5LjjDXrPC4owtMr3MbKq7KzbXaseeZFbmAiKZjod0OdxFFehDtXsOS2vwB0VlN2zifGzitmy7rL4PmsAFKLyzp_-YdHlvdPIbQ8WiMkWXj8WviMQyLRs6b22U2kIKkPJyUDDdJxqiGuu-EyAMuaP_Q_Oyk"
    },
    {
      id: 2,
      title: "Abstract Fluid",
      model: "Midjourney v5",
      time: "5h ago",
      desc: "Abstract fluid art, swirling colors, viscous liquid, 8k render, macro photography...",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9YysT3kaJCAzlvmEC8lf3QZyePwzDzeR2E7e2eeiK0g4ZRHjz91BdZwPkG31SlpTRxx28ygiOlKnAw1QlIbcRvP2p23BlEunGoKeWh2nGQQ_GX27G8qN7rdohqxNYs1JhMeUq9PrqEMu7JCuO22s-2kvtLElAIlZSgh2x_BRyldUBFc3W-_EVIXCt6TZzR23X5Mw5aFb8p_FnSEzaKiR781CPtCQONXhrrxfGSkrUF6ktVJqpLdhb_oAl-5R5ntaw9d_ZPJbGkAJQ"
    },
    {
      id: 3,
      title: "Isometric Room",
      model: "DALL-E 3",
      time: "1d ago",
      desc: "Isometric cozy room, plants, books, cat sleeping, warm lighting, pastel colors...",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCG91HjckGdD8Z73O0auRz-duVKIsM_P8mNdera_f2IUVqGa2veRZj84mrNbpS5xlwMuG5MZcT53XhRkAVmojYu9w6cHvMW3MuPZNgij5FbEyIRP9yc13FqDpTM7sjjXuKNcwBcagu6Y1SimXvmaAqMrtStfB69XP5XIr_AqHE32kP8gyexu9snXSnQqC8DCDYs574rDpxu_yveHvmyu3nUJyaVPqhfpq5uVTAjPk7hYRuZ1_D76UjLZJPIb1vAL_lFTqURsHlNyq6H"
    },
    {
      id: 4,
      title: "Oil Painting",
      model: "SDXL",
      time: "2d ago",
      desc: "Classic oil painting style, portrait of a noblewoman, renaissance era, cracked paint texture...",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTmOpJjAXDgpXuLQvpRCw9Zsu_UhDL8GbHPIVllb1aEuApfjy3-RcCNniBtNK5djOfNkF6TzP_8YfVBh_5eOexldFcBqyvXqPGtf8VbpV944w-iivcqzPfsoVaFrA1GFYp-Gb3jinOeypCb7E6KUPxL7FSF996dlL2YwsOz0_I2XeHX4tUhVpWUimSc-iKj3aumTfBh-7CkpOWWsE13LSLsHcYKFOGzgs1oi0gz8px_tBqxyeG5b1qMPakp787spfYptdjQ-T1n2FS"
    }
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-background-dark">
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-12 flex flex-col items-center">
        
        {/* Upload Zone */}
        <div className="w-full max-w-4xl mb-12">
          <div 
            onClick={handleUploadClick}
            className="upload-zone w-full aspect-[21/9] min-h-[300px] border-2 border-dashed border-border-dark rounded-3xl flex flex-col items-center justify-center bg-surface-darker/50 cursor-pointer transition-all duration-300 group relative overflow-hidden hover:border-primary hover:bg-primary/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            <div className="relative z-10 flex flex-col items-center gap-6 text-center px-4">
              <div className="w-20 h-20 rounded-full bg-surface-dark border border-border-dark flex items-center justify-center shadow-2xl shadow-black/50 group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300">
                <span className="material-symbols-outlined text-4xl text-gray-400 group-hover:text-primary transition-colors">add_photo_alternate</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Add Image to Analysis</h2>
                <p className="text-gray-400 text-sm max-w-md mx-auto">Drag and drop your AI-generated image here (PNG, JPG, WebP) to instantly extract metadata, prompts, and seed information.</p>
              </div>
              <button className="px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-secondary transition-colors shadow-lg shadow-primary/20 flex items-center gap-2">
                <span className="material-symbols-outlined">upload</span>
                Select File
              </button>
            </div>
          </div>
        </div>

        {/* Recent Extractions */}
        <div className="w-full max-w-5xl">
          <div className="flex items-center justify-between mb-6 px-2">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-accent-purple">history</span>
              Recent Extractions
            </h3>
            <button className="text-xs text-gray-400 hover:text-white transition-colors">View All</button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {recentItems.map((item) => (
              <div key={item.id} onClick={handleRecentClick} className="recent-card group relative bg-surface-dark border border-border-dark rounded-2xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-1">
                <div className="aspect-square bg-surface-darker relative overflow-hidden">
                  <img alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={item.url} />
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center preview-overlay">
                    <p className="text-xs text-gray-200 line-clamp-4 font-mono leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="p-3 border-t border-border-dark bg-surface-dark">
                  <p className="text-sm font-medium text-white truncate">{item.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10px] text-gray-500 bg-surface-darker px-1.5 py-0.5 rounded border border-border-dark">{item.model}</span>
                    <span className="text-[10px] text-gray-600">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Placeholder for empty state style or 'New' */}
            <div className="recent-card group relative bg-surface-dark border border-border-dark rounded-2xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-1">
                <div className="aspect-square bg-surface-darker relative overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-surface-darker">
                <span className="material-symbols-outlined text-4xl text-gray-700 group-hover:text-primary/50 transition-colors">image</span>
                </div>
                </div>
                <div className="p-3 border-t border-border-dark bg-surface-dark">
                <p className="text-sm font-medium text-white truncate">Untitled Project</p>
                <div className="flex items-center justify-between mt-1">
                <span className="text-[10px] text-gray-500 bg-surface-darker px-1.5 py-0.5 rounded border border-border-dark">Unknown</span>
                <span className="text-[10px] text-gray-600">3d ago</span>
                </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
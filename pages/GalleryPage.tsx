import React from 'react';
import { MOCK_GALLERY_IMAGES } from '../constants';

export const GalleryPage: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar pb-4 md:pb-0">
      <div className="max-w-8xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="flex items-center gap-4 md:gap-5">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full p-1 bg-gradient-to-tr from-primary via-purple-500 to-rose-500 shrink-0">
                <img
                  alt="Alex Designer"
                  className="w-full h-full rounded-full object-cover border-4 border-background-dark"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo7KW_Pd5Pc78n70g4_TE9FfiVm_Hwclwvmxzl4e-jCfj3ioBOLR3Zh-4w_9TWCrPrDqN6E5iBSntLPE-NLRcIsI02_YUaG-5jN4yLzaNUVruaIBNJkf3lLNdm7-B7KteZddQASV6pO5XxsCzA1SZZIov8RNK19UZnf8n7UqGnPxYdOWmRro1p-mAA5-CXG2jPYWJz2PdYgfVUAlN0ydNnffCbJ0WPO7q_P3IYiCq3MEpgzlE5N6jVu9Pu45thK6PtML6ZZaOMz6yb"
                />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white">Alex Designer</h2>
                <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm text-text-muted mt-1">
                  <span className="flex items-center gap-1"><span className="text-white font-medium">1.2k</span> Gens</span>
                  <span className="w-1 h-1 rounded-full bg-border-dark"></span>
                  <span className="flex items-center gap-1"><span className="text-white font-medium">86</span> Favs</span>
                </div>
              </div>
            </div>
            <div className="flex items-center bg-surface-dark p-1 rounded-xl border border-border-dark overflow-x-auto no-scrollbar w-full md:w-auto">
              <button className="px-3 md:px-4 py-2 rounded-lg bg-surface-hover text-white text-xs md:text-sm font-medium shadow-sm transition-all whitespace-nowrap">All Images</button>
              <button className="px-3 md:px-4 py-2 rounded-lg text-text-muted hover:text-white text-xs md:text-sm font-medium hover:bg-surface-hover/50 transition-all whitespace-nowrap">Favorites</button>
              <button className="px-3 md:px-4 py-2 rounded-lg text-text-muted hover:text-white text-xs md:text-sm font-medium hover:bg-surface-hover/50 transition-all whitespace-nowrap">Folders</button>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-4">
            <div className="relative flex-1 max-w-full md:max-w-md">
              <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">search</span>
              <input className="w-full bg-surface-dark border border-border-dark rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-text-muted/60" placeholder="Search prompts..." type="text"/>
            </div>
            <div className="flex items-center gap-2 justify-end">
              <button className="flex-1 md:flex-none justify-center p-2.5 rounded-lg border border-border-dark text-text-muted hover:text-white hover:bg-surface-hover transition-colors flex items-center">
                <span className="material-icons-outlined text-[20px]">filter_list</span>
              </button>
              <button className="flex-1 md:flex-none justify-center p-2.5 rounded-lg border border-border-dark text-text-muted hover:text-white hover:bg-surface-hover transition-colors flex items-center">
                <span className="material-icons-outlined text-[20px]">sort</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4 sticky top-0 bg-background-dark/95 backdrop-blur py-2 z-10 md:static md:bg-transparent md:py-0">
            <h3 className="text-base md:text-lg font-semibold text-white">Today</h3>
            <span className="px-2 py-0.5 rounded text-[10px] md:text-xs font-medium bg-surface-dark border border-border-dark text-text-muted">{MOCK_GALLERY_IMAGES.length} Images</span>
            <div className="h-px bg-border-dark flex-1"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-6">
            {MOCK_GALLERY_IMAGES.map((image) => (
              <div key={image.id} className="group relative rounded-lg md:rounded-xl overflow-hidden bg-surface-dark border border-border-dark hover:border-primary/50 transition-all duration-300">
                <div className="aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden">
                  <img alt={image.prompt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={image.url} />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex flex-col justify-between p-4">
                  <div className="flex justify-end gap-2">
                    <button className={`p-2 bg-surface-dark/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors transform hover:scale-110 ${image.liked ? 'text-rose-500 hover:text-rose-500' : 'text-text-muted hover:text-primary'}`}>
                      <span className="material-symbols-outlined text-[18px] fill-current">favorite</span>
                    </button>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex gap-2">
                      <button className="p-2 bg-surface-dark/90 backdrop-blur-sm rounded-lg hover:bg-white hover:text-black text-text-muted transition-colors">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                      </button>
                      <button className="p-2 bg-surface-dark/90 backdrop-blur-sm rounded-lg hover:bg-white hover:text-black text-text-muted transition-colors">
                        <span className="material-symbols-outlined text-[18px]">info</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dummy Last Week Section */}
        <div className="mb-8">
           <div className="flex items-center gap-3 mb-4 sticky top-0 bg-background-dark/95 backdrop-blur py-2 z-10 md:static md:bg-transparent md:py-0">
            <h3 className="text-base md:text-lg font-semibold text-white">Last Week</h3>
            <span className="px-2 py-0.5 rounded text-[10px] md:text-xs font-medium bg-surface-dark border border-border-dark text-text-muted">4 Images</span>
            <div className="h-px bg-border-dark flex-1"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-6">
               <div className="group relative rounded-lg md:rounded-xl overflow-hidden bg-surface-dark border border-border-dark hover:border-primary/50 transition-all duration-300">
                <div className="aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden">
                  <img alt="Fluid Art" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdg_MSbFfrQ_hDtbfxiOvI1lB0rWDPNF75OPGQfyTfuOAUuYGgfc1FNoFDJdGZA7NKXYYkT4yOLRMKKEbq3XEMsHS66bUGpEIFSQY-7s8ly3KwTepT0KyLYvNQRcprbbj1CueCxKDJ9WzEaRE4bs9rKzzbPggTMIVTUgiB4TGo5ipexyKL0ye06KvoyEBMkcTFaMzcqoHDzO81ECsNrg4JPsxlsjreIvaPrOEXOotrEqr-w1f55ckPbfMugcHU5YoEflrZVrilWlHF" />
                </div>
              </div>
              <div className="group relative rounded-lg md:rounded-xl overflow-hidden bg-surface-dark border border-border-dark hover:border-primary/50 transition-all duration-300">
                <div className="aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden">
                  <img alt="Painting" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC2mRtKLv_DtLLGzboiVaSS9CkA7zJJDXmVsX7SPgsbZIxD9Xg7MTNaxTakjEh1JyXdwmfRMP0E-nHYVb-Ft7TYFQpE1GamjVZ0_IzvgmCZInZyzWtXgxT7cmLvhklGVVfssZQ534evzTonvWCMNa1Yp-Ks4ePPdkyIwRZligT0rFPH4wWWxKqC5-00tFY6D94J0ygdiThslqaBeAOslOj5BRYcRkZSkHKEMjFF_g5yT5Xx1xe8Feoz_B9xkU8lEU1EJEcJzCPtw2j" />
                </div>
              </div>
              <div className="group relative rounded-lg md:rounded-xl overflow-hidden bg-surface-dark border border-border-dark hover:border-primary/50 transition-all duration-300">
                <div className="aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden">
                  <img alt="Abstract Neon" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBi4hYjmnzZhs3BQZGUf41YOSUwwJA_aFrAA9apDFu-anwtOpExP7YTKIA3SmezRtHOWeoVCUy1lEa5xOvt6-ocipuUmgWBQdWGL2_2l3y45arRMZqiwHgAacVnEtkXzm-hlSO0L4M9pYD84Ee1IvTstrFnV-Cj5mSVpVV_9j6BMI031SBKTrH0vDXjFiYdwF8cDM6-_Ti-HY5Z87DLww_TYLYiirMWYuZ1N71yQ_LG0h0b-Wr8e2AxrugOImQnCql6zFLFqybQyUz7" />
                </div>
              </div>
              <div className="group relative rounded-lg md:rounded-xl overflow-hidden bg-surface-dark border border-border-dark hover:border-primary/50 transition-all duration-300">
                <div className="aspect-[3/4] md:aspect-[4/5] w-full overflow-hidden">
                  <img alt="Geometric Pattern" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUsCwCAnOIE6cF8KRo5rFTeiJhKhQEYn0xqBxSIm6ESsm6tIBOTKRL7fnbO7-VBP29f4erHDA7x-odj-TTMx9_bcTsIXcDp0MmGnicKNiGSn_zQbbilLJmtLd8KzvOMLrEqolau_8-omECrN8KoojM8_bqzArJfBBTRyiXgX2aqTtfr7yHRgxZvwgk-4bWyMd-DILehGCmu3WlCGES8-4AAdH0WDA0yZrss10XDSVhS2Fxa5A1sIAlbb4kcKSrZD9uyvroRn2tScaJ" />
                </div>
              </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center pb-8">
          <button className="px-6 py-3 rounded-xl border border-border-dark bg-surface-dark hover:bg-surface-hover text-text-muted hover:text-white transition-all text-sm font-medium flex items-center gap-2">
            <span className="material-icons-outlined text-lg">autorenew</span>
            Load More Generations
          </button>
        </div>
      </div>
    </div>
  );
};
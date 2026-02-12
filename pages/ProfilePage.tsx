import React from 'react';

export const ProfilePage: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto flex flex-col gap-4 md:gap-6">
        
        {/* Profile Card */}
        <div className="bg-surface-dark rounded-2xl p-6 md:p-8 border border-border-dark shadow-xl shadow-black/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full p-1 bg-gradient-to-br from-primary to-purple-600 shadow-lg shadow-primary/20">
                <img alt="Alex Designer" className="w-full h-full rounded-full object-cover border-4 border-surface-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo7KW_Pd5Pc78n70g4_TE9FfiVm_Hwclwvmxzl4e-jCfj3ioBOLR3Zh-4w_9TWCrPrDqN6E5iBSntLPE-NLRcIsI02_YUaG-5jN4yLzaNUVruaIBNJkf3lLNdm7-B7KteZddQASV6pO5XxsCzA1SZZIov8RNK19UZnf8n7UqGnPxYdOWmRro1p-mAA5-CXG2jPYWJz2PdYgfVUAlN0ydNnffCbJ0WPO7q_P3IYiCq3MEpgzlE5N6jVu9Pu45thK6PtML6ZZaOMz6yb"/>
              </div>
              <div className="absolute bottom-1 right-1 bg-surface-dark p-1 rounded-full">
                <div className="bg-emerald-500 w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-surface-dark"></div>
              </div>
            </div>
            <div className="w-full mb-6">
              <div className="flex flex-col items-center gap-2 mb-2">
                <h2 className="text-2xl md:text-3xl font-bold text-white">Alex Designer</h2>
                <span className="px-3 py-1 bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-bold rounded-full shadow-lg shadow-primary/20 uppercase tracking-wider">Pro Member</span>
              </div>
              <p className="text-text-muted text-sm md:text-lg">alex.designer@example.com</p>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full">
              <button className="bg-surface-hover hover:bg-border-dark text-white font-medium py-3 px-4 rounded-xl border border-border-dark transition-all flex items-center justify-center gap-2">
                <span className="material-icons-outlined text-sm">edit</span>
                <span className="text-sm">Edit</span>
              </button>
              <button className="bg-surface-hover hover:bg-border-dark text-white font-medium py-3 px-4 rounded-xl border border-border-dark transition-all flex items-center justify-center gap-2">
                <span className="material-icons-outlined text-sm">share</span>
                <span className="text-sm">Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-surface-dark rounded-2xl p-6 md:p-8 border border-border-dark shadow-xl shadow-black/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
          <div className="flex flex-row items-center justify-between gap-4 relative z-10">
            <div className="flex flex-col">
              <h3 className="text-sm font-medium text-text-muted mb-0.5">Current Balance</h3>
              <div className="flex items-baseline gap-1.5">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-300 tracking-tight">1,240</h2>
                <span className="text-gray-400 text-sm font-medium">Credits</span>
              </div>
            </div>
            <button className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-2.5 px-6 rounded-xl shadow-lg shadow-primary/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group whitespace-nowrap">
              <span className="material-icons-outlined text-lg group-hover:animate-pulse">bolt</span>
              Top Up
            </button>
          </div>
        </div>

        {/* Settings Links */}
        <div className="bg-surface-dark rounded-2xl border border-border-dark shadow-xl shadow-black/20">
          <div className="p-5 md:p-6 border-b border-border-dark">
            <h3 className="text-lg font-bold text-white">Account Settings</h3>
            <p className="text-sm text-text-muted mt-1">Manage your preferences</p>
          </div>
          <div className="p-2">
            <button className="w-full flex items-center justify-between p-4 rounded-xl text-text-main hover:bg-surface-hover transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-surface-hover rounded-lg text-text-muted group-hover:text-primary transition-colors">
                  <span className="material-icons-outlined text-xl">manage_accounts</span>
                </div>
                <span className="font-medium">Profile Details</span>
              </div>
              <span className="material-icons-outlined text-text-muted text-sm">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl text-text-main hover:bg-surface-hover transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-surface-hover rounded-lg text-text-muted group-hover:text-primary transition-colors">
                  <span className="material-icons-outlined text-xl">lock</span>
                </div>
                <span className="font-medium">Security</span>
              </div>
              <span className="material-icons-outlined text-text-muted text-sm">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl text-text-main hover:bg-surface-hover transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-surface-hover rounded-lg text-text-muted group-hover:text-primary transition-colors">
                  <span className="material-icons-outlined text-xl">credit_card</span>
                </div>
                <span className="font-medium">Billing Methods</span>
              </div>
              <span className="material-icons-outlined text-text-muted text-sm">chevron_right</span>
            </button>
            <div className="h-px bg-border-dark my-2 mx-4"></div>
            <button className="w-full flex items-center justify-between p-4 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-500/10 rounded-lg">
                  <span className="material-icons-outlined transition-colors">logout</span>
                </div>
                <span className="font-medium">Log Out</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
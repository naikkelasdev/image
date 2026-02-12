import React from 'react';
import { PageView } from '../types';

interface SidebarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
  const getLinkClass = (page: PageView) => {
    const isActive = currentPage === page;
    return `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
      isActive
        ? 'bg-primary/10 text-primary border border-primary/20'
        : 'text-text-muted hover:text-white hover:bg-surface-hover'
    }`;
  };

  return (
    <aside className="w-64 bg-surface-dark border-r border-border-dark flex flex-col h-screen fixed left-0 top-0 z-20 hidden md:flex">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <span className="material-icons-outlined text-white text-xl">auto_awesome</span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Naikkelas</h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        <div className={getLinkClass('generate')} onClick={() => onNavigate('generate')}>
          <span className="material-icons-outlined">smart_toy</span>
          <span className="font-medium">Text to Image</span>
        </div>
        
        <div className={getLinkClass('gallery')} onClick={() => onNavigate('gallery')}>
          <span className="material-icons-outlined">collections</span>
          <span className="font-medium">Gallery</span>
        </div>

        <div className={getLinkClass('references')} onClick={() => onNavigate('references')}>
           <span className="material-icons-outlined">emoji_objects</span>
           <span className="font-medium">Inspire</span>
        </div>

        <div className={getLinkClass('analysis')} onClick={() => onNavigate('analysis')}>
           <span className="material-icons-outlined">data_object</span>
           <span className="font-medium">Image Analysis</span>
        </div>
      </nav>

      <div className="p-4 mt-auto space-y-2">
        <div 
          className={getLinkClass('profile')}
          onClick={() => onNavigate('profile')}
        >
          <span className="material-icons-outlined">settings</span>
          <span className="font-medium">Settings</span>
        </div>

        <div className="bg-gradient-to-br from-primary to-indigo-700 rounded-xl p-4 flex items-center space-x-3 cursor-pointer hover:shadow-xl hover:shadow-primary/20 transition-all">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            <span className="material-icons-outlined text-white">bolt</span>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Upgrade to Pro</h3>
            <p className="text-indigo-100 text-xs opacity-80">Unlock all features</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
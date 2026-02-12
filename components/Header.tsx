import React from 'react';
import { PageView } from '../types';

interface HeaderProps {
  title: string;
  onNavigate?: (page: PageView) => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onNavigate }) => {
  return (
    <header className="h-20 px-4 lg:px-8 flex items-center justify-between border-b border-border-dark bg-surface-dark/80 backdrop-blur-xl sticky top-0 z-10">
      <div className="flex flex-col justify-center">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">{title}</h2>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2.5 rounded-full text-text-muted hover:text-white hover:bg-surface-hover transition-colors hidden sm:block">
          <span className="material-icons-outlined">mail</span>
        </button>
        <button className="p-2.5 rounded-full text-text-muted hover:text-white hover:bg-surface-hover transition-colors relative">
          <span className="material-icons-outlined">notifications</span>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-surface-dark"></span>
        </button>
        <div 
          onClick={() => onNavigate && onNavigate('profile')}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 p-[2px] cursor-pointer hover:scale-105 transition-transform"
        >
          <img
            alt="User Profile"
            className="rounded-full border-2 border-surface-dark w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo7KW_Pd5Pc78n70g4_TE9FfiVm_Hwclwvmxzl4e-jCfj3ioBOLR3Zh-4w_9TWCrPrDqN6E5iBSntLPE-NLRcIsI02_YUaG-5jN4yLzaNUVruaIBNJkf3lLNdm7-B7KteZddQASV6pO5XxsCzA1SZZIov8RNK19UZnf8n7UqGnPxYdOWmRro1p-mAA5-CXG2jPYWJz2PdYgfVUAlN0ydNnffCbJ0WPO7q_P3IYiCq3MEpgzlE5N6jVu9Pu45thK6PtML6ZZaOMz6yb"
          />
        </div>
      </div>
    </header>
  );
};
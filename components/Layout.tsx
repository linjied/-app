
import React from 'react';
import { ViewType } from '../types';

interface LayoutProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activeView, setActiveView, children }) => {
  const navItems = [
    { id: 'dashboard', label: '首页', icon: '🏠' },
    { id: 'feed', label: '动态', icon: '📱' },
    { id: 'safety', label: '紧急', icon: '🆘' },
    { id: 'profile', label: '我的', icon: '👤' },
  ];

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-xl relative">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">活着吗</h1>
        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
          <span className="text-xs">🔔</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 px-4 pt-4 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t flex justify-around py-3 z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id as ViewType)}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeView === item.id ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;

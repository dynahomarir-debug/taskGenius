
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 p-6 fixed h-full">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <i className="fas fa-check-double text-lg"></i>
          </div>
          <h1 className="font-bold text-xl text-slate-800 tracking-tight">TaskGenius</h1>
        </div>
        
        <nav className="flex-1 space-y-2">
          <button className="w-full text-left px-4 py-2 rounded-lg bg-indigo-50 text-indigo-700 font-medium flex items-center gap-3 transition-all">
            <i className="fas fa-tasks"></i> My Tasks
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center gap-3 transition-all">
            <i className="fas fa-calendar-alt"></i> Calendar
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center gap-3 transition-all">
            <i className="fas fa-chart-pie"></i> Productivity
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="p-4 bg-indigo-900 rounded-xl text-white">
            <p className="text-xs text-indigo-200 mb-1">AI Assistant Ready</p>
            <p className="text-sm font-medium">Break down complex tasks automatically.</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-10">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Workspace</h2>
            <p className="text-slate-500">Organize your goals efficiently</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-full shadow-sm transition-all">
              <i className="fas fa-bell"></i>
            </button>
            <img src="https://picsum.photos/40/40" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

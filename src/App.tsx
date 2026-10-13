import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col font-sans text-slate-800 antialiased">
      {/* Dark Navy Header */}
      <Header onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />

      {/* Main App Layout */}
      <div className="flex flex-1 relative">
        {/* Dark Navy Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          activeItem={activeMenu}
          onSelectSubmenu={(item) => {
            setActiveMenu(item);
          }}
        />

        {/* Content Area - standard desktop container fitting viewport without excessive spacing */}
        <main
          id="main-content"
          className="flex-1 px-4 sm:px-6 lg:px-7 py-3 sm:py-4 max-w-7xl 2xl:max-w-[1440px] mx-auto w-full transition-all duration-200"
        >
          {activeMenu === 'Dashboard' ? (
            <Dashboard />
          ) : (
            <div className="bg-white rounded-lg border border-slate-200 p-8 text-center space-y-3">
              <h2 className="text-xl font-bold text-slate-800">{activeMenu}</h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Estate Management System module for {activeMenu}.
              </p>
              <button
                type="button"
                onClick={() => setActiveMenu('Dashboard')}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

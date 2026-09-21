import React from 'react';
import { Home, ChevronRight } from 'lucide-react';

export const Breadcrumb: React.FC = () => {
  return (
    <nav
      id="dashboard-breadcrumb"
      aria-label="Breadcrumb"
      className="flex items-center text-xs text-slate-500 mb-3"
    >
      <ol className="flex items-center space-x-1.5">
        <li className="flex items-center">
          <a
            href="#dashboard"
            className="flex items-center text-slate-500 hover:text-blue-600 transition-colors"
          >
            <Home className="w-3.5 h-3.5 mr-1 text-slate-400" />
            <span className="font-medium">Home</span>
          </a>
        </li>
        <li className="flex items-center">
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 mx-0.5" />
          <span className="font-semibold text-slate-800">Dashboard</span>
        </li>
      </ol>
    </nav>
  );
};

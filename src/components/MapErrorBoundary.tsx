import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RotateCcw, AlertCircle } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class MapErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('MapErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReload = () => {
    this.setState({ hasError: false, error: undefined });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full min-h-[350px] bg-slate-50 border border-slate-200 rounded-lg p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-3 shadow-2xs">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-800 mb-1">
            Map View Loading Issue
          </h4>
          <p className="text-xs text-slate-500 max-w-xs mb-4">
            The spatial map encountered a sizing or rendering glitch. Click below to reload the Chittagong map view.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#162744] hover:bg-slate-900 text-white text-xs font-semibold rounded-md shadow-2xs transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reload Map</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

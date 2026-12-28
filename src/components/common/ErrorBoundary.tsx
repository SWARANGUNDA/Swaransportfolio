import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  fullPage?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Error captured cleanly without crashing the surrounding app
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      if (this.props.fullPage) {
        return (
          <div className="min-h-screen flex items-center justify-center bg-midnight text-txt-primary p-6">
            <div className="max-w-md w-full p-8 rounded-2xl bg-deepSlate border border-white/10 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h1 className="font-editorial text-2xl font-bold">Something went wrong</h1>
              <p className="text-sm text-txt-secondary">
                An unexpected error interrupted rendering. Reloading usually fixes it.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lime-brand text-midnight text-xs font-mono font-bold hover:bg-lime-hover transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
            </div>
          </div>
        );
      }

      return null;
    }

    return this.props.children;
  }
}

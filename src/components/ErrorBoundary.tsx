import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-red-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold text-red-700">Application Recovery</h2>
            <p className="text-sm text-slate-700">
              Something went wrong in this screen. If this is an emergency, dial{' '}
              <a href="tel:112" className="font-bold text-red-700 underline">
                112
              </a>{' '}
              or{' '}
              <a href="tel:108" className="font-bold text-red-700 underline">
                108
              </a>{' '}
              directly from your phone dialer.
            </p>
            <p className="text-xs font-mono text-slate-500 break-words bg-slate-50 p-3 rounded-lg border border-slate-200">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-4 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800"
            >
              Reload View
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

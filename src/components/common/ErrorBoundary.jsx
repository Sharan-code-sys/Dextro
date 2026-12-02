import { Component } from 'react';
import { Check, Copy, RefreshCw, RotateCcw } from 'lucide-react';
import { clearAllDextroStorage } from '../../utils/storage';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, copyStatus: 'idle' };
    this.copyTimer = null;
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error, copyStatus: 'idle' };
  }

  componentWillUnmount() {
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('DEXTRO ErrorBoundary caught an error:', error, info);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetDemo = () => {
    clearAllDextroStorage();
    window.location.assign('/login');
  };

  handleCopyError = async () => {
    const message = this.state.error?.message || 'Unknown error';
    const stack = this.state.error?.stack || '';
    const fullText = stack ? `${message}\n\n${stack}` : message;
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
    }
    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(fullText);
      this.setState({ copyStatus: 'copied' });
    } catch {
      this.setState({ copyStatus: 'error' });
    }
    this.copyTimer = window.setTimeout(() => {
      this.copyTimer = null;
      this.setState({ copyStatus: 'idle' });
    }, 2200);
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const message = this.state.error?.message || 'An unexpected rendering issue occurred.';
    const stack = import.meta.env.DEV ? this.state.error?.stack || '' : '';

    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#eef2ff] via-[#f8f7ff] to-[#f0fdfa] p-6 text-[#14194a]">
        <div className="w-full max-w-2xl rounded-[32px] border-2 border-indigo-200 bg-white p-6 text-center shadow-2xl sm:p-8">
          {/* Self-contained Dex helmet illustration so ErrorBoundary cannot cascade */}
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 shadow-lg">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <circle cx="32" cy="34" r="22" fill="#E0E7FF" stroke="#FACC15" strokeWidth="3" />
              <circle cx="24" cy="32" r="4" fill="#14194A" />
              <circle cx="40" cy="32" r="4" fill="#14194A" />
              <path d="M25 43C28 40 36 40 39 43" stroke="#14194A" strokeWidth="3" strokeLinecap="round" />
              <line x1="32" y1="12" x2="32" y2="5" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
              <circle cx="32" cy="5" r="3" fill="#14B8A6" />
            </svg>
          </div>

          <span className="mt-4 inline-block rounded-full bg-amber-100 px-3.5 py-1 font-heading text-xs font-extrabold text-amber-950">
            Recovery Shield Active
          </span>

          <h1 className="mt-3 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
            Oops, Dex got lost!
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Something went wrong while loading this screen. Try reloading or resetting saved demo data below.
          </p>

          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-left">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-heading text-xs font-extrabold uppercase tracking-wide text-rose-800">
                Error Details
              </span>
              <button
                type="button"
                onClick={this.handleCopyError}
                className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-rose-300 bg-white px-3 py-1 font-heading text-[11px] font-bold text-rose-900 hover:bg-rose-100"
              >
                {this.state.copyStatus === 'copied' ? (
                  <Check className="h-3.5 w-3.5 text-teal-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {this.state.copyStatus === 'copied'
                  ? 'Copied!'
                  : this.state.copyStatus === 'error'
                    ? 'Copy blocked'
                    : 'Copy error'}
              </button>
            </div>
            <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap break-words font-mono text-xs font-semibold leading-relaxed text-rose-950">
              {message}
              {stack ? `\n\n${stack}` : ''}
            </pre>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 font-heading text-xs font-extrabold text-white shadow-md hover:brightness-105"
            >
              <RefreshCw className="h-4 w-4" />
              Reload App
            </button>
            <button
              type="button"
              onClick={this.handleResetDemo}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-amber-300 bg-yellow-300 px-5 py-2.5 font-heading text-xs font-extrabold text-amber-950 shadow-sm hover:bg-yellow-200"
            >
              <RotateCcw className="h-4 w-4" />
              Reset demo data
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;

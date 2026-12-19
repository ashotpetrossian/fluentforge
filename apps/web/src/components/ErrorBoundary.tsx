import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  override state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected rendering error.' };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    /* Handled cleanly in fallback UI */
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="ff-auth-wrap">
          <div className="ff-card ff-stack" style={{ maxWidth: 520 }}>
            <span className="ff-kicker">FluentForge</span>
            <h1>Something went wrong</h1>
            <p className="ff-muted">{this.state.message}</p>
            <div>
              <button
                type="button"
                className="ff-btn ff-btn-primary"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                }}
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

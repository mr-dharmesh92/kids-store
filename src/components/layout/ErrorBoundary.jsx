import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("KidsNest ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-cream px-4">
          <div className="w-full max-w-md rounded-2xl border border-taupe bg-white p-8 text-center shadow-sm">
            <h1 className="text-3xl font-bold text-ink">
              Something went wrong
            </h1>
            <p className="mt-3 text-muted">
              We hit an unexpected error loading this view. Please reload the
              page to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-hover"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

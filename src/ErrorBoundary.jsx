import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Flothe Root ErrorBoundary caught an unhandled error:', error, errorInfo)
    this.setState({ errorInfo })
  }

  handleReload = () => {
    window.location.reload()
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#4A0414] p-6 sm:p-12 flex flex-col items-center justify-center font-sans">
          <div className="w-full max-w-xl bg-white/95 backdrop-blur-md rounded-3xl p-8 border border-[#4A0414]/15 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-3.5 h-3.5 rounded-full bg-[#EA4335] animate-ping" />
              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#4A0414]">
                Application Diagnostic Notice
              </h2>
            </div>
            <p className="text-sm text-[#4A0414]/85 mb-4 leading-relaxed font-normal">
              {this.state.error?.message || 'A runtime render exception occurred while rendering Flothe.'}
            </p>
            {this.state.errorInfo && (
              <details className="mb-6 text-xs bg-[#140D0B] text-white/90 p-4 rounded-xl overflow-auto max-h-48">
                <summary className="cursor-pointer font-mono font-medium text-white/70 mb-2">
                  View Component Stack
                </summary>
                <pre className="whitespace-pre-wrap font-mono text-[11px] text-white/75">
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-6 py-2.5 rounded-full bg-[#4A0414] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-[#68061C] transition-colors cursor-pointer"
              >
                Reload Application
              </button>
              <button
                type="button"
                onClick={this.handleReset}
                className="px-6 py-2.5 rounded-full bg-[#F4A5D8] text-[#140D0B] text-xs font-semibold uppercase tracking-wider hover:bg-[#f7b8e1] transition-colors cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

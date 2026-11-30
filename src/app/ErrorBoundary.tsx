import { Component, type ErrorInfo, type ReactNode } from 'react'
import { dictionaries } from '@/shared/i18n/dictionaries'
import { useLanguageStore } from '@/shared/hooks/useLanguage'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    const { errorBoundary } = dictionaries[useLanguageStore.getState().lang]

    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-2 p-6 text-center">
        <h1 className="text-xl font-bold">{errorBoundary.title}</h1>
        <p className="text-sm text-muted-foreground">{errorBoundary.desc}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-3 h-10 cursor-pointer rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground"
        >
          {errorBoundary.reload}
        </button>
      </div>
    )
  }
}

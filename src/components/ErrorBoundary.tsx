import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  onError?: () => void
}

/** If WebGL/3D fails for any reason, the page keeps working without the scene. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('3D scene disabled:', error)
    this.props.onError?.()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

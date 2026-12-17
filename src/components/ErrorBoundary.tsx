import { Component, type ErrorInfo } from 'react';
import type { ErrorBoundaryProps, ErrorBoundaryState } from '../types';
import './ErrorBoundary.css';

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };
  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(' Uncought error:', error, errorInfo);
  }
  public render() {
    if (this.state.hasError) {
      return (
        <div className="errorContent">
          <h1>Что-то пошло не так...</h1>
          <p>Попробуйте обновить страницу</p>
          <button onClick={() => window.location.reload()}>Обновить страницу</button>
        </div>
      );
    }

    return this.props.children;
  }
}

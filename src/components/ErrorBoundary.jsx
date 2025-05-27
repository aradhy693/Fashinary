// components/ErrorBoundary.jsx
'use client';
import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Error Boundary:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="p-4 bg-red-50 text-red-900 rounded-lg">
          <h2 className="font-bold">Something went wrong</h2>
          <p>{this.state.error.message}</p>
          <button 
            onClick={() => this.setState({ error: null })}
            className="mt-2 text-red-700 underline"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
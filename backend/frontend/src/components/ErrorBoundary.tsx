import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Rede de segurança (Concept: Limitations and Refinement - 1.4.6)
 * Se o backend Kotlin cair, o usuário vê a mensagem da Mimos da Ayla.
 */
class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl p-8 max-w-md text-center border border-pink-50">
            <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-4 tracking-tight">Experiência Mágica em Manutenção</h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              O Reino da <strong>Mimos da Ayla</strong> está sendo preparado para você! Estamos aprimorando nossos encantos e já voltamos.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-4 bg-pink-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-pink-200 hover:bg-pink-700 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Tentar Recarregar o Sonho
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

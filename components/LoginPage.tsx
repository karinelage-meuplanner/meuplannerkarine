
import React from 'react';
import { initGoogleAuth, mockLogin } from '../services/googleService';
import { User } from '../types';
import { Layout } from 'lucide-react';

interface Props {
  onLogin: (user: User) => void;
}

// Helper to safely check if env var exists
const hasClientId = () => {
    try {
        return typeof process !== 'undefined' && process.env && !!process.env.GOOGLE_CLIENT_ID;
    } catch {
        return false;
    }
};

export const LoginPage: React.FC<Props> = ({ onLogin }) => {
  
  const handleGoogleLogin = () => {
    // Verifica se há um client ID configurado (simulação vs real)
    if (!hasClientId()) {
        // Se não houver variável de ambiente, usa o mock para demonstração
        const user = mockLogin();
        // Simula um delay de rede
        setTimeout(() => onLogin(user), 800);
    } else {
        // Fluxo real
        const client = initGoogleAuth(onLogin);
        client?.requestAccessToken();
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FDFBF7] flex items-center justify-center paper-texture p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-stone-200 text-center relative overflow-hidden">
        {/* Decorative top bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-accent to-brand-home"></div>
        
        <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center text-accent">
                <Layout size={40} />
            </div>
        </div>

        <h1 className="font-serif text-3xl font-bold text-ink mb-2">Meu Planner</h1>
        <p className="text-stone-500 mb-8">Organize sua vida, finanças e família em um só lugar.</p>

        <div className="space-y-4">
            <button 
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 font-medium py-3 px-4 rounded-xl transition-all shadow-sm hover:shadow-md"
            >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                    />
                    <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                    />
                    <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z"
                        fill="#FBBC05"
                    />
                    <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                    />
                </svg>
                Entrar com Google
            </button>

            <div className="text-xs text-stone-400 mt-6">
                Ao entrar, o Planner solicitará acesso ao seu Calendário para sincronizar seus eventos.
            </div>
        </div>

        {/* Warning if running without proper setup */}
        {!hasClientId() && (
            <div className="mt-6 bg-yellow-50 text-yellow-800 text-xs p-2 rounded border border-yellow-100">
                <strong>Modo Demonstração:</strong> O login será simulado pois não há uma Chave de API configurada.
            </div>
        )}
      </div>
    </div>
  );
};
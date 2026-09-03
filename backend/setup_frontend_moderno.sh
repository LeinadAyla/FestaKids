#!/bin/bash

# Criar pasta do frontend se não existir
mkdir -p frontend
cd frontend

# Inicializar projeto Vite com React + TypeScript
echo "🚀 Iniciando projeto Vite..."
npm create vite@latest . -- --template react-ts

# Instalar dependências básicas
echo "📦 Instalando dependências..."
npm install
npm install -D tailwindcss postcss autoprefixer
npm install framer-motion lucide-react axios

# Inicializar Tailwind CSS
echo "🎨 Configurando Tailwind..."
npx tailwindcss init -p

# Configurar o tailwind.config.js
cat <<EOF > tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#FF69B4', // Rosa encantador
        'brand-secondary': '#87CEEB', // Azul céu
      }
    },
  },
  plugins: [],
}
EOF

# Configurar o CSS global
cat <<EOF > src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-pink-50 text-gray-800 font-sans;
}
EOF

# Criar o componente BudgetWizard.tsx
mkdir -p src/components
cat <<EOF > src/components/BudgetWizard.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Users, Palette, ArrowRight, Check } from 'lucide-react';
import axios from 'axios';

const THEMES = [
  { id: 'jardim', name: 'Jardim Encantado', color: 'bg-green-100', icon: '🌸' },
  { id: 'espaco', name: 'Aventura Espacial', color: 'bg-indigo-100', icon: '🚀' },
  { id: 'fundo-mar', name: 'Fundo do Mar', color: 'bg-blue-100', icon: '🧜‍♀️' },
];

export const BudgetWizard = () => {
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState('');
  const [guests, setGuests] = useState(20);
  const [backendData, setBackendData] = useState<any>(null);

  useEffect(() => {
    if (step === 3) {
      axios.get('http://localhost:8080/api/orcamentos/exemplo')
        .then(res => setBackendData(res.data))
        .catch(err => console.error("Erro ao buscar dados:", err));
    }
  }, [step]);

  const nextStep = () => setStep(prev => prev + 1);

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden mt-10 p-6 border-4 border-pink-200">
      <div className="flex justify-between mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className={\`h-2 flex-1 mx-1 rounded-full \${step >= i ? 'bg-brand-primary' : 'bg-gray-200'}\`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-brand-primary mb-4 flex items-center gap-2">
              <Palette className="w-6 h-6" /> Escolha o Tema
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {THEMES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={\`p-4 rounded-2xl flex items-center gap-4 border-2 transition-all \${theme === t.id ? 'border-brand-primary bg-pink-50' : 'border-gray-100 hover:border-pink-200'}\`}
                >
                  <span className="text-3xl">{t.icon}</span>
                  <span className="font-semibold">{t.name}</span>
                  {theme === t.id && <Check className="ml-auto text-brand-primary" />}
                </button>
              ))}
            </div>
            <button 
              disabled={!theme}
              onClick={nextStep}
              className="w-full mt-8 py-4 bg-brand-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              Próximo <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-brand-primary mb-4 flex items-center gap-2">
              <Users className="w-6 h-6" /> Quantos Convidados?
            </h2>
            <div className="py-10">
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="w-full h-3 bg-pink-100 rounded-lg appearance-none cursor-pointer accent-brand-primary"
              />
              <p className="text-5xl font-black text-center mt-6 text-brand-primary">
                {guests}
              </p>
              <p className="text-center text-gray-500 font-medium">amiguinhos convidados</p>
            </div>
            <button 
              onClick={nextStep}
              className="w-full mt-8 py-4 bg-brand-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2"
            >
              Ver Resumo <Sparkles className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-2xl font-bold text-brand-primary mb-4">Seu Sonho Quase Pronto!</h2>
            <div className="bg-pink-50 p-6 rounded-2xl border-2 border-dashed border-pink-200">
              <div className="flex justify-between mb-2">
                <span>Tema:</span>
                <span className="font-bold">{THEMES.find(t => t.id === theme)?.name}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Convidados:</span>
                <span className="font-bold">{guests}</span>
              </div>
              <div className="border-t border-pink-200 my-4 pt-4">
                <p className="text-sm text-gray-500 italic mb-2">Baseado no nosso pacote padrão:</p>
                {backendData ? (
                  <div className="text-brand-primary font-bold text-xl">
                    Estimativa: R$ {(backendData.total + (guests * 15)).toFixed(2)}
                  </div>
                ) : (
                  <div className="animate-pulse h-6 bg-pink-200 rounded w-1/2"></div>
                )}
              </div>
            </div>
            <button className="w-full mt-8 py-4 bg-green-500 text-white rounded-2xl font-bold shadow-lg hover:bg-green-600 transition-colors">
              Falar com a Ayla no WhatsApp
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
EOF

# Configurar o App.tsx
cat <<EOF > src/App.tsx
import { BudgetWizard } from './components/BudgetWizard'

function App() {
  return (
    <div className="min-h-screen py-10 px-4">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-black text-brand-primary drop-shadow-sm">
          Mimos da Ayla
        </h1>
        <p className="text-gray-600 font-medium">Personalizados que encantam</p>
      </header>
      
      <main>
        <BudgetWizard />
      </main>
      
      <footer className="mt-20 text-center text-gray-400 text-sm">
        © 2024 Mimos da Ayla - Festas Mágicas
      </footer>
    </div>
  )
}

export default App
EOF

echo "✨ Tudo pronto! Para rodar o frontend:"
echo "cd frontend && npm run dev"

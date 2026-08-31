import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  ArrowRight, 
  ChevronLeft, 
  CheckCircle2, 
  Send,
  Crown,
  Zap,
  Leaf,
  Skull,
  Rocket,
  Lollipop,
  Calendar,
  Sparkles
} from 'lucide-react';
import { WeatherWidget } from '../components/WeatherWidget';

// Importação das imagens dos temas
import princesasImg from '../assets/images/temas/princesas.jpg';
import heroisImg from '../assets/images/temas/herois.jpg';
import safariImg from '../assets/images/temas/safari.jpg';
import pirataImg from '../assets/images/temas/pirata.jpg';
import astronautaImg from '../assets/images/temas/astronauta.jpg';
import docesImg from '../assets/images/temas/doces.jpg';

interface OrcamentoBase {
  valorBase: number;
  valorPorConvidado: number;
}

interface Agendamento {
  id: number;
  data: string;
  tema: string;
  prestador: {
    nome: string;
  };
}

const THEMES = [
  { id: 'princesas', name: 'Princesas', icon: <Crown className="w-8 h-8" />, color: 'text-pink-500', imagem: princesasImg },
  { id: 'herois', name: 'Heróis', icon: <Zap className="w-8 h-8" />, color: 'text-blue-500', imagem: heroisImg },
  { id: 'safari', name: 'Safari', icon: <Leaf className="w-8 h-8" />, color: 'text-green-500', imagem: safariImg },
  { id: 'pirata', name: 'Pirata', icon: <Skull className="w-8 h-8" />, color: 'text-slate-400', imagem: pirataImg },
  { id: 'astronauta', name: 'Astronauta', icon: <Rocket className="w-8 h-8" />, color: 'text-indigo-500', imagem: astronautaImg },
  { id: 'doces', name: 'Doces', icon: <Lollipop className="w-8 h-8" />, color: 'text-yellow-500', imagem: docesImg },
];

const Home = () => {
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState('');
  const [guests, setGuests] = useState(20);
  const [backendData, setBackendData] = useState<OrcamentoBase | null>(null);
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/v1/agendamentos')
      .then(res => res.json())
      .then(data => setAgendamentos(data))
      .catch(err => console.error("Erro ao buscar agendamentos:", err));
  }, []);

  useEffect(() => {
    if (step === 3) {
      setLoading(true);
      fetch('/v1/orcamentos/exemplo')
        .then(res => res.json())
        .then(data => {
          setBackendData(data);
          setLoading(false);
        })
        .catch(() => {
          setBackendData({ valorBase: 150, valorPorConvidado: 25 });
          setLoading(false);
        });
    }
  }, [step]);

  const totalValue = backendData 
    ? (backendData.valorBase + (guests * backendData.valorPorConvidado)).toFixed(2)
    : "0.00";

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleWhatsApp = () => {
    const selectedTheme = THEMES.find(t => t.id === theme)?.name;
    const message = encodeURIComponent(
      `Olá Mimos da Ayla! Gostaria de um orçamento:\n\n` +
      `- Tema: ${selectedTheme}\n` +
      `- Convidados: ${guests}\n` +
      `- Valor Estimado: R$ ${totalValue}\n\n` +
      `Podemos conversar?`
    );
    window.open(`https://wa.me/5592981678442?text=${message}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-20">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Sparkles className="w-4 h-4" /> Planeje a Festa Perfeita
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
          Sua Celebração <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Começa Aqui</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Utilize nossa calculadora inteligente para estimar o investimento do seu próximo grande sonho.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="max-w-xl mx-auto mb-12 relative px-4">
        <div className="flex justify-between items-center relative z-10">
          {[1, 2, 3].map((i) => (
            <div 
              key={i}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold transition-all duration-500 border-2 ${
                step >= i 
                  ? 'bg-pink-600 border-pink-500 text-white shadow-[0_0_20px_rgba(219,39,119,0.4)]' 
                  : 'bg-slate-900 border-white/5 text-slate-500'
              }`}
            >
              {step > i ? <CheckCircle2 className="w-6 h-6" /> : i}
            </div>
          ))}
        </div>
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 z-0">
          <motion.div 
            className="h-full bg-pink-600 shadow-[0_0_15px_rgba(219,39,119,0.5)]"
            initial={{ width: '0%' }}
            animate={{ width: `${(step - 1) * 50}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Wizard Card */}
      <motion.div 
        layout
        className="max-w-2xl mx-auto glass-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-pink-600/10 blur-[100px] rounded-full pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="min-h-[400px]"
            >
              <div className="mb-10">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Escolha o Tema</h2>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Qual universo vamos criar para o seu pequeno?</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`group relative p-4 rounded-3xl flex items-center gap-4 border-2 transition-all duration-300 overflow-hidden ${
                      theme === t.id 
                        ? 'border-pink-500 bg-pink-500/10 shadow-lg shadow-pink-900/20' 
                        : 'border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 hover:border-pink-500/40 hover:bg-slate-50 dark:hover:bg-white/10'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 transition-transform group-hover:scale-110">
                      <img 
                      src={t.imagem} 
                      alt={t.name} 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="text-left">
                      <span className={`block text-lg font-bold ${theme === t.id ? 'text-slate-900 dark:text-white' : 'text-slate-800 dark:text-slate-300'}`}>
                        {t.name}
                      </span>
                      <span className="block text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-widest mt-1">
                        Exclusivo Mimos
                      </span>
                    </div>
                    {theme === t.id && (
                      <motion.div layoutId="check" className="ml-auto bg-pink-500 rounded-full p-1 text-white">
                        <CheckCircle2 className="w-5 h-5" />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="min-h-[400px] flex flex-col items-center justify-center"
            >
              <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold text-white mb-3">Quantidade de Convidados</h2>
                <p className="text-slate-400 font-medium">Ajuste para calcular o buffet e lembrancinhas.</p>
              </div>
              
              <div className="w-full max-w-md py-10">
                <div className="relative mb-16">
                  <input 
                    type="range" min="10" max="150" value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer accent-pink-500 hover:accent-pink-400 transition-all"
                  />
                  <div className="flex justify-between mt-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <span>10 Amigos</span>
                    <span>150 Amigos</span>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex flex-col items-center gap-2 px-12 py-8 bg-gradient-to-b from-white/10 to-transparent rounded-[3rem] border border-white/10 shadow-2xl">
                    <Users className="w-10 h-10 text-pink-500 mb-2" />
                    <span className="text-7xl font-black text-white tabular-nums tracking-tighter">
                      {guests}
                    </span>
                    <span className="text-xs font-bold text-pink-500/60 uppercase tracking-widest">Convidados</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="min-h-[400px]"
            >
              <div className="mb-10 text-center">
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Estimativa Pronta!</h2>
                <p className="text-slate-400 font-medium">Confira o resumo do investimento para seu evento.</p>
              </div>

              <div className="bg-white/5 rounded-[2rem] p-8 border border-white/10 space-y-6 mb-10">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400 font-semibold uppercase text-xs tracking-wider">Universo Escolhido</span>
                  <span className="font-bold text-white text-lg capitalize">{theme}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400 font-semibold uppercase text-xs tracking-wider">Lista de Convidados</span>
                  <span className="font-bold text-white text-lg">{guests} Pessoas</span>
                </div>
                <div className="flex flex-col gap-2 pt-4">
                  <span className="text-pink-500 font-black uppercase text-xs tracking-[0.2em]">Investimento Estimado</span>
                  {loading ? (
                    <div className="h-12 w-40 bg-white/5 animate-pulse rounded-2xl" />
                  ) : (
                    <div className="flex items-baseline gap-2">
                      <span className="text-slate-400 text-xl font-bold">R$</span>
                      <span className="text-5xl font-black text-white tracking-tighter">
                        {totalValue}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="mt-8 flex gap-4">
          {step > 1 && (
            <button 
              onClick={prevStep}
              className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 font-bold text-slate-300 hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          
          {step < 3 ? (
            <button 
              disabled={step === 1 && !theme}
              onClick={nextStep}
              className="flex-1 py-5 bg-pink-600 hover:bg-pink-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-pink-900/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-3 transform active:scale-[0.98]"
            >
              Continuar <ArrowRight className="w-6 h-6" />
            </button>
          ) : (
            <button 
              onClick={handleWhatsApp}
              className="flex-1 py-5 bg-green-600 hover:bg-green-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-green-900/40 transition-all flex items-center justify-center gap-3 transform active:scale-[0.98]"
            >
              <Send className="w-6 h-6" /> Reservar no WhatsApp
            </button>
          )}
        </div>
      </motion.div>

      {/* Agendamentos Section */}
      {step === 1 && agendamentos.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 max-w-2xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-pink-500/10 rounded-lg">
              <Calendar className="w-5 h-5 text-pink-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Próximos Sonhos Agendados</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agendamentos.map((ag) => (
              <div key={ag.id} className="group p-5 bg-white dark:bg-white/5 rounded-3xl border border-slate-200 dark:border-white/10 hover:border-pink-500/30 transition-all shadow-sm">
                <p className="text-xs font-black text-pink-500 uppercase tracking-widest mb-1">{ag.prestador.nome}</p>
                <p className="font-bold text-slate-900 dark:text-white mb-2">{ag.tema}</p>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(ag.data).toLocaleDateString('pt-BR')}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Widget de Previsão do Tempo (OpenWeather) */}
      <WeatherWidget />
    </div>
  );
};

export default Home;

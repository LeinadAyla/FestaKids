import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Leaf, CheckCircle2, Calendar, MessageSquare, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const JardimEncantado = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1530101128230-d7c51c4a15a2?w=1200" 
            className="w-full h-full object-cover opacity-40"
            alt="Jardim Encantado"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/60 to-slate-950" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Leaf className="w-4 h-4" /> Tema Exclusivo
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-4 tracking-tighter">
            Jardim <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">Encantado</span>
          </h1>
          <p className="text-slate-300 text-xl md:text-2xl font-medium max-w-2xl mx-auto">
            Onde a Natureza encontra a Magia ✨
          </p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-20">
        <Link 
          to="/temas" 
          className="inline-flex items-center gap-2 text-pink-500 font-bold text-sm mb-12 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Ver outros temas
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Coluna 1: Descrição e Detalhes */}
          <div className="space-y-12">
            <section>
              <p className="text-2xl text-slate-300 leading-relaxed font-medium italic border-l-4 border-green-500 pl-8">
                Um cenário lúdico repleto de flores, borboletas e encanto, desenhado para transformar a festa da sua pequena em um verdadeiro conto de fadas ao ar livre.
              </p>
            </section>

            <section className="bg-white/5 rounded-[2.5rem] p-10 border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-green-500" /> O que compõe este sonho
              </h2>
              <ul className="space-y-6">
                {[
                  'Painel redondo com guirlanda de flores naturais preservadas.',
                  'Kit de cilindros revestidos em veludo verde musgo e floral.',
                  'Miniatura de ponte de madeira e cercados de jardim.',
                  'Borboletas em 3D com efeito de movimento suave.',
                  'Iluminação cênica com fios de fada (fairy lights).',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-green-500/20 p-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </div>
                    <span className="text-slate-300 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Coluna 2: Processo e Orçamento */}
          <div className="space-y-8">
            <section className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-[2.5rem] p-10 border border-white/5 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-8">Solicite este Tema</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Seu Nome</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-pink-500 transition-all outline-none"
                    placeholder="Como podemos te chamar?"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">WhatsApp</label>
                  <input 
                    type="tel" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-pink-500 transition-all outline-none"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Data Prevista</label>
                  <div className="relative">
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-6 py-4 text-white focus:border-pink-500 transition-all outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Observações</label>
                  <textarea 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-pink-500 transition-all outline-none h-32"
                    placeholder="Algum pedido especial para o seu jardim?"
                  />
                </div>
                <button className="w-full py-5 bg-pink-600 hover:bg-pink-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-pink-900/40 transition-all transform active:scale-[0.98]">
                  Pedir Orçamento Jardim
                </button>
              </form>
            </section>

            <section className="p-8 bg-green-500/5 rounded-[2rem] border border-green-500/10 text-center">
              <p className="text-green-500 text-sm font-bold">
                ✨ Montagem completa realizada em 3 horas pela nossa equipe especializada.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default JardimEncantado;

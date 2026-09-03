import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Crown, Zap, Leaf, Skull, Rocket, Lollipop, ArrowRight, X, Play } from 'lucide-react';

// Importação das imagens (reutilizando as mesmas para consistência)
import princesasImg from '../assets/images/temas/princesas.jpg';
import heroisImg from '../assets/images/temas/herois.jpg';
import safariImg from '../assets/images/temas/safari.jpg';

interface TemaItem {
  id?: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  video: string;
  videoId?: string;
}

const THEME_DETAILS: TemaItem[] = [
  { 
    id: 'princesas', 
    name: 'Reino Encantado', 
    description: 'Um mundo de castelos, coroas e magia para pequenas realezas.',
    icon: <Crown className="w-6 h-6" />, 
    color: 'from-pink-500 to-rose-500', 
    video: princesasImg,
    videoId: 'g6OeKTckuVc'
  },
  { 
    id: 'herois', 
    name: 'QG dos Super-Heróis', 
    description: 'Ação e aventura com os defensores da justiça preferidos.',
    icon: <Zap className="w-6 h-6" />, 
    color: 'from-blue-500 to-cyan-500', 
    video: heroisImg,
    videoId: '08M5kWSwwL4'
    },
  { 
    id: 'safari', 
    name: 'Expedição Safari', 
    description: 'Uma jornada selvagem pela natureza com os animais mais fofos.',
    icon: <Leaf className="w-6 h-6" />, 
    color: 'from-green-500 to-emerald-500', 
    video: safariImg,
    videoId: '2BY9mLc4Fu8'
  },
  { 
    id: 'tesouro',
    name: 'Ilha do Tesouro', 
    description: 'Navegue pelos sete mares em busca de aventuras e ouro.',
    icon: <Skull className="w-6 h-6" />, 
    color: 'from-slate-500 to-slate-700', 
    video: heroisImg,
    videoId: 'o5pog0uVNKg'
  },
  { 
    id: 'espacial',
    name: 'Odisseia Espacial', 
    description: 'Rumo ao infinito com estrelas, planetas e naves espaciais.',
    icon: <Rocket className="w-6 h-6" />, 
    color: 'from-indigo-500 to-purple-500', 
    video: princesasImg,
    videoId: 'TgDg3al5dj4'
  },
  { 
    id: 'doces',
    name: 'Fábrica de Doces', 
    description: 'Um universo açucarado cheio de cores, confeitos e alegria.',
    icon: <Lollipop className="w-6 h-6" />, 
    color: 'from-yellow-400 to-orange-500', 
    video: safariImg,
    videoId: 'tNjQDuUow7Y'
  },
];

const Temas = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <header className="mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Sparkles className="w-4 h-4" /> Catálogo de Universos
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
          Nossos <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Temas</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
          Cada decoração é um cenário único, planejado nos mínimos detalhes para transformar o ambiente em um portal para a imaginação.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {THEME_DETAILS.map((theme, index) => (
          <motion.div
            key={theme.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative flex flex-col bg-white/5 rounded-[2.5rem] border border-white/10 overflow-hidden hover:border-pink-500/50 transition-all duration-500"
          >
            {/* Image Container */}
            <div className="relative h-72 overflow-hidden">
              <video autoPlay loop muted playsInline className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <source src={theme.video} type="video/mp4" />
                Seu navegador não suporta vídeos.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              
              {/* Play Overlay */}
              <button 
                onClick={() => setSelectedVideo(theme.videoId)}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center text-white shadow-2xl transform scale-75 group-hover:scale-100 transition-transform">
                  <Play className="w-8 h-8 fill-current" />
                </div>
              </button>

              {/* Icon Overlay */}
              <div className={`absolute bottom-6 left-6 w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.color} flex items-center justify-center text-white shadow-xl`}>
                {theme.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-black text-white mb-3 group-hover:text-pink-500 transition-colors">
                {theme.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                {theme.description}
              </p>
              
              <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Premium Setup</span>
                <button 
                  onClick={() => setSelectedVideo(theme.videoId)}
                  className="flex items-center gap-2 text-pink-500 font-bold text-sm hover:gap-3 transition-all"
                >
                  Explorar Vídeo <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video Modal (Lightbox) */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 bg-slate-900/80 hover:bg-pink-600 rounded-full flex items-center justify-center text-white transition-all shadow-xl"
              >
                <X className="w-6 h-6" />
              </button>
              
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-32 p-12 md:p-20 bg-gradient-to-br from-pink-600 to-purple-700 rounded-[3rem] text-center relative overflow-hidden shadow-2xl shadow-pink-900/20"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Não encontrou o seu tema?</h2>
          <p className="text-pink-100 text-xl max-w-2xl mx-auto mb-12 font-medium opacity-90">
            Nós adoramos desafios! Criamos temas personalizados do zero para que a festa seja exatamente como você sonhou. Inspire-se no nosso mural e vamos criar juntos!
          </p>
          <a 
            href="https://br.pinterest.com/" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-pink-600 rounded-2xl font-black text-xl shadow-2xl hover:bg-pink-50 transition-all transform hover:scale-105 active:scale-95 group"
          >
            <svg 
              viewBox="0 0 24 24" 
              className="w-7 h-7 fill-current transition-transform group-hover:rotate-12"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.259 7.929-7.259 4.164 0 7.399 2.965 7.399 6.933 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.63-2.746-1.379l-.749 2.848c-.27 1.03-.999 2.324-1.488 3.12 1.066.329 2.193.509 3.363.509 6.621 0 11.988-5.367 11.988-11.987C24.005 5.367 18.638 0 12.017 0z"/>
            </svg>
            Criar Tema Exclusivo
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Temas;

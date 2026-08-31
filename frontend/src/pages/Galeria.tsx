import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Maximize2, X, Filter } from 'lucide-react';

// Reutilizando imagens para exemplo, em um cenário real seriam fotos de eventos reais
import princesasImg from '../assets/images/temas/princesas.jpg';
import heroisImg from '../assets/images/temas/herois.jpg';
import safariImg from '../assets/images/temas/safari.jpg';
import pirataImg from '../assets/images/temas/pirata.jpg';
import astronautaImg from '../assets/images/temas/astronauta.jpg';
import docesImg from '../assets/images/temas/doces.jpg';

const PHOTOS = [
  { id: 1, src: princesasImg, category: 'Luxo', title: 'Castelo Real' },
  { id: 2, src: heroisImg, category: 'Aventura', title: 'QG Radical' },
  { id: 3, src: safariImg, category: 'Natureza', title: 'Selva Mágica' },
  { id: 4, src: pirataImg, category: 'Aventura', title: 'Navio Fantasma' },
  { id: 5, src: astronautaImg, category: 'Espaço', title: 'Base Lunar' },
  { id: 6, src: docesImg, category: 'Colorido', title: 'Reino Doce' },
  { id: 7, src: safariImg, category: 'Natureza', title: 'Eco Festa' },
  { id: 8, src: princesasImg, category: 'Luxo', title: 'Chá das Princesas' },
];

const Galeria = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState('Todos');

  const categories = ['Todos', 'Luxo', 'Aventura', 'Natureza', 'Espaço', 'Colorido'];
  const filteredPhotos = filter === 'Todos' ? PHOTOS : PHOTOS.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <header className="mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <Sparkles className="w-4 h-4" /> Portfólio Visual
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 italic">
          Galeria de <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Sonhos</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
          Mergulhe na nossa coleção de eventos reais e inspire-se para a sua próxima grande celebração.
        </p>
      </header>

      {/* Filtros */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all border ${
              filter === cat 
                ? 'bg-pink-600 border-pink-500 text-white shadow-lg shadow-pink-900/20' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grade Masonry-like */}
      <motion.div 
        layout
        className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        <AnimatePresence>
          {filteredPhotos.map((photo) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative group cursor-pointer overflow-hidden rounded-[2rem] border border-white/5"
              onClick={() => setSelectedImage(photo.src)}
            >
              <img 
                src={photo.src} 
                alt={photo.title} 
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <Maximize2 className="w-6 h-6" />
                </div>
                <h4 className="text-white font-bold text-lg mb-1">{photo.title}</h4>
                <p className="text-pink-400 text-xs font-black uppercase tracking-widest">{photo.category}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-20"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
              <X className="w-10 h-10" />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={selectedImage} 
              className="max-w-full max-h-full rounded-3xl shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <div className="mt-32 text-center p-12 bg-white/5 rounded-[3rem] border border-white/10">
        <Sparkles className="w-10 h-10 text-pink-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-white mb-4">Pronto para criar sua própria galeria?</h2>
        <p className="text-slate-400 max-w-lg mx-auto mb-10">
          Deixe-nos cuidar de todos os detalhes visuais para que sua única preocupação seja aproveitar o momento.
        </p>
        <Link 
          to="/orcamento" 
          className="inline-flex px-10 py-4 bg-pink-600 hover:bg-pink-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-pink-900/20 transition-all"
        >
          Começar Projeto
        </Link>
      </div>
    </div>
  );
};

export default Galeria;

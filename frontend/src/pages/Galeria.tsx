import React, { useState } from 'react';
import { Sparkles, Filter, ExternalLink, X, ZoomIn } from 'lucide-react';

interface FotoGaleria {
  id: string;
  titulo: string;
  categoria: 'Luxo' | 'Aventura' | 'Natureza' | 'Espaço' | 'Colorido';
  imageUrl: string;
  instagramUrl: string;
  descricao: string;
}

const FOTOS_GALERIA: FotoGaleria[] = [
  {
    id: '1',
    titulo: 'Expedição Safari Premium',
    categoria: 'Aventura',
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    instagramUrl: 'https://www.instagram.com/mimosdaayla._/',
    descricao: 'Cenografia completa com painel 3D e animais em tamanho real.'
  },
  {
    id: '2',
    titulo: 'Reino Encantado Rosa',
    categoria: 'Luxo',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    instagramUrl: 'https://www.instagram.com/mimosdaayla._/',
    descricao: 'Decoração luxuosa com iluminação cenográfica e mesa de doces.'
  },
  {
    id: '3',
    titulo: 'Jardim das Borboletas',
    categoria: 'Natureza',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
    instagramUrl: 'https://www.instagram.com/mimosdaayla._/',
    descricao: 'Arranjos florais orgânicos e detalhes em tons pastéis.'
  },
  {
    id: '4',
    titulo: 'Astronauta no Espaço',
    categoria: 'Espaço',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    instagramUrl: 'https://www.instagram.com/mimosdaayla._/',
    descricao: 'Painel neon e balões desconstruídos representando galáxias.'
  },
  {
    id: '5',
    titulo: 'Aquarela de Cores',
    categoria: 'Colorido',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    instagramUrl: 'https://www.instagram.com/mimosdaayla._/',
    descricao: 'Muitas cores vibrantes para uma festa alegre e inesquecível.'
  },
  {
    id: '6',
    titulo: 'QG dos Super-Heróis',
    categoria: 'Aventura',
    imageUrl: 'https://images.unsplash.com/photo-1568832359672-e36cf5d74f54?auto=format&fit=crop&w=800&q=80',
    instagramUrl: 'https://www.instagram.com/mimosdaayla._/',
    descricao: 'Estrutura imponente com leds e tótens dos heróis favoritos.'
  }
];

const CATEGORIAS = ['Todos', 'Luxo', 'Aventura', 'Natureza', 'Espaço', 'Colorido'];

export default function Galeria() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>('Todos');
  const [fotoExpandida, setFotoExpandida] = useState<FotoGaleria | null>(null);

  const fotosFiltradas = categoriaAtiva === 'Todos'
    ? FOTOS_GALERIA
    : FOTOS_GALERIA.filter(f => f.categoria === categoriaAtiva);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <section className="max-w-7xl mx-auto py-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 text-xs font-semibold tracking-wider uppercase border border-pink-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Portfólio Visual
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-white via-slate-200 to-pink-500 bg-clip-text text-transparent">
            Galeria de Sonhos
          </h1>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto text-base md:text-lg">
            Mergulhe na nossa coleção de eventos reais e inspire-se com as produções exclusivas do Instagram <strong className="text-pink-400">@mimosdaayla._</strong>
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaAtiva(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                categoriaAtiva === cat
                  ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/30 scale-105'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fotosFiltradas.map((foto) => (
            <div
              key={foto.id}
              className="group bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-pink-500/50 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                <img
                  src={foto.imageUrl}
                  alt={foto.titulo}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-pink-400 border border-pink-500/30 text-xs font-bold px-3 py-1 rounded-full">
                  {foto.categoria}
                </span>

                <button
                  onClick={() => setFotoExpandida(foto)}
                  className="absolute top-3 right-3 bg-slate-900/80 hover:bg-pink-600 text-white p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110"
                  title="Expandir Foto"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-pink-400 transition-colors">
                    {foto.titulo}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-4">
                    {foto.descricao}
                  </p>
                </div>

                <a
                  href={foto.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full bg-slate-950 hover:bg-pink-600/20 border border-slate-800 hover:border-pink-500/40 text-xs font-semibold text-slate-300 hover:text-pink-300 px-3.5 py-2.5 rounded-xl transition-all duration-300"
                >
                  <span>Ver no Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal Zoom */}
      {fotoExpandida && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setFotoExpandida(null)}
              className="absolute top-4 right-4 bg-slate-950/80 text-white p-2 rounded-full hover:bg-pink-600 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={fotoExpandida.imageUrl}
              alt={fotoExpandida.titulo}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6 bg-slate-900">
              <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">{fotoExpandida.categoria}</span>
              <h3 className="text-2xl font-bold text-white mt-1">{fotoExpandida.titulo}</h3>
              <p className="text-slate-400 text-sm mt-2">{fotoExpandida.descricao}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

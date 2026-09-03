import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, User, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Artigo = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <Link 
        to="/temas" 
        className="inline-flex items-center gap-2 text-pink-500 font-bold text-sm mb-12 hover:gap-3 transition-all"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar para Temas
      </Link>

      <header className="mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 text-slate-500 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full border border-white/10 text-pink-500">
            <Sparkles className="w-3.5 h-3.5" /> Consultoria Criativa
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" /> 18 Mar, 2026
          </span>
          <span className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" /> Por Ayla
          </span>
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
          Como escolher o <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">tema perfeito</span> para a sua festa
        </h1>
        
        <div className="w-24 h-1.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full" />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* ConteÃºdo Principal */}
        <article className="lg:col-span-2 space-y-8 text-slate-300 text-lg leading-relaxed">
          <p className="first-letter:text-7xl first-letter:font-black first-letter:text-pink-500 first-letter:mr-3 first-letter:float-left">
            Escolher o tema da festa Ã© o primeiro passo para transformar um simples evento em uma <strong>experiÃªncia mÃ¡gica</strong>. Muitas vezes, as famÃ­lias se sentem sobrecarregadas com tantas opÃ§Ãµes vibrantes, mas o segredo reside em observar os pequenos detalhes do cotidiano da crianÃ§a. O que a faz sorrir? Qual desenho ou animal desperta sua curiosidade mais genuÃ­na?
          </p>

          <p>
            Na <em className="text-pink-400 font-medium not-italic">Mimos da Ayla</em>, acreditamos que o tema deve ser um reflexo da personalidade do pequeno protagonista. Uma festa <strong>Safari</strong> pode ser ideal para aventureiros, enquanto um <strong>Jardim Encantado</strong> acolhe perfeitamente personalidades mais delicadas e observadoras.
          </p>

          <div className="p-8 bg-white/5 rounded-[2rem] border-l-4 border-pink-600 italic text-slate-400">
            "A decoraÃ§Ã£o nÃ£o Ã© apenas sobre estÃ©tica, Ã© sobre criar um cenÃ¡rio onde a crianÃ§a se sinta a protagonista de sua prÃ³pria histÃ³ria."
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white mt-12">Considere o EspaÃ§o</h2>
            <p>
              O local da festa tambÃ©m dita o tom. SalÃµes amplos suportam painÃ©is de 3 metros e estruturas de balÃµes orgÃ¢nicos imponentes. JÃ¡ comemoraÃ§Ãµes Ã­ntimas em casa pedem kits <em>Pocket Luxo</em>, onde cada detalhe Ã© milimetricamente planejado para preencher o ambiente com sofisticaÃ§Ã£o sem sobrecarregÃ¡-lo.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white mt-12">A Harmonia das Cores</h2>
            <p>
              CrianÃ§as menores de 2 anos respondem melhor a tons pastÃ©is e contrastes suaves. Ã€ medida que crescem, paletas mais vibrantes e temas com maior carga de detalhes visuais tornam-se o centro das atenÃ§Ãµes, estimulando a interaÃ§Ã£o e a descoberta.
            </p>
          </section>
        </article>

        {/* Sidebar de Dicas */}
        <aside className="space-y-8">
          <div className="p-8 bg-slate-900/50 rounded-[2.5rem] border border-white/10 sticky top-32">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-pink-500" /> Dicas RÃ¡pidas
            </h3>
            <ul className="space-y-6">
              {[
                { title: 'Idade', desc: 'Tons pastÃ©is para os menores, neon para os maiores.' },
                { title: 'Cores', desc: 'Escolha uma cor dominante e duas complementares.' },
                { title: 'TendÃªncia', desc: 'Temas atemporais como "Brinquedos" nunca saem de moda.' },
                { title: 'InteraÃ§Ã£o', desc: 'Elementos que as crianÃ§as possam tocar e brincar.' },
              ].map((item, i) => (
                <li key={i} className="group">
                  <h4 className="text-pink-500 font-bold text-xs uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-snug group-hover:text-slate-200 transition-colors">{item.desc}</p>
                </li>
              ))}
            </ul>
            
            <button className="w-full mt-10 py-4 bg-white/5 hover:bg-pink-600 text-slate-300 hover:text-white border border-white/10 hover:border-pink-500 rounded-2xl font-bold text-sm transition-all">
              Agendar Consultoria
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Artigo;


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
        {/* Conteúdo Principal */}
        <article className="lg:col-span-2 space-y-8 text-slate-300 text-lg leading-relaxed">
          <p className="first-letter:text-7xl first-letter:font-black first-letter:text-pink-500 first-letter:mr-3 first-letter:float-left">
            Escolher o tema da festa é o primeiro passo para transformar um simples evento em uma <strong>experiência mágica</strong>. Muitas vezes, as famílias se sentem sobrecarregadas com tantas opções vibrantes, mas o segredo reside em observar os pequenos detalhes do cotidiano da criança. O que a faz sorrir? Qual desenho ou animal desperta sua curiosidade mais genuína?
          </p>

          <p>
            Na <em className="text-pink-400 font-medium not-italic">Mimos da Ayla</em>, acreditamos que o tema deve ser um reflexo da personalidade do pequeno protagonista. Uma festa <strong>Safari</strong> pode ser ideal para aventureiros, enquanto um <strong>Jardim Encantado</strong> acolhe perfeitamente personalidades mais delicadas e observadoras.
          </p>

          <div className="p-8 bg-white/5 rounded-[2rem] border-l-4 border-pink-600 italic text-slate-400">
            "A decoração não é apenas sobre estética, é sobre criar um cenário onde a criança se sinta a protagonista de sua própria história."
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white mt-12">Considere o Espaço</h2>
            <p>
              O local da festa também dita o tom. Salões amplos suportam painéis de 3 metros e estruturas de balões orgânicos imponentes. Já comemorações íntimas em casa pedem kits <em>Pocket Luxo</em>, onde cada detalhe é milimetricamente planejado para preencher o ambiente com sofisticação sem sobrecarregá-lo.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white mt-12">A Harmonia das Cores</h2>
            <p>
              Crianças menores de 2 anos respondem melhor a tons pastéis e contrastes suaves. À medida que crescem, paletas mais vibrantes e temas com maior carga de detalhes visuais tornam-se o centro das atenções, estimulando a interação e a descoberta.
            </p>
          </section>
        </article>

        {/* Sidebar de Dicas */}
        <aside className="space-y-8">
          <div className="p-8 bg-slate-900/50 rounded-[2.5rem] border border-white/10 sticky top-32">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-pink-500" /> Dicas Rápidas
            </h3>
            <ul className="space-y-6">
              {[
                { title: 'Idade', desc: 'Tons pastéis para os menores, neon para os maiores.' },
                { title: 'Cores', desc: 'Escolha uma cor dominante e duas complementares.' },
                { title: 'Tendência', desc: 'Temas atemporais como "Brinquedos" nunca saem de moda.' },
                { title: 'Interação', desc: 'Elementos que as crianças possam tocar e brincar.' },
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

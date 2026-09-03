import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award, Heart, ShieldCheck, Instagram, Facebook, Mail, ArrowRight, GraduationCap } from 'lucide-react';

const Sobre = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Hero Section - A Crônica */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-bold uppercase tracking-widest">
            <Award className="w-4 h-4" /> 16 Anos de Excelência
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Arlane <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Aguiar</span>
          </h1>
          <p className="text-2xl text-slate-400 font-medium leading-relaxed italic">
            "Decorar não é apenas posicionar objetos, é narrar a história de um sonho através de cores, texturas e emoções."
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="https://www.instagram.com/mimosdaayla._/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-pink-600 border border-white/10 rounded-2xl text-white transition-all group">
              <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" /> Instagram
            </a>
            <a href="https://br.pinterest.com/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-red-600 border border-white/10 rounded-2xl text-white transition-all group">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.259 7.929-7.259 4.164 0 7.399 2.965 7.399 6.933 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.63-2.746-1.379l-.749 2.848c-.27 1.03-.999 2.324-1.488 3.12 1.066.329 2.193.509 3.363.509 6.621 0 11.988-5.367 11.988-11.987C24.005 5.367 18.638 0 12.017 0z"/>
              </svg> Pinterest
            </a>
            <a href="https://www.facebook.com/arlaneaguiardasilva.silva" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-blue-600 border border-white/10 rounded-2xl text-white transition-all group">
              <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" /> Facebook
            </a>
            <a href="mailto:aylaaguiar289@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-slate-200 hover:text-slate-900 border border-white/10 rounded-2xl text-white transition-all group">
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" /> E-mail
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" 
              alt="Arlane Aguiar da Silva"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80';
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          </div>
          {/* Badge CETAM */}
          <div className="absolute -bottom-6 -right-6 bg-slate-900 border border-white/10 p-6 rounded-3xl shadow-2xl max-w-[240px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-pink-500/20 rounded-lg">
                <GraduationCap className="w-5 h-5 text-pink-500" />
              </div>
              <span className="text-white font-bold text-sm uppercase tracking-tighter">Formação Técnica</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Graduada pelo prestigiado <strong>CETAM - AM</strong>, unindo técnica rigorosa à criatividade intuitiva.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Crônicas e Experiência */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
        <div className="p-10 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-6">
          <div className="w-14 h-14 bg-pink-500/10 rounded-2xl flex items-center justify-center">
            <Heart className="w-7 h-7 text-pink-500" />
          </div>
          <h3 className="text-2xl font-bold text-white">Paixão & Alma</h3>
          <p className="text-slate-400 leading-relaxed">
            Arlane Aguiar ama o que faz. Cada projeto, seja um "Pocket Luxo" ou uma mega produção, recebe a mesma dose de entusiasmo e dedicação absoluta.
          </p>
        </div>
        
        <div className="p-10 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-6">
          <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-purple-500" />
          </div>
          <h3 className="text-2xl font-bold text-white">Versatilidade Criativa</h3>
          <p className="text-slate-400 leading-relaxed">
            Especialista em transformar espaços. Dos desafios menores e intimistas aos grandes cenários complexos, sua criatividade não conhece limites.
          </p>
        </div>

        <div className="p-10 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-6">
          <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="w-7 h-7 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-white">Experiência que Confia</h3>
          <p className="text-slate-400 leading-relaxed">
            Com 16 anos de estrada na decoração amazonense, Arlane domina a logística e a estética necessárias para eventos impecáveis.
          </p>
        </div>
      </div>

      {/* Storytelling Section */}
      <section className="relative p-12 md:p-20 bg-gradient-to-br from-slate-900 to-slate-950 rounded-[4rem] border border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8">Uma jornada de Arte e Dedicação</h2>
          <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
            <p>
              A história de <strong>Arlane Aguiar</strong> na decoração é uma crônica de persistência e amor. Desde sua formação técnica no <strong>Centro de Educação Tecnológica do Amazonas (CETAM)</strong>, ela buscou não apenas aprender a técnica, mas a alma da hospitalidade e do visual merchandising.
            </p>
            <p>
              Ao longo desses 16 anos, Arlane se tornou uma entusiasta por desafios maiores. Ela acredita que cada festa é um ecossistema único, onde a iluminação, o mobiliário e os pequenos detalhes artesanais devem coexistir em harmonia absoluta para criar o impacto "Uau".
            </p>
            <p className="font-bold text-pink-500">
              Hoje, Mimos da Ayla é a materialização dessa trajetória: um selo de qualidade, luxo e muita, muita criatividade.
            </p>
          </div>
          
          <div className="mt-12 pt-12 border-t border-white/5 flex items-center gap-6">
            <div className="text-center">
              <span className="block text-4xl font-black text-white tracking-tighter">16+</span>
              <span className="text-[10px] font-black text-pink-500 uppercase tracking-widest">Anos de Carreira</span>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <span className="block text-4xl font-black text-white tracking-tighter">CETAM</span>
              <span className="text-[10px] font-black text-pink-500 uppercase tracking-widest">Excelência Técnica</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <div className="mt-32 text-center">
        <h2 className="text-3xl font-bold text-white mb-8">Confira a prova do nosso trabalho</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a 
            href="https://www.instagram.com/mimosdaayla._/" 
            target="_blank" 
            rel="noreferrer"
            className="group flex items-center gap-4 px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white rounded-2xl font-black text-lg transition-all shadow-xl shadow-pink-900/20"
          >
            Ver Portfólio no Instagram <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sobre;

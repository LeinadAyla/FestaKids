import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Calendar, 
  User, 
  MessageSquare, 
  Sparkles, 
  LayoutPanelLeft, 
  Maximize, 
  FileText,
  ExternalLink,
  Instagram
} from 'lucide-react';

const Orcamento = () => {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    data: '',
    tipo: 'Pocket Luxo',
    tema: '',
    mensagem: ''
  });

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `SOLICITAÃ‡ÃƒO DE PROJETO - MIMOS DA AYLA\n\n` +
      `- Cliente: ${formData.nome}\n` +
      `- Data do Evento: ${formData.data}\n` +
      `- Estilo: ${formData.tipo}\n` +
      `- Tema: ${formData.tema}\n` +
      `- Detalhes: ${formData.mensagem}\n\n` +
      `Enviado via FestaKids Premium`
    );
    window.open(`https://wa.me/5592981678442?text=${msg}`, '_blank');
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Lado Esquerdo: Info e Prova Social */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-4 h-4" /> Vamos criar juntos
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-8">
              Comece o seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Grande Sonho</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Arlane Aguiar utiliza sua experiÃªncia de 16 anos para transformar cada detalhe em uma memÃ³ria inesquecÃ­vel. Preencha os dados e receba uma consultoria criativa exclusiva.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 p-6 bg-white/5 rounded-[2rem] border border-white/10">
              <div className="w-12 h-12 bg-pink-600/20 rounded-2xl flex items-center justify-center text-pink-500">
                <LayoutPanelLeft className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold">Pocket Luxo</h4>
                <p className="text-slate-500 text-sm">Festas intimistas com sofisticaÃ§Ã£o mÃ¡xima.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-white/5 rounded-[2rem] border border-white/10">
              <div className="w-12 h-12 bg-purple-600/20 rounded-2xl flex items-center justify-center text-purple-500">
                <Maximize className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold">Eventos Amplos</h4>
                <p className="text-slate-500 text-sm">Grandes cenÃ¡rios e logÃ­stica completa.</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5">
            <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Acompanhe nosso acervo</p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/mimosdaayla._/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-pink-500 font-bold hover:underline">
                <Instagram className="w-5 h-5" /> @mimosdaayla._
              </a>
              <a href="https://www.jotform.com/app/240514306275652" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-400 font-bold hover:text-white transition-colors">
                <ExternalLink className="w-4 h-4" /> Jotform App
              </a>
            </div>
          </div>
        </motion.div>

        {/* Lado Direito: FormulÃ¡rio Premium */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="bg-slate-900/50 backdrop-blur-2xl rounded-[3rem] border border-white/10 p-8 md:p-12 shadow-2xl">
            <form onSubmit={handleWhatsApp} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-2">Nome Completo</label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-white focus:border-pink-500 outline-none transition-all"
                      placeholder="Ex: Arlane Aguiar"
                      onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-2">Data do Sonho</label>
                  <div className="relative">
                    <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                    <input 
                      required
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      max={`${new Date().getFullYear() + 2}-12-31`}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-white focus:border-pink-500 outline-none transition-all"
                      onChange={(e) => setFormData({...formData, data: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-2">Estilo do Evento</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Pocket Luxo', 'Evento Amplo'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormData({...formData, tipo: t})}
                      className={`py-3 rounded-xl border-2 font-bold transition-all ${
                        formData.tipo === t 
                        ? 'border-pink-600 bg-pink-600/10 text-white' 
                        : 'border-white/5 bg-white/5 text-slate-500 hover:border-white/20'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-2">Tema de PreferÃªncia</label>
                <div className="relative">
                  <Sparkles className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-white focus:border-pink-500 outline-none transition-all"
                    placeholder="Ex: Jardim Encantado, Astronauta..."
                    onChange={(e) => setFormData({...formData, tema: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-2">Mensagem (Algum pedido especial?)</label>
                <div className="relative">
                  <MessageSquare className="absolute left-5 top-6 w-5 h-5 text-slate-600" />
                  <textarea 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-white focus:border-pink-500 outline-none transition-all"
                    placeholder="Conte-nos um pouco sobre como imagina esse dia..."
                    onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-pink-600 to-purple-700 hover:from-pink-500 hover:to-purple-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-pink-900/40 transition-all transform active:scale-95 flex items-center justify-center gap-3 group"
              >
                Enviar OrÃ§amento para Arlane <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>

            {/* Painel Administrativo Discreto (Apenas para a Arlane) */}
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-4 text-center">EspaÃ§o do Profissional</p>
              <a 
                href="https://invoicehome.com/?locale=pt" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 rounded-full text-xs font-bold transition-all"
              >
                <FileText className="w-3.5 h-3.5" /> Gerar Recibo/Fatura no InvoiceHome
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Orcamento;


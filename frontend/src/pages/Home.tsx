import React, { useState, useEffect } from 'react';
import { Calendar, Users, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface Prestador {
  id: number;
  nome: string;
  categoria: string;
}

interface Tema {
  id: number;
  nome: string;
  descricao: string;
}

const Home: React.FC = () => {
  const [prestadores, setPrestadores] = useState<Prestador[]>([]);
  const [temas, setTemas] = useState<Tema[]>([]);
  const [agendamentosCount, setAgendamentosCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resPrestadores, resTemas, resAgendamentos] = await Promise.allSettled([
          fetch('/v1/prestadores'),
          fetch('/v1/temas'),
          fetch('/v1/agendamentos')
        ]);

        if (resPrestadores.status === 'fulfilled' && resPrestadores.value.ok) {
          const data = await resPrestadores.value.json();
          setPrestadores(Array.isArray(data) ? data : []);
        }

        if (resTemas.status === 'fulfilled' && resTemas.value.ok) {
          const data = await resTemas.value.json();
          setTemas(Array.isArray(data) ? data : []);
        }

        if (resAgendamentos.status === 'fulfilled' && resAgendamentos.value.ok) {
          const data = await resAgendamentos.value.json();
          setAgendamentosCount(Array.isArray(data) ? data.length : 0);
        }
      } catch (err) {
        console.warn('Aviso ao carregar dados remotos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-16 py-6">
      {/* Hero Section */}
      <section className="text-center space-y-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> Planeje a Festa Perfeita
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          Sua Celebração <br />
          <span className="bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">
            Começa Aqui
          </span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
          Utilize nossa plataforma inteligente para estimar o investimento e organizar cada detalhe do seu próximo grande sonho.
        </p>
      </section>

      {/* Cards de Métricas e Status */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 shadow-xl shadow-slate-200/50 dark:shadow-none flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-pink-500/10 text-pink-500">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-slate-900 dark:text-white">
              {loading ? '...' : prestadores.length}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Prestadores Parceiros</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 shadow-xl shadow-slate-200/50 dark:shadow-none flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-purple-500/10 text-purple-500">
            <Sparkles className="w-8 h-8" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-slate-900 dark:text-white">
              {loading ? '...' : temas.length}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Temas Exclusivos</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 shadow-xl shadow-slate-200/50 dark:shadow-none flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-green-500/10 text-green-500">
            <Calendar className="w-8 h-8" />
          </div>
          <div>
            <span className="block text-2xl font-bold text-slate-900 dark:text-white">
              {loading ? '...' : agendamentosCount}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Festas Agendadas</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

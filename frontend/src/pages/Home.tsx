import React, { useState, useEffect } from 'react';
import {
  Sparkles, Play, X, Crown, Zap, Leaf, Calculator,
  MessageCircle, Send, CheckCircle2, CloudSun, Thermometer,
  Droplets, Wind, MapPin
} from 'lucide-react';

interface Tema {
  id: string;
  nome: string;
  descricao: string;
  videoId: string;
  icon: React.ReactNode;
  precoBase: number;
}

interface WeatherData {
  city: string;
  temp: number;
  description: string;
  humidity: number;
  windSpeed: number;
  iconUrl: string;
}

const CIDADES = [
  { name: 'Manaus', query: 'Manaus,br' },
  { name: 'São Paulo', query: 'Sao Paulo,br' },
  { name: 'Rio de Janeiro', query: 'Rio de Janeiro,br' }
];

const TEMAS_HOME: Tema[] = [
  {
    id: 'princesas',
    nome: 'Reino Encantado',
    descricao: 'Um mundo de castelos, coroas e magia para pequenas realezas.',
    videoId: 'g6OeKTckuVc',
    icon: <Crown className="w-6 h-6 text-pink-400" />,
    precoBase: 1400
  },
  {
    id: 'herois',
    nome: 'QG dos Super-Heróis',
    descricao: 'Ação e aventura com os defensores da justiça preferidos.',
    videoId: '08M5kWSwwL4',
    icon: <Zap className="w-6 h-6 text-blue-400" />,
    precoBase: 1500
  },
  {
    id: 'safari',
    nome: 'Expedição Safari',
    descricao: 'Uma jornada selvagem pela natureza com os animais mais fofos.',
    videoId: '2BY9mLc4Fu8',
    icon: <Leaf className="w-6 h-6 text-emerald-400" />,
    precoBase: 1350
  }
];

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedTema, setSelectedTema] = useState<Tema>(TEMAS_HOME[0]);
  const [nomeCliente, setNomeCliente] = useState<string>('');
  const [whatsappCliente, setWhatsappCliente] = useState<string>('');
  const [qtdConvidados, setQtdConvidados] = useState<number>(30);
  const [comMesaDoces, setComMesaDoces] = useState<boolean>(true);
  const [comPainel3D, setComPainel3D] = useState<boolean>(false);
  const [weatherList, setWeatherList] = useState<WeatherData[]>([]);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    if (!apiKey) {
      setWeatherList([
        { city: 'Manaus', temp: 32, description: 'Ensolarado', humidity: 70, windSpeed: 12, iconUrl: 'https://openweathermap.org/img/wn/01d@2x.png' },
        { city: 'São Paulo', temp: 24, description: 'Parcialmente nublado', humidity: 65, windSpeed: 15, iconUrl: 'https://openweathermap.org/img/wn/02d@2x.png' },
        { city: 'Rio de Janeiro', temp: 29, description: 'Céu limpo', humidity: 60, windSpeed: 18, iconUrl: 'https://openweathermap.org/img/wn/01d@2x.png' }
      ]);
      return;
    }

    Promise.all(
      CIDADES.map(async (cidade) => {
        try {
          const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade.query}&units=metric&lang=pt_br&appid=${apiKey}`);
          const data = await res.json();
          if (data.main) {
            return {
              city: cidade.name,
              temp: Math.round(data.main.temp),
              description: data.weather[0].description,
              humidity: data.main.humidity,
              windSpeed: Math.round(data.wind.speed * 3.6),
              iconUrl: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
            };
          }
        } catch (e) {
          console.error("Erro na busca do clima:", e);
        }
        return {
          city: cidade.name,
          temp: 28,
          description: 'Tempo bom',
          humidity: 65,
          windSpeed: 10,
          iconUrl: 'https://openweathermap.org/img/wn/01d@2x.png'
        };
      })
    ).then(results => setWeatherList(results));
  }, []);

  const calcularTotal = () => {
    let total = selectedTema.precoBase;
    if (qtdConvidados > 50) total += (qtdConvidados - 50) * 15;
    if (comMesaDoces) total += 350;
    if (comPainel3D) total += 250;
    return total;
  };

  const abrirOrcamento = (tema: Tema) => {
    setSelectedTema(tema);
    setIsModalOpen(true);
  };

  const enviarWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const totalEstimado = calcularTotal().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    const mensagem = `Olá, Mimos da Ayla! Me chamo ${nomeCliente}.\n\n` +
      `Gostaria de um orçamento personalizado para o tema *${selectedTema.nome}*.\n\n` +
      `Detalhes do Pedido:\n` +
      `- Estimativa de Convidados: ${qtdConvidados}\n` +
      `- Incluir Mesa de Doces: ${comMesaDoces ? 'Sim' : 'Não'}\n` +
      `- Incluir Painel 3D: ${comPainel3D ? 'Sim' : 'Não'}\n` +
      `- Valor Estimado: ${totalEstimado}\n\n` +
      `Meu WhatsApp para retorno: ${whatsappCliente}`;

    const url = `https://wa.me/5592981678442?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <section className="max-w-7xl mx-auto pt-4 pb-2">
        <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-pink-950/40 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-xl flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-pink-600/20 rounded-xl text-pink-400">
              <CloudSun className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">Previsão do Tempo</span>
              <h3 className="text-lg font-extrabold text-white">
                Como está o clima hoje, será que vai chover na sua festa? Tomara que seja chuva de benção e de PIX!✨
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {weatherList.length > 0 ? (
              weatherList.map((w) => (
                <div key={w.city} className="flex items-center justify-between bg-slate-950/80 px-4 py-3 rounded-xl border border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <img src={w.iconUrl} alt={w.description} className="w-10 h-10" />
                    <div>
                      <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-pink-500" /> {w.city}
                      </span>
                      <div className="text-base font-bold text-white flex items-center gap-1">
                        <Thermometer className="w-3.5 h-3.5 text-pink-500" /> {w.temp}°C
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-xs text-slate-400 bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 text-center">
                Carregando dados meteorológicos das cidades...
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold flex items-center justify-center gap-3">
            <Sparkles className="text-pink-500 w-8 h-8 md:w-10 md:h-10" />
            Temas Inspirados no Instagram @mimosdayla._
          </h2>
          <p className="text-slate-400 mt-3 text-lg">Confira nossas cenografias e simule seu orçamento em tempo real</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEMAS_HOME.map((tema) => (
            <div key={tema.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-pink-500/50 transition-all duration-300">
              <div className="relative h-64 bg-slate-950 overflow-hidden flex items-center justify-center">
                <iframe
                  className="w-full h-full object-cover pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity"
                  src={`https://www.youtube.com/embed/${tema.videoId}?autoplay=1&mute=1&loop=1&playlist=${tema.videoId}&controls=0&showinfo=0`}
                  title={tema.nome}
                  allow="autoplay; encrypted-media"
                />
                <button
                  onClick={() => setSelectedVideo(tema.videoId)}
                  className="absolute inset-0 m-auto w-16 h-16 bg-pink-600/90 hover:bg-pink-500 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 shadow-xl"
                  title="Assistir Vídeo do Tema"
                >
                  <Play className="w-8 h-8 fill-white ml-1" />
                </button>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {tema.icon}
                    <h3 className="text-2xl font-bold">{tema.nome}</h3>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">{tema.descricao}</p>
                </div>
                <div>
                  <p className="text-pink-400 font-bold mb-4">
                    A partir de R$ {tema.precoBase.toLocaleString('pt-BR')},00
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => setSelectedVideo(tema.videoId)}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2.5 px-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Play className="w-4 h-4 fill-white" /> Vídeo
                    </button>
                    <button
                      onClick={() => abrirOrcamento(tema)}
                      className="flex-1 bg-pink-600 hover:bg-pink-500 text-white py-2.5 px-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm shadow-lg shadow-pink-600/30"
                    >
                      <Calculator className="w-4 h-4" /> Simular Orçamento
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedVideo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 text-white bg-slate-800/80 hover:bg-slate-700 p-2 rounded-full z-10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                title="Player de Vídeo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl p-6 md:p-8 my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-pink-600/20 text-pink-500 rounded-2xl">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Calculadora de Orçamento</h3>
                <p className="text-xs text-pink-400 font-medium">Tema: {selectedTema.nome}</p>
              </div>
            </div>

            <form onSubmit={enviarWhatsApp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Seu Nome Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Maria Oliveira"
                  value={nomeCliente}
                  onChange={(e) => setNomeCliente(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Seu WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="Ex: (92) 99999-9999"
                  value={whatsappCliente}
                  onChange={(e) => setWhatsappCliente(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 text-sm"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Estimativa de Convidados</label>
                  <span className="text-xs font-bold text-pink-400">{qtdConvidados} pessoas</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="150"
                  step="5"
                  value={qtdConvidados}
                  onChange={(e) => setQtdConvidados(Number(e.target.value))}
                  className="w-full accent-pink-500 cursor-pointer"
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Opcionais do Projeto</label>

                <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800/80 cursor-pointer hover:border-slate-700 transition-colors">
                  <span className="text-sm text-slate-300 flex items-center gap-2">
                    <CheckCircle2 className={`w-4 h-4 ${comMesaDoces ? 'text-pink-500' : 'text-slate-600'}`} /> Mesa de Doces Ornamentada (+R$ 350)
                  </span>
                  <input
                    type="checkbox"
                    checked={comMesaDoces}
                    onChange={(e) => setComMesaDoces(e.target.checked)}
                    className="hidden"
                  />
                </label>

                <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800/80 cursor-pointer hover:border-slate-700 transition-colors">
                  <span className="text-sm text-slate-300 flex items-center gap-2">
                    <CheckCircle2 className={`w-4 h-4 ${comPainel3D ? 'text-pink-500' : 'text-slate-600'}`} /> Painel 3D com LED (+R$ 250)
                  </span>
                  <input
                    type="checkbox"
                    checked={comPainel3D}
                    onChange={(e) => setComPainel3D(e.target.checked)}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="p-4 bg-pink-950/30 border border-pink-500/30 rounded-2xl flex items-center justify-between my-4">
                <div>
                  <p className="text-xs text-pink-300">Estimativa do Projeto</p>
                  <p className="text-2xl font-extrabold text-pink-400">
                    R$ {calcularTotal().toLocaleString('pt-BR')},00
                  </p>
                </div>
                <MessageCircle className="w-8 h-8 text-emerald-400" />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 text-base"
              >
                <Send className="w-5 h-5" /> Enviar Orçamento para WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

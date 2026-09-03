import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  icon: string;
}

const CITIES = [
  { name: 'Manaus', q: 'Manaus,BR' },
  { name: 'São Paulo', q: 'Sao Paulo,BR' },
  { name: 'Rio de Janeiro', q: 'Rio de Janeiro,BR' }
];

export const WeatherWidget: React.FC = () => {
  const [weatherList, setWeatherList] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
      if (!apiKey) {
        setLoading(false);
        return;
      }

      try {
        const promises = CITIES.map(async (c) => {
          const url = `https://api.openweathermap.org/data/2.5/weather?q=${c.q}&units=metric&lang=pt_br&appid=${apiKey}`;
          const res = await axios.get(url);
          return {
            city: c.name,
            temp: Math.round(res.data.main.temp),
            condition: res.data.weather[0].description,
            humidity: res.data.main.humidity,
            icon: res.data.weather[0].icon
          };
        });

        const results = await Promise.all(promises);
        setWeatherList(results);
      } catch (err) {
        console.error('Erro ao buscar previsão do tempo:', err);
        // Fallback elegante caso a API falhe ou dê limite
        setWeatherList([
          { city: 'Manaus', temp: 31, condition: 'Parcialmente nublado', humidity: 75, icon: '02d' },
          { city: 'São Paulo', temp: 24, condition: 'Ensolarado', humidity: 55, icon: '01d' },
          { city: 'Rio de Janeiro', temp: 29, condition: 'Claro', humidity: 65, icon: '01d' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="py-8 text-center text-slate-400 text-sm">
        Carregando previsão do tempo para os polos de eventos...
      </div>
    );
  }

  return (
    <div className="my-12">
      <div className="text-center mb-8">
        <span className="inline-block px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-bold uppercase tracking-widest mb-2">
          Monitoramento Climático
        </span>
        <h3 className="text-2xl font-black text-slate-900 dark:text-white">Clima nos Polos de Celebração</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Planeje o ambiente perfeito para o grande dia</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-4">
        {weatherList.map((w, idx) => (
          <div 
            key={idx}
            className="glass-card rounded-[2rem] p-6 flex flex-col items-center justify-between shadow-xl relative overflow-hidden group hover:scale-105 transition-all duration-300 border border-slate-200 dark:border-white/10"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 dark:bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between w-full mb-4">
              <span className="font-bold text-slate-900 dark:text-white text-lg">{w.city}</span>
              {/* Bootstrap Icon SVG via icone meteorológico */}
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-cloud-sun" viewBox="0 0 16 16">
                  <path d="M7 8a3.5 3.5 0 0 1 3.5 3.5.5.5 0 0 1-1 0A2.5 2.5 0 0 0 7 9a2.5 2.5 0 0 0-2.5 2.5.5.5 0 0 1-1 0A3.5 3.5 0 0 1 7 8z"/>
                  <path d="M6 .5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0V1A.5.5 0 0 1 6 .5zm7.102 3.102a.5.5 0 0 1 .707 0l1.414 1.414a.5.5 0 1 1-.707.707l-1.414-1.414a.5.5 0 0 1 0-.707zm-9.192 0a.5.5 0 0 1 0 .707L2.496 5.723a.5.5 0 0 1-.707-.707L3.203 3.606a.5.5 0 0 1 .707 0zM7 4a4 4 0 0 1 3.99 3.818 4.002 4.002 0 0 1 3.01 3.882.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5 3 3 0 0 1 3-3 3 3 0 0 1 3-3z"/>
                </svg>
              </div>
            </div>

            <div className="text-center my-4">
              <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">{w.temp}°C</span>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 capitalize mt-2">{w.condition}</p>
            </div>

            <div className="w-full pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Umidade do Ar</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{w.humidity}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

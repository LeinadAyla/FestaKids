import React, { ReactNode } from 'react';
import { Sparkles, Instagram, Facebook, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: 'Início', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Temas', path: '/temas' },
    { name: 'Galeria', path: '/galeria' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950 light:bg-slate-50 text-slate-200 dark:text-slate-200 light:text-slate-900 selection:bg-pink-500 selection:text-white selection:bg-opacity-30 transition-colors duration-300">
      {/* Luz de fundo decorativa */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Header com Efeito Glassmorphism */}
      <header className="sticky top-0 z-50 px-6 py-4 backdrop-blur-md border-b border-white/5 dark:border-white/5 light:border-slate-200 bg-slate-950/40 dark:bg-slate-950/40 light:bg-white/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 bg-gradient-to-tr from-pink-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-pink-900/40"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black text-white dark:text-white light:text-slate-900 tracking-tight group-hover:text-pink-500 transition-colors">Mimos da Ayla</span>
              <span className="text-[10px] font-bold text-pink-500 uppercase tracking-[0.2em]">Premium FestaKids</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path}
                className={`text-sm font-semibold transition-all hover:text-pink-400 ${
                  location.pathname === item.path ? 'text-pink-500' : 'text-slate-400 dark:text-slate-400 light:text-slate-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link 
              to="/orcamento" 
              className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-full text-sm font-bold shadow-lg shadow-pink-900/20 transition-all transform hover:scale-105 active:scale-95"
            >
              Orçamento Já
            </Link>
            <Link 
              to="/login" 
              className="text-sm font-bold text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 transition-colors"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="text-sm font-bold text-purple-400 hover:text-purple-300 transition-colors"
            >
              Registro
            </Link>

            {/* Botão Alternador de Tema com Bootstrap Icon SVG (Sem Emojis) */}
            <button
              onClick={toggleTheme}
              aria-label="Alternar Tema"
              className="w-10 h-10 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200 border border-white/10 dark:border-white/10 light:border-slate-300 flex items-center justify-center text-slate-200 dark:text-slate-200 light:text-slate-800 hover:bg-pink-500/20 transition-all shadow-sm"
            >
              {theme === 'dark' ? (
                /* Bootstrap Icon: bi-sun (SVG Vetorial puro) */
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-sun" viewBox="0 0 16 16">
                  <path d="8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"/>
                </svg>
              ) : (
                /* Bootstrap Icon: bi-moon-stars (SVG Vetorial puro) */
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-moon-stars" viewBox="0 0 16 16">
                  <path d="M6 .278a.768.768 0 0 1 .08.858 7.207 7.207 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278zM4.858 1.311A7.269 7.269 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.316 7.316 0 0 0 5.205-2.162c-.337.042-.68.063-1.029.063-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286z"/>
                  <path d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.734 1.734 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.734 1.734 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.734 1.734 0 0 0 1.097-1.097l.387-1.162zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.156 1.156 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.156 1.156 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732L13.863.1z"/>
                </svg>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="relative">
        {children}
      </main>

      {/* Footer Dark Modern com Links Reais */}
      <footer className="mt-20 border-t border-white/5 dark:border-white/5 light:border-slate-200 bg-slate-900/30 dark:bg-slate-900/30 light:bg-slate-100 py-16 px-6 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-pink-600/20 rounded-2xl flex items-center justify-center border border-pink-500/30">
                <Sparkles className="w-7 h-7 text-pink-500" />
              </div>
              <h3 className="text-2xl font-black text-white dark:text-white light:text-slate-900">Mimos da Ayla</h3>
            </div>
            <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-sm mb-8 leading-relaxed">
              Arlane Aguiar da Silva • 16 anos transformando sonhos em realidade com a excelência técnica do CETAM-AM.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/mimosdaayla._/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200 flex items-center justify-center border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all group">
                <Instagram className="w-5 h-5 text-slate-300 dark:text-slate-300 light:text-slate-700" />
              </a>
              <a href="https://br.pinterest.com/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200 flex items-center justify-center border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-red-500/50 hover:bg-red-500/10 transition-all group">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-slate-300 dark:fill-slate-300 light:fill-slate-700 transition-colors group-hover:fill-red-500" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.259 7.929-7.259 4.164 0 7.399 2.965 7.399 6.933 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.63-2.746-1.379l-.749 2.848c-.27 1.03-.999 2.324-1.488 3.12 1.066.329 2.193.509 3.363.509 6.621 0 11.988-5.367 11.988-11.987C24.005 5.367 18.638 0 12.017 0z"/>
                </svg>
              </a>
              <a href="https://www.facebook.com/arlaneaguiardasilva.silva" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200 flex items-center justify-center border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all group">
                <Facebook className="w-5 h-5 text-slate-300 dark:text-slate-300 light:text-slate-700" />
              </a>
              <a href="mailto:aylaaguiar289@gmail.com" className="w-10 h-10 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200 flex items-center justify-center border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all group">
                <Mail className="w-5 h-5 text-slate-300 dark:text-slate-300 light:text-slate-700" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white dark:text-white light:text-slate-900 font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm">
              <li><Link to="/sobre" className="hover:text-pink-500 transition-colors">Sobre a Arlane</Link></li>
              <li><Link to="/temas" className="hover:text-pink-500 transition-colors">Nossos Temas</Link></li>
              <li><Link to="/galeria" className="hover:text-pink-500 transition-colors">Galeria de Luxo</Link></li>
              <li><Link to="/" className="hover:text-pink-500 transition-colors">Calculadora de Sonhos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white dark:text-white light:text-slate-900 font-bold mb-6">Contato Direto</h4>
            <ul className="space-y-4 text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm">
              <li>Manaus - AM</li>
              <li>aylaaguiar289@gmail.com</li>
              <li className="pt-2">
                <span className="inline-block px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-bold border border-green-500/20 uppercase tracking-wider">
                  Disponível para Orçamentos
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 dark:border-white/5 light:border-slate-200 text-center text-slate-500 text-xs">
          <p>&copy; 2026 Mimos da Ayla. Todos os direitos reservados. Feito com excelência por Arlane Aguiar &amp; Hermes Agent.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

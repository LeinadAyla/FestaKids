import React, { ReactNode, useState } from 'react';
import { Sparkles, Instagram, Facebook, Mail, Sun, Moon, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Início', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Temas', path: '/temas' },
    { name: 'Galeria', path: '/galeria' },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-pink-500 selection:text-white transition-colors duration-300">
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-500/15 dark:bg-pink-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/15 dark:bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <header className="sticky top-0 z-50 px-6 py-4 backdrop-blur-md border-b border-pink-200/50 dark:border-white/10 bg-white/90 dark:bg-slate-950/90 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 bg-gradient-to-tr from-pink-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-pink-500/30"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">Mimos da Ayla</span>
              <span className="text-[10px] font-bold text-pink-600 dark:text-pink-400 uppercase tracking-[0.2em]">Premium FestaKids</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-bold transition-all hover:text-pink-600 dark:hover:text-pink-400 ${
                  location.pathname === item.path ? 'text-pink-600 dark:text-pink-400' : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/orcamento"
              className="px-5 py-2.5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white rounded-full text-sm font-extrabold shadow-md shadow-pink-500/20 transition-all transform hover:scale-105 active:scale-95"
            >
              Orçamento Já
            </Link>
            <Link
              to="/login"
              className="text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-sm font-bold text-purple-700 dark:text-purple-400 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
            >
              Registro
            </Link>

            <button
              onClick={toggleTheme}
              aria-label="Alternar Tema"
              className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-pink-500 flex items-center justify-center text-pink-600 dark:text-pink-400 hover:bg-pink-500 hover:text-white dark:hover:bg-pink-500 dark:hover:text-white transition-all shadow-md cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-purple-600" />}
            </button>
          </nav>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Alternar Tema"
              className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-pink-500 flex items-center justify-center text-pink-600 dark:text-pink-400 hover:bg-pink-500 hover:text-white dark:hover:bg-pink-500 dark:hover:text-white transition-all shadow-md cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-purple-600" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu Mobile"
              className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-slate-800 border border-pink-300 dark:border-pink-500/30 flex items-center justify-center text-pink-600 dark:text-pink-400 hover:bg-pink-500 hover:text-white transition-all shadow-sm cursor-pointer"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu with AnimatePresence */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden bg-white/95 dark:bg-slate-900/95 border-t border-pink-200 dark:border-white/10 px-6 py-6 mt-4 rounded-3xl shadow-2xl backdrop-blur-xl"
            >
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={`text-base font-extrabold transition-colors py-2 px-4 rounded-xl ${
                      location.pathname === item.path
                        ? 'bg-pink-500/10 text-pink-600 dark:text-pink-400'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="h-px bg-pink-200 dark:bg-white/10 my-2" />
                <Link
                  to="/orcamento"
                  onClick={closeMenu}
                  className="w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl text-center font-extrabold shadow-md shadow-pink-500/20"
                >
                  Orçamento Já
                </Link>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl text-center font-bold text-sm"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="py-2.5 bg-purple-600/20 text-purple-700 dark:text-purple-300 border border-purple-500/30 rounded-xl text-center font-bold text-sm"
                  >
                    Registro
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative">
        {children}
      </main>

      <footer className="mt-20 border-t border-slate-300 dark:border-white/10 bg-slate-200/80 dark:bg-slate-900/80 py-16 px-6 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-pink-600/20 rounded-2xl flex items-center justify-center border border-pink-500/40">
                <Sparkles className="w-7 h-7 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">Mimos da Ayla</h3>
            </div>
            <p className="text-slate-800 dark:text-slate-200 max-w-sm mb-8 leading-relaxed font-semibold text-sm">
              Arlane Aguiar da Silva • 16 anos transformando sonhos em realidade com a excelência técnica do CETAM-AM.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/mimosdaayla._/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-300/80 dark:bg-slate-800 flex items-center justify-center border border-slate-400/40 dark:border-slate-700 hover:border-pink-500 transition-all">
                <Instagram className="w-5 h-5 text-slate-800 dark:text-slate-200" />
              </a>
              <a href="https://www.facebook.com/arlaneaguiardasilva.silva" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-300/80 dark:bg-slate-800 flex items-center justify-center border border-slate-400/40 dark:border-slate-700 hover:border-blue-500 transition-all">
                <Facebook className="w-5 h-5 text-slate-800 dark:text-slate-200" />
              </a>
              <a href="mailto:aylaaguiar289@gmail.com" className="w-10 h-10 rounded-full bg-slate-300/80 dark:bg-slate-800 flex items-center justify-center border border-slate-400/40 dark:border-slate-700 hover:border-pink-500 transition-all">
                <Mail className="w-5 h-5 text-slate-800 dark:text-slate-200" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-extrabold mb-6">Explore</h4>
            <ul className="space-y-4 text-slate-800 dark:text-slate-200 font-semibold text-sm">
              <li><Link to="/sobre" className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors">Sobre a Arlane</Link></li>
              <li><Link to="/temas" className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors">Nossos Temas</Link></li>
              <li><Link to="/galeria" className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors">Galeria de Luxo</Link></li>
              <li><Link to="/" className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors">Calculadora de Sonhos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-extrabold mb-6">Contato Direto</h4>
            <ul className="space-y-4 text-slate-800 dark:text-slate-200 font-semibold text-sm">
              <li>Manaus - AM</li>
              <li>aylaaguiar289@gmail.com</li>
              <li className="pt-2">
                <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 rounded-full text-xs font-black border border-emerald-500/40 uppercase tracking-wider">
                  Disponível para Orçamentos
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-300 dark:border-white/10 text-center text-slate-700 dark:text-slate-400 text-xs font-semibold">
          <p>&copy; 2026 Mimos da Ayla. Todos os direitos reservados. Feito com excelência por Arlane Aguiar &amp; Hermes Agent.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;


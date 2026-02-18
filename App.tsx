
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Menu, X, Moon, Sun, Wind, Sparkles, Book, Headphones, Image as ImageIcon, History as HistoryIcon, MessageCircle } from 'lucide-react';
import HomePage from './pages/HomePage';
import TaoListPage from './pages/TaoListPage';
import OraclePage from './pages/OraclePage';
import EbookPage from './pages/EbookPage';
import PodcastPage from './pages/PodcastPage';
import MediaPage from './pages/MediaPage';
import StoriesPage from './pages/StoriesPage';
import AdminPage from './pages/AdminPage';
import MirrorTaoPage from './pages/MirrorTaoPage';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className={`min-h-screen flex flex-col transition-all duration-1000 ${darkMode ? 'bg-zen-darkBg text-white' : 'bg-zen-bg text-stone-800'}`}>
        
        {/* Navigation Bar */}
        <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-zen-border transition-all duration-500">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3 group" onClick={() => setMenuOpen(false)}>
              <div className="w-10 h-10 rounded-full bg-zen-jade/20 flex items-center justify-center group-hover:bg-zen-jade/40 transition-colors">
                <Wind className="text-zen-jade" size={24} />
              </div>
              <span className="text-xl font-display font-bold tracking-widest text-glow">A SABEDORIA DO SILÊNCIO</span>
            </Link>
            
            <div className="hidden lg:flex items-center space-x-10 text-[11px] uppercase tracking-[0.3em] font-medium opacity-70">
              <Link to="/tao" className="hover:text-zen-jade hover:opacity-100 transition-all">O Tao</Link>
              <Link to="/oraculo" className="hover:text-zen-jade hover:opacity-100 transition-all">Oráculo</Link>
              <Link to="/espelho" className="hover:text-zen-jade hover:opacity-100 transition-all flex items-center gap-1">
                <Sparkles size={14} className="text-zen-gold" /> Espelho
              </Link>
              <Link to="/podcast" className="hover:text-zen-jade hover:opacity-100 transition-all flex items-center gap-2">
                <Headphones size={14} /> Sintonizador
              </Link>
              <Link to="/galeria" className="hover:text-zen-jade hover:opacity-100 transition-all">Visuais</Link>
              <Link to="/historias" className="hover:text-zen-jade hover:opacity-100 transition-all">Legado</Link>
            </div>

            <div className="flex items-center space-x-5">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                {darkMode ? <Sun size={18} className="text-zen-gold" /> : <Moon size={18} />}
              </button>
              <button 
                className="lg:hidden p-2"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Overlay Menu */}
          {menuOpen && (
            <div className="lg:hidden fixed inset-0 top-20 bg-zen-bg dark:bg-zen-darkBg z-40 p-10 flex flex-col space-y-8 fade-in">
              <Link to="/tao" className="text-2xl font-display" onClick={() => setMenuOpen(false)}>O Tao Te Ching</Link>
              <Link to="/oraculo" className="text-2xl font-display" onClick={() => setMenuOpen(false)}>Oráculo Diário</Link>
              <Link to="/espelho" className="text-2xl font-display text-zen-jade" onClick={() => setMenuOpen(false)}>Espelho do Tao</Link>
              <Link to="/podcast" className="text-2xl font-display" onClick={() => setMenuOpen(false)}>Sintonizador de Áudio</Link>
              <Link to="/galeria" className="text-2xl font-display" onClick={() => setMenuOpen(false)}>Galeria Visual</Link>
              <Link to="/historias" className="text-2xl font-display" onClick={() => setMenuOpen(false)}>Histórias</Link>
            </div>
          )}
        </nav>

        {/* Content with dynamic padding for nav */}
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tao" element={<TaoListPage />} />
            <Route path="/oraculo" element={<OraclePage />} />
            <Route path="/espelho" element={<MirrorTaoPage />} />
            <Route path="/ebook" element={<EbookPage />} />
            <Route path="/podcast" element={<PodcastPage />} />
            <Route path="/galeria" element={<MediaPage />} />
            <Route path="/historias" element={<StoriesPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>

        <footer className="border-t border-zen-border py-16 px-6 glass mt-20">
          <div className="max-w-7xl mx-auto flex flex-col items-center space-y-8">
            <div className="text-center">
              <h3 className="font-display font-bold text-2xl mb-4 tracking-widest text-zen-jade">A SABEDORIA DO SILÊNCIO</h3>
              <p className="text-sm italic opacity-60 max-w-lg mx-auto leading-relaxed">
                "No vazio, tudo se torna útil. No silêncio, a verdade se revela."
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-[10px] uppercase tracking-widest font-bold opacity-50">
              <Link to="/tao" className="hover:text-zen-jade">O Livro</Link>
              <Link to="/oraculo" className="hover:text-zen-jade">O Oráculo</Link>
              <Link to="/espelho" className="hover:text-zen-jade">O Diálogo</Link>
              <Link to="/admin" className="hover:text-zen-jade">Guardião</Link>
            </div>
            <p className="text-[10px] opacity-40 uppercase tracking-[0.2em]">Tradução inspirada e curadoria filosófica do Caminho do Meio</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;

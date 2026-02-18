
import React from 'react';
import { Link } from 'react-router-dom';
import { Wind, Sparkles, ArrowRight, Play, BookOpen } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="fade-in relative">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1] opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-1/2 h-1/2 bg-zen-celestial/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-1/2 h-1/2 bg-zen-lilac/20 blur-[120px] rounded-full"></div>
      </div>

      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-32">
        <div className="max-w-5xl space-y-12">
          <header className="space-y-6">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="h-px w-12 bg-zen-jade"></div>
              <span className="text-xs uppercase tracking-[0.5em] font-bold text-zen-jade">O Fluxo Natural</span>
              <div className="h-px w-12 bg-zen-jade"></div>
            </div>
            <h1 className="text-7xl md:text-9xl font-display font-bold tracking-tighter text-glow leading-none">
              A Sabedoria <br /> <span className="italic font-normal opacity-70">do</span> Silêncio
            </h1>
            <p className="text-xl md:text-2xl font-serif italic max-w-2xl mx-auto leading-relaxed opacity-60">
              Mergulhe na profundidade do Tao Te Ching de Lao-Tsé através de uma experiência contemplativa moderna.
            </p>
          </header>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
            <Link 
              to="/tao" 
              className="group px-12 py-6 bg-zen-jade text-white rounded-full flex items-center space-x-4 shadow-2xl hover:scale-105 active:scale-95 transition-all text-sm font-bold uppercase tracking-widest"
            >
              <BookOpen size={18} />
              <span>Explorar os 81 Capítulos</span>
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link 
              to="/espelho" 
              className="px-12 py-6 glass border border-zen-border rounded-full flex items-center space-x-4 hover:border-zen-jade/50 transition-all text-sm font-bold uppercase tracking-widest"
            >
              <Sparkles size={18} className="text-zen-gold" />
              <span>Falar com o Tao</span>
            </Link>
          </div>

          <div className="pt-24 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
             <div className="space-y-4">
               <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-40">Diariamente</h4>
               <p className="font-serif italic text-lg leading-relaxed">O Oráculo gera uma nova visão visual e espiritual a cada amanhecer.</p>
             </div>
             <div className="space-y-4">
               <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-40">Profundidade</h4>
               <p className="font-serif italic text-lg leading-relaxed">Reflexões expandidas que conectam o antigo ao seu cotidiano moderno.</p>
             </div>
             <div className="space-y-4">
               <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-40">A Voz</h4>
               <p className="font-serif italic text-lg leading-relaxed">Leituras meditativas que acalmam o espírito e despertam a clareza.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Subtle Visual Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="relative group rounded-3xl overflow-hidden shadow-2xl aspect-video">
              <img src="https://picsum.photos/seed/flowing/1200/800" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <button className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-110 transition-all">
                    <Play size={32} className="text-white ml-2" fill="currentColor" />
                 </button>
              </div>
           </div>
           <div className="space-y-8">
              <h2 className="text-5xl font-display font-bold text-glow">Contemple a Natureza do Fluxo</h2>
              <p className="text-xl font-serif leading-loose opacity-70">
                O Tao é como a água: beneficia todas as coisas e não luta com nenhuma. 
                Ele flui para os lugares que as pessoas desprezam e, por isso, assemelha-se ao Caminho.
              </p>
              <Link to="/galeria" className="inline-flex items-center space-x-2 text-zen-jade font-bold uppercase tracking-widest text-xs border-b border-zen-jade pb-1 hover:opacity-70 transition-opacity">
                <span>Ver Meditações Visuais</span>
                <ArrowRight size={14} />
              </Link>
           </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

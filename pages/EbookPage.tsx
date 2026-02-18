
import React from 'react';
import { CHAPTERS } from '../constants';
import { Download, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

const EbookPage: React.FC = () => {
  const handleDownload = () => {
    alert('Gerando versão em PDF... Esta funcionalidade seria integrada a um serviço de PDF no servidor.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 fade-in">
      <header className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-5xl font-serif italic mb-2">E-Book do Tao</h2>
          <p className="text-zen-lightText italic">A edição completa e formatada para sua leitura contemplativa.</p>
        </div>
        <button 
          onClick={handleDownload}
          className="flex items-center space-x-3 px-8 py-4 bg-zen-text dark:bg-white dark:text-zen-darkBg text-white rounded-sm hover:opacity-90 transition-all shadow-xl"
        >
          <Download size={20} />
          <span className="font-bold uppercase tracking-widest text-xs">Baixar PDF Completo</span>
        </button>
      </header>

      <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-sm overflow-hidden border border-zen-border min-h-[800px] flex flex-col md:flex-row">
        {/* Sidebar/Table of Contents */}
        <aside className="w-full md:w-64 border-r border-zen-border p-6 bg-zen-bg dark:bg-gray-900 overflow-y-auto max-h-[300px] md:max-h-none scroll-hide">
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-50">Índice</h4>
          <ul className="space-y-4">
            {CHAPTERS.map(ch => (
              <li key={ch.id}>
                <button className="text-sm font-serif italic hover:text-zen-accent text-left transition-colors">
                  {ch.id}. {ch.title.replace('Capítulo ', '')}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Book Content */}
        <div className="flex-grow p-12 md:p-24 overflow-y-auto scroll-hide">
          <div className="max-w-2xl mx-auto space-y-32">
            <div className="text-center space-y-12 py-20">
              <h1 className="text-6xl font-serif italic">Tao Te Ching</h1>
              <p className="text-xl tracking-[0.4em] uppercase opacity-60">O Livro do Caminho e da Virtude</p>
              <div className="w-16 h-1 px-4 bg-zen-accent mx-auto"></div>
              <p className="text-lg italic font-light">Lao-Tsé</p>
            </div>

            {CHAPTERS.map(ch => (
              <article key={ch.id} className="space-y-12">
                <div className="text-center">
                  <span className="text-xs tracking-widest uppercase opacity-40">Capítulo {ch.id}</span>
                  <div className="h-px w-8 bg-zen-accent mx-auto my-4"></div>
                </div>
                <div className="prose dark:prose-invert mx-auto">
                  {ch.content.split('\n\n').map((p, i) => (
                    <p key={i} className="text-2xl font-serif italic leading-loose text-center">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between items-center text-xs tracking-widest uppercase opacity-50">
        <button className="flex items-center space-x-2 hover:text-zen-accent"><ChevronLeft size={16} /> <span>Anterior</span></button>
        <span>Página 1 de 81</span>
        <button className="flex items-center space-x-2 hover:text-zen-accent"><span>Próximo</span> <ChevronRight size={16} /></button>
      </div>
    </div>
  );
};

export default EbookPage;

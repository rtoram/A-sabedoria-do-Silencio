
import React, { useState } from 'react';
import { CHAPTERS } from '../constants';
import { generateReflection, speakWithGemini, downloadElementAsImage, shareContent } from '../services/ai';
import { Search, Sparkles, Loader2, Volume2, BookOpen, Download, Share2, ChevronDown, Wind } from 'lucide-react';

const TaoListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [reflections, setReflections] = useState<Record<number, string>>({});
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const filtered = CHAPTERS.filter(ch => 
    ch.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    ch.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpen = async (ch: typeof CHAPTERS[0]) => {
    if (selectedId === ch.id) {
      setSelectedId(null);
      return;
    }
    setSelectedId(ch.id);
    
    if (!reflections[ch.id]) {
      setLoadingId(ch.id);
      try {
        const text = await generateReflection(ch.id, ch.content);
        setReflections(prev => ({ ...prev, [ch.id]: text }));
      } catch (e) {
        console.error("Erro ao gerar reflexão", e);
      } finally {
        setLoadingId(null);
      }
    }
  };

  const handleSpeak = async (ch: typeof CHAPTERS[0]) => {
    setIsSpeaking(true);
    await speakWithGemini(`${ch.content}. Reflexão: ${reflections[ch.id] || ch.reflection}`);
    setIsSpeaking(false);
  };

  const handleDownload = async (id: number) => {
    await downloadElementAsImage(`branded-chapter-${id}`, `Tao-Capitulo-${id}`);
  };

  const handleShare = async (ch: typeof CHAPTERS[0]) => {
    await shareContent(`Tao Te Ching - Capítulo ${ch.id}`, ch.content);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-20 fade-in">
      <header className="text-center mb-24 space-y-6">
        <div className="inline-block p-4 rounded-full bg-zen-celestial/10 mb-4">
          <BookOpen className="text-zen-celestial" size={32} />
        </div>
        <h2 className="text-6xl font-display font-bold tracking-tight text-glow">O Tao Te Ching</h2>
        <p className="text-lg italic opacity-60 font-serif">Os 81 ensinamentos do Caminho e da Virtude.</p>
      </header>

      <div className="relative mb-20 max-w-2xl mx-auto">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zen-jade opacity-50" size={22} />
        <input 
          type="text" 
          placeholder="Busque por sabedoria..." 
          className="w-full pl-16 pr-8 py-5 glass border border-zen-border rounded-full focus:outline-none focus:ring-2 focus:ring-zen-jade/30 transition-all text-lg font-serif"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((ch) => (
          <div 
            key={ch.id} 
            className={`transition-all duration-700 rounded-[2.5rem] border bg-white/40 dark:bg-black/10 ${selectedId === ch.id ? 'col-span-1 md:col-span-2 border-zen-jade shadow-2xl scale-[1.01]' : 'border-zen-border hover:border-zen-jade/50 hover:shadow-lg'}`}
          >
            <button 
              onClick={() => handleOpen(ch)}
              className="w-full p-8 text-left flex items-center justify-between group"
            >
              <div className="flex items-center space-x-6">
                <span className="text-3xl font-display opacity-20 text-zen-jade">{ch.id.toString().padStart(2, '0')}</span>
                <span className="text-xl font-display tracking-widest">{ch.title}</span>
              </div>
              <ChevronDown className={`text-zen-jade transition-transform duration-500 ${selectedId === ch.id ? 'rotate-180' : ''}`} />
            </button>
            
            {selectedId === ch.id && (
              <div className="p-8 lg:p-12 border-t border-zen-border fade-in">
                {/* Elemento que será baixado com marca d'água */}
                <div id={`branded-chapter-${ch.id}`} className="bg-zen-bg p-12 rounded-[2rem] border border-zen-border mb-8 shadow-inner relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-5"><Wind size={100} /></div>
                   
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                    <div className="space-y-8">
                      <div className="font-serif italic text-2xl leading-[1.8] space-y-4 text-stone-800">
                        {ch.content.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                      </div>
                    </div>

                    <div className="space-y-6 bg-zen-jade/5 p-8 rounded-[2rem] border border-zen-jade/10">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-zen-jade">Reflexão Guiada</h4>
                      {loadingId === ch.id ? (
                        <div className="flex flex-col items-center justify-center py-10"><Loader2 className="animate-spin text-zen-jade" /></div>
                      ) : (
                        <div className="font-serif text-lg leading-relaxed text-stone-700">
                          {reflections[ch.id]?.split('\n').map((para, i) => <p key={i} className="mb-4">{para}</p>) || ch.reflection}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Rodapé Branded no Documento de Download */}
                  <div className="mt-12 pt-8 border-t border-zen-border flex items-center justify-between opacity-50">
                    <div className="flex items-center gap-2">
                       <Wind size={14} className="text-zen-jade" />
                       <span className="text-[10px] font-display tracking-[0.3em] text-zen-jade font-bold">A SABEDORIA DO SILÊNCIO</span>
                    </div>
                    <span className="text-[9px] font-serif italic">Tao Te Ching • Capítulo {ch.id}</span>
                  </div>
                </div>

                {/* Botões de Ação na Tela */}
                <div className="flex flex-wrap gap-6 items-center justify-center lg:justify-between">
                  <button 
                    onClick={() => handleSpeak(ch)}
                    disabled={isSpeaking}
                    className="flex items-center space-x-3 text-zen-jade hover:text-zen-gold transition-all uppercase tracking-[0.3em] text-[10px] font-bold"
                  >
                    <Volume2 size={18} className={isSpeaking ? 'animate-pulse text-zen-gold' : ''} />
                    <span>{isSpeaking ? 'Entoando...' : 'Ouvir'}</span>
                  </button>
                  
                  <div className="flex gap-6">
                    <button onClick={() => handleDownload(ch.id)} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-zen-jade/60 hover:text-zen-jade transition-all"><Download size={16} /> <span>Salvar</span></button>
                    <button onClick={() => handleShare(ch)} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-zen-jade/60 hover:text-zen-jade transition-all"><Share2 size={16} /> <span>Compartilhar</span></button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaoListPage;

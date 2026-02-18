
import React, { useState, useEffect } from 'react';
import { CHAPTERS } from '../constants';
import { generateOracleImage, speakWithGemini, downloadElementAsImage, shareContent } from '../services/ai';
import { RefreshCw, Download, Share2, Volume2, Loader2, Wind, Sparkles } from 'lucide-react';

const OraclePage: React.FC = () => {
  const [chapter, setChapter] = useState(CHAPTERS[Math.floor(Math.random() * CHAPTERS.length)]);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const refreshOracle = async () => {
    setLoading(true);
    const newChapter = CHAPTERS[Math.floor(Math.random() * CHAPTERS.length)];
    setChapter(newChapter);
    try {
      const url = await generateOracleImage(newChapter.content);
      setImageUrl(url);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refreshOracle(); }, []);

  const handleDownload = async () => {
    await downloadElementAsImage('oracle-card-branded', `Oraculo-Tao-Capitulo-${chapter.id}`);
  };

  const handleShare = async () => {
    await shareContent(
      `Sabedoria do Tao - Capítulo ${chapter.id}`, 
      `${chapter.content}\n\nReflexão: ${chapter.reflection}`
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 min-h-screen flex flex-col items-center justify-center fade-in">
      <header className="text-center mb-16 space-y-4">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-glow">Oráculo do Silêncio</h2>
        <p className="text-lg italic opacity-60 font-serif">A verdade que você busca já reside em você.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full max-w-6xl">
        {/* Card Completo para Download */}
        <div id="oracle-card-branded" className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border border-zen-border bg-zen-bg">
          {loading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zen-bg">
              <Loader2 className="animate-spin text-zen-jade mb-4" size={40} />
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Revelando o Caminho...</span>
            </div>
          ) : (
            <>
              {imageUrl && <img src={imageUrl} className="w-full h-full object-cover" alt="Arte Zen" />}
              
              {/* Overlay de Proteção para Leitura */}
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="w-full h-full border border-white/10 rounded-[2rem] flex flex-col items-center justify-center p-6 bg-black/5 backdrop-blur-[2px] relative">
                   <div className="space-y-6 max-w-[90%]">
                      <Sparkles size={24} className="text-zen-gold/80 mx-auto" />
                      
                      {/* Texto Completo Organizado */}
                      <div className="font-display italic leading-relaxed text-white drop-shadow-2xl overflow-y-auto max-h-[250px] scroll-hide">
                        {chapter.content.split('\n').map((line, idx) => (
                          <p key={idx} className={`${chapter.content.length > 250 ? 'text-xs md:text-sm' : 'text-sm md:text-lg'} mb-2`}>
                            {line}
                          </p>
                        ))}
                      </div>
                      
                      <div className="h-px w-12 bg-white/30 mx-auto mt-4"></div>
                      <p className="text-[10px] tracking-[0.5em] uppercase text-white/90 font-bold">
                        Capítulo {chapter.id} • Tao Te Ching
                      </p>
                   </div>

                   {/* Logo e Nome no Rodapé do Card (Discreto) */}
                   <div className="absolute bottom-6 flex flex-col items-center gap-1 opacity-60">
                     <div className="flex items-center gap-2">
                       <Wind size={10} className="text-white" />
                       <span className="text-[8px] font-display tracking-[0.4em] text-white">A SABEDORIA DO SILÊNCIO</span>
                     </div>
                   </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Informações de Apoio e Botões */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-zen-jade flex items-center gap-2">
               Essência do Ensinamento
            </h4>
            <div className="p-10 bg-zen-jade/5 rounded-[2.5rem] border border-zen-jade/10 italic text-xl font-serif leading-loose shadow-inner">
              "{chapter.reflection}"
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={refreshOracle}
              disabled={loading}
              className="flex-1 min-w-[200px] px-8 py-5 bg-zen-jade text-white rounded-full flex items-center justify-center space-x-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-50"
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
              <span className="text-xs font-bold uppercase tracking-widest">Nova Meditação</span>
            </button>
            <div className="flex gap-3">
              <button 
                onClick={() => { setIsSpeaking(true); speakWithGemini(chapter.content).then(() => setIsSpeaking(false)); }}
                disabled={isSpeaking}
                className={`p-5 glass border border-zen-border rounded-full hover:text-zen-gold transition-all ${isSpeaking ? 'text-zen-gold animate-pulse' : ''}`}
                title="Ouvir"
              >
                <Volume2 size={22} />
              </button>
              <button 
                onClick={handleDownload}
                className="p-5 glass border border-zen-border rounded-full hover:text-zen-jade transition-all" 
                title="Baixar Card"
              >
                <Download size={22} />
              </button>
              <button 
                onClick={handleShare}
                className="p-5 glass border border-zen-border rounded-full hover:text-zen-jade transition-all" 
                title="Compartilhar"
              >
                <Share2 size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OraclePage;

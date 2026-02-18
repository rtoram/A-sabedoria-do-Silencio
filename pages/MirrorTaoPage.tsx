
import React, { useState } from 'react';
import { generateTaoAdvice, downloadElementAsImage, shareContent } from '../services/ai';
import { Sparkles, MessageCircle, Send, Wind, Loader2, ArrowLeft, Download, Share2 } from 'lucide-react';

const MirrorTaoPage: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    try {
      const advice = await generateTaoAdvice(input);
      setResponse(advice);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 fade-in min-h-[80vh] flex flex-col">
      <header className="text-center mb-16 space-y-6">
        <div className="inline-block p-4 rounded-full bg-zen-gold/10 mb-4 animate-pulse">
          <Sparkles className="text-zen-gold" size={32} />
        </div>
        <h2 className="text-5xl font-display font-bold tracking-tight text-glow">O Espelho do Tao</h2>
        <p className="text-lg italic opacity-60 font-serif max-w-xl mx-auto">
          "Aquele que conhece os outros é sábio. Aquele que conhece a si mesmo é iluminado."
        </p>
      </header>

      <div className="flex-grow flex flex-col justify-center max-w-2xl mx-auto w-full">
        {!response ? (
          <form onSubmit={handleSubmit} className="space-y-8 fade-in">
            <div className="relative">
              <textarea 
                placeholder="O que inquieta seu espírito hoje? sussurre aqui..." 
                className="w-full h-48 p-10 glass border border-zen-border rounded-[2.5rem] focus:outline-none focus:ring-4 focus:ring-zen-jade/10 transition-all text-xl font-serif resize-none leading-relaxed shadow-inner"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button 
                type="submit"
                disabled={loading || !input.trim()}
                className="absolute bottom-6 right-6 p-5 bg-zen-jade text-white rounded-2xl shadow-xl hover:scale-105 transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : <Send size={24} />}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-12 fade-in">
            {/* Box de Resposta Organizada para Download */}
            <div id="branded-advice-doc" className="p-16 bg-zen-bg border border-zen-jade/20 rounded-[3rem] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Wind size={150} className="text-zen-jade" />
               </div>
               
               <div className="relative z-10">
                 <header className="flex items-center justify-between mb-12 pb-6 border-b border-zen-jade/10">
                    <div className="flex items-center gap-2">
                       <Wind size={14} className="text-zen-jade" />
                       <span className="text-[10px] font-display tracking-[0.4em] text-zen-jade font-bold uppercase">A SABEDORIA DO SILÊNCIO</span>
                    </div>
                    <span className="text-[8px] tracking-widest uppercase opacity-40">Documento de Orientação</span>
                 </header>

                 <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-zen-jade mb-8 flex items-center gap-2">
                   <MessageCircle size={14} /> Resposta do Silêncio
                 </h4>
                 
                 <div className="prose dark:prose-invert font-serif text-2xl italic leading-loose text-stone-800 space-y-8 mb-16">
                   {response.split('\n').map((para, i) => <p key={i}>{para}</p>)}
                 </div>

                 {/* Rodapé Branded do Documento */}
                 <footer className="pt-10 border-t border-stone-200 flex items-center justify-between opacity-50">
                    <span className="text-[8px] italic font-serif text-stone-500">Inspirado na filosofia do Tao Te Ching</span>
                    <span className="text-[8px] font-display tracking-[0.3em]">www.sabedoriadosilencio.com</span>
                 </footer>
               </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <button 
                onClick={() => { setResponse(null); setInput(''); }}
                className="flex items-center space-x-2 text-xs uppercase tracking-widest font-bold opacity-50 hover:opacity-100 transition-opacity"
              >
                <ArrowLeft size={16} /> <span>Nova Pergunta</span>
              </button>
              <div className="flex gap-6">
                <button onClick={() => downloadElementAsImage('branded-advice-doc', 'Conselho-do-Tao')} className="flex items-center space-x-2 text-xs uppercase tracking-widest font-bold text-zen-jade hover:text-zen-gold transition-all">
                  <Download size={18} /> <span>Salvar PDF/Img</span>
                </button>
                <button onClick={() => shareContent('Reflexão do Tao', response)} className="flex items-center space-x-2 text-xs uppercase tracking-widest font-bold text-zen-jade hover:text-zen-gold transition-all">
                  <Share2 size={18} /> <span>Compartilhar</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MirrorTaoPage;

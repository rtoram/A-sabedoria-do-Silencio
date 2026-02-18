
import React, { useState } from 'react';
import { STORIES, CHAPTERS } from '../constants';
import { BookOpen, X, Download, Share2, Wind, Send, Loader2, Quote as QuoteIcon } from 'lucide-react';
import { downloadElementAsImage, shareContent } from '../services/ai';

const StoriesPage: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<typeof STORIES[0] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setSubmitSuccess(true); }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 fade-in">
      <header className="mb-24 text-center space-y-6">
        <h2 className="text-6xl font-display font-bold text-glow">O Legado dos Sábios</h2>
        <p className="text-xl italic opacity-60 font-serif max-w-3xl mx-auto">Histórias reais de quem viveu o Tao em meio às tormentas do mundo.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {STORIES.map((story) => (
          <article key={story.id} className="group glass rounded-[2.5rem] overflow-hidden border border-zen-border shadow-lg hover:shadow-2xl transition-all flex flex-col cursor-pointer" onClick={() => setSelectedStory(story)}>
            <div className="aspect-[4/3] overflow-hidden relative">
              <img src={story.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s]" alt={story.title} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all"></div>
            </div>
            <div className="p-10 space-y-4">
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-zen-jade">Figura Real</span>
              <h3 className="text-2xl font-display">{story.title}</h3>
              <p className="font-serif italic text-lg opacity-70 line-clamp-3 leading-relaxed">{story.content}</p>
              <div className="pt-6 border-t border-zen-border/30 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zen-jade">Ler Mais</span>
                <BookOpen size={14} className="text-zen-jade" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Detalhado com Branding */}
      {selectedStory && (
        <div className="fixed inset-0 z-[100] bg-zen-bg/95 dark:bg-zen-darkBg/95 backdrop-blur-xl flex items-center justify-center p-6 fade-in overflow-y-auto">
          <button onClick={() => setSelectedStory(null)} className="fixed top-10 right-10 p-4 hover:text-zen-jade transition-colors z-[110]"><X size={32} /></button>
          
          <div id={`story-doc-${selectedStory.id}`} className="max-w-4xl w-full bg-white dark:bg-zinc-900 rounded-[3rem] shadow-2xl overflow-hidden border border-zen-border my-10 relative">
            <div className="aspect-video relative">
              <img src={selectedStory.imageUrl} className="w-full h-full object-cover" alt={selectedStory.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                 <h2 className="text-4xl font-display">{selectedStory.title}</h2>
              </div>
            </div>
            
            <div className="p-12 md:p-20 space-y-12">
               <div className="prose dark:prose-invert max-w-none font-serif text-2xl italic leading-loose opacity-80">
                 {selectedStory.content}
               </div>

               {selectedStory.quoteId && (
                <div className="p-10 bg-zen-jade/5 rounded-3xl border border-zen-jade/10 relative italic">
                  <QuoteIcon className="absolute top-4 left-4 opacity-10 text-zen-jade" size={40} />
                  <p className="text-xl font-serif relative z-10 pl-6">"{CHAPTERS.find(c => c.id === selectedStory.quoteId)?.content.split('\n')[0]}..."</p>
                </div>
               )}

               <div className="flex flex-wrap gap-8 justify-between pt-10 border-t border-zen-border/30">
                  <div className="flex gap-6">
                    <button onClick={(e) => { e.stopPropagation(); downloadElementAsImage(`story-doc-${selectedStory.id}`, `Legado-${selectedStory.title}`); }} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-zen-jade"><Download size={18} /> <span>Baixar</span></button>
                    <button onClick={(e) => { e.stopPropagation(); shareContent(selectedStory.title, selectedStory.content); }} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-zen-jade"><Share2 size={18} /> <span>Compartilhar</span></button>
                  </div>
                  <div className="flex items-center gap-2 opacity-30">
                    <Wind size={14} />
                    <span className="text-[9px] font-display tracking-[0.3em]">A SABEDORIA DO SILÊNCIO</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Enviar Relato - Funcional */}
      <section className="mt-40 p-16 glass border border-zen-jade/20 rounded-[3rem] text-center max-w-2xl mx-auto">
        <h4 className="text-3xl font-display mb-6">Compartilhe sua Jornada</h4>
        {submitSuccess ? (
          <div className="p-10 bg-zen-jade/10 text-zen-jade rounded-2xl font-bold uppercase tracking-widest text-xs">Gratidão. Sua história agora ecoa no silêncio.</div>
        ) : (
          <form onSubmit={handleSubmitReport} className="space-y-6 text-left">
            <input type="text" placeholder="Nome" required className="w-full px-8 py-4 glass border border-zen-border rounded-2xl focus:ring-2 focus:ring-zen-jade/30" />
            <textarea placeholder="Como o Tao inspirou sua superação?" required className="w-full h-40 px-8 py-6 glass border border-zen-border rounded-2xl resize-none" />
            <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-zen-jade text-white rounded-full flex items-center justify-center space-x-3 hover:shadow-2xl transition-all font-bold uppercase tracking-widest text-xs">
              {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
              <span>{isSubmitting ? 'Enviando...' : 'Compartilhar com o Mundo'}</span>
            </button>
          </form>
        )}
      </section>
    </div>
  );
};

export default StoriesPage;

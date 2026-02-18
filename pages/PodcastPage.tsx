
import React, { useState, useEffect } from 'react';
import { Play, Link as LinkIcon, Youtube, Music, Info, Wind, Loader2, Sparkles, ExternalLink, Headphones, History } from 'lucide-react';

interface MediaSource {
  type: 'spotify' | 'youtube' | 'unknown';
  id: string;
  originalUrl: string;
}

const PodcastPage: React.FC = () => {
  const [urlInput, setUrlInput] = useState('');
  const [activeMedia, setActiveMedia] = useState<MediaSource | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<MediaSource[]>([]);

  // Lógica de Engenharia para Parsing de URLs
  const parseUrl = (url: string): MediaSource => {
    if (url.includes('spotify.com')) {
      const parts = url.split('/');
      const id = parts[parts.length - 1].split('?')[0];
      const type = url.includes('playlist') ? 'playlist' : url.includes('album') ? 'album' : 'track';
      return { type: 'spotify', id: `${type}/${id}`, originalUrl: url };
    }
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let id = '';
      if (url.includes('v=')) {
        id = url.split('v=')[1].split('&')[0];
      } else {
        id = url.split('/').pop()?.split('?')[0] || '';
      }
      return { type: 'youtube', id, originalUrl: url };
    }
    return { type: 'unknown', id: '', originalUrl: url };
  };

  const handleTune = () => {
    if (!urlInput.trim()) return;
    setLoading(true);
    const source = parseUrl(urlInput);
    
    setTimeout(() => {
      if (source.type !== 'unknown') {
        setActiveMedia(source);
        setHistory(prev => [source, ...prev.filter(h => h.id !== source.id)].slice(0, 5));
        setUrlInput('');
      } else {
        alert('Por favor, insira um link válido do Spotify ou YouTube.');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 fade-in min-h-screen">
      <header className="mb-16 text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-display font-bold text-glow">Sintonizador do Silêncio</h2>
        <p className="text-lg italic opacity-60 font-serif max-w-2xl mx-auto">
          Conecte sua própria trilha de meditação ao fluxo do Tao.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Lado Esquerdo: Ferramenta de Inserção e Histórico */}
        <div className="lg:col-span-4 space-y-8">
          <section className="p-8 glass border border-zen-border rounded-[2.5rem] shadow-xl space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-zen-jade flex items-center gap-2">
              <LinkIcon size={14} /> Fonte de Sintonia
            </h3>
            
            <div className="space-y-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Cole link do Spotify ou YouTube..." 
                  className="w-full pl-6 pr-14 py-5 bg-white/50 dark:bg-black/20 border border-zen-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-zen-jade/30 transition-all font-serif italic text-sm"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTune()}
                />
                <button 
                  onClick={handleTune}
                  disabled={loading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-zen-jade text-white rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                </button>
              </div>
              <p className="text-[9px] text-center opacity-40 uppercase tracking-widest leading-relaxed">
                Suporta Playlists, Álbuns e Trilhas Individuais
              </p>
            </div>
          </section>

          {/* Histórico Recente */}
          {history.length > 0 && (
            <section className="p-8 glass border border-zen-border rounded-[2.5rem] shadow-lg fade-in">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 mb-6 flex items-center gap-2">
                <History size={14} /> Sintonias Recentes
              </h4>
              <div className="space-y-3">
                {history.map((h, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveMedia(h)}
                    className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-zen-jade/5 border border-transparent hover:border-zen-jade/10 transition-all text-left"
                  >
                    <div className={`p-2 rounded-lg ${h.type === 'spotify' ? 'bg-[#1DB954]/10 text-[#1DB954]' : 'bg-red-500/10 text-red-500'}`}>
                      {h.type === 'spotify' ? <Music size={16} /> : <Youtube size={16} />}
                    </div>
                    <span className="text-[11px] font-bold truncate opacity-60">
                      {h.type === 'spotify' ? 'Spotify Content' : 'YouTube Stream'}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Curadoria Fixa */}
          <section className="p-8 space-y-6">
             <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 mb-2">Canais de Sabedoria</h4>
             <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setUrlInput('https://open.spotify.com/playlist/37i9dQZF1DWZqd5Jv94rgS')} className="p-4 glass rounded-2xl text-[10px] font-bold hover:text-zen-jade transition-colors">ZEN CHILL</button>
                <button onClick={() => setUrlInput('https://www.youtube.com/watch?v=5qap5aO4i9A')} className="p-4 glass rounded-2xl text-[10px] font-bold hover:text-zen-jade transition-colors">LOFI TAO</button>
             </div>
          </section>
        </div>

        {/* Lado Direito: O Player / Dashboard Visual */}
        <div className="lg:col-span-8">
          <div className="relative group">
            {/* Efeitos de Glow Decorativos */}
            <div className="absolute -inset-4 bg-zen-jade/10 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            
            <div className="relative glass border border-zen-border rounded-[3rem] overflow-hidden shadow-2xl min-h-[500px] flex flex-col">
              
              {!activeMedia ? (
                <div className="flex-grow flex flex-col items-center justify-center p-20 text-center space-y-8">
                  <div className="w-32 h-32 rounded-full bg-zen-jade/5 flex items-center justify-center animate-pulse">
                    <Headphones size={48} className="text-zen-jade opacity-30" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-display opacity-60">Aguardando Frequência</h3>
                    <p className="text-sm font-serif italic opacity-40 max-w-xs mx-auto">
                      Insira um link ao lado para iniciar sua jornada sonora pelo silêncio.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex-grow flex flex-col fade-in">
                  {/* Header do Player Ativo */}
                  <div className="p-10 border-b border-zen-border flex items-center justify-between bg-white/30 dark:bg-black/10">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full animate-ping ${activeMedia.type === 'spotify' ? 'bg-[#1DB954]' : 'bg-red-500'}`}></div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-60">
                        Sintonizado via {activeMedia.type}
                      </span>
                    </div>
                    <button 
                      onClick={() => window.open(activeMedia.originalUrl, '_blank')}
                      className="p-2 hover:text-zen-jade transition-colors"
                    >
                      <ExternalLink size={18} />
                    </button>
                  </div>

                  {/* Área de Visualização/Embed */}
                  <div className="flex-grow flex items-center justify-center p-0 md:p-8">
                    <div className="w-full h-full min-h-[350px] md:min-h-[450px] rounded-[1.5rem] overflow-hidden shadow-inner border border-zen-border/30 bg-black/5">
                      {activeMedia.type === 'spotify' ? (
                        <iframe 
                          src={`https://open.spotify.com/embed/${activeMedia.id}`} 
                          width="100%" 
                          height="100%" 
                          frameBorder="0" 
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                          loading="lazy"
                          className="min-h-[450px]"
                        ></iframe>
                      ) : (
                        <iframe 
                          width="100%" 
                          height="100%" 
                          src={`https://www.youtube.com/embed/${activeMedia.id}?autoplay=1`} 
                          title="YouTube video player" 
                          frameBorder="0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                          allowFullScreen
                          className="min-h-[450px]"
                        ></iframe>
                      )}
                    </div>
                  </div>

                  {/* Footer Informativo do Player */}
                  <div className="p-8 px-12 bg-zen-jade/5 flex items-center justify-between text-zen-jade/60">
                     <div className="flex items-center gap-3">
                        <Wind size={16} className="animate-pulse" />
                        <span className="text-[9px] font-display tracking-[0.3em]">A SABEDORIA DO SILÊNCIO</span>
                     </div>
                     <span className="text-[9px] italic font-serif">Modo de Contemplação Ativo</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Dicas de UX Profissional */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="flex gap-4 opacity-50">
                <div className="mt-1"><Info size={16} /></div>
                <p className="text-[10px] leading-relaxed"><strong>Sincronização:</strong> O player se adapta automaticamente à fonte, mantendo a harmonia visual zen.</p>
             </div>
             <div className="flex gap-4 opacity-50">
                <div className="mt-1"><Info size={16} /></div>
                <p className="text-[10px] leading-relaxed"><strong>Privacidade:</strong> Seus links são processados localmente e não armazenamos seu histórico de audição.</p>
             </div>
             <div className="flex gap-4 opacity-50">
                <div className="mt-1"><Info size={16} /></div>
                <p className="text-[10px] leading-relaxed"><strong>Imersão:</strong> Recomendamos o uso de fones de ouvido para uma experiência de meditação completa.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PodcastPage;

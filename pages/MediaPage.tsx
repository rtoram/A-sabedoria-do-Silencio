
import React, { useState } from 'react';
import { MEDIA_GALLERY } from '../constants';
import { Film, Image as ImageIcon, Share2, Play, X, Wind } from 'lucide-react';

const MediaPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Meditações Visuais' | 'Natureza e Fluxo' | 'Citações Animadas'>('All');
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const categories = ['All', 'Meditações Visuais', 'Natureza e Fluxo', 'Citações Animadas'] as const;

  const filteredMedia = MEDIA_GALLERY.filter(item => filter === 'All' || item.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 fade-in">
      <header className="mb-20 text-center space-y-6">
        <h2 className="text-6xl font-display font-bold text-glow">Galeria do Fluxo</h2>
        <p className="text-xl italic opacity-60 font-serif max-w-2xl mx-auto">Contemple a harmonia entre o movimento e a quietude através de visuais meditativos.</p>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500 ${filter === cat ? 'bg-zen-jade text-white shadow-xl scale-105' : 'glass border border-zen-border hover:border-zen-jade/50 opacity-60 hover:opacity-100'}`}
          >
            {cat === 'All' ? 'O Todo' : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredMedia.map(item => (
          <div key={item.id} className="group relative glass rounded-[2rem] overflow-hidden border border-zen-border shadow-lg hover:shadow-2xl transition-all duration-700">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src={item.url.includes('.mp4') ? 'https://picsum.photos/seed/' + item.id + '/800/600' : item.url} 
                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100" 
                alt={item.title} 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all flex items-center justify-center">
                {item.type === 'video' && (
                  <button 
                    onClick={() => setSelectedVideo(item.url)}
                    className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center scale-90 group-hover:scale-100 transition-all border border-white/30"
                  >
                    <Play size={32} className="text-white ml-1" fill="currentColor" />
                  </button>
                )}
              </div>
              <div className="absolute top-6 left-6">
                <span className="px-4 py-1.5 glass text-[9px] uppercase tracking-[0.3em] font-bold rounded-full border border-white/20 text-white">
                  {item.category}
                </span>
              </div>
            </div>
            
            <div className="p-8 space-y-4">
              <h3 className="text-2xl font-display group-hover:text-zen-jade transition-colors">{item.title}</h3>
              <p className="font-serif italic text-lg opacity-60 leading-relaxed">{item.description}</p>
              
              <div className="pt-4 flex items-center justify-between border-t border-zen-border/30">
                <button className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.3em] text-zen-jade opacity-60 hover:opacity-100 transition-all">
                  <Share2 size={14} />
                  <span>Compartilhar</span>
                </button>
                <div className="opacity-20">
                   {item.type === 'video' ? <Film size={18} /> : <ImageIcon size={18} />}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 md:p-20 fade-in">
          <button 
            onClick={() => setSelectedVideo(null)}
            className="absolute top-10 right-10 p-4 text-white hover:text-zen-jade transition-colors"
          >
            <X size={48} />
          </button>
          <div className="w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative">
            <video 
              src={selectedVideo} 
              className="w-full h-full" 
              controls 
              autoPlay
            />
          </div>
          <div className="absolute bottom-10 left-10 flex items-center space-x-4 text-white opacity-40">
             <Wind size={24} className="animate-pulse" />
             <span className="text-xs uppercase tracking-[0.5em] font-bold">Contemplação Assistida</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaPage;

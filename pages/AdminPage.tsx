
import React, { useState } from 'react';
import { Settings, Upload, Music, Film, FileText, Layout, LogIn } from 'lucide-react';

const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'zen-admin') {
      setIsAuthenticated(true);
    } else {
      alert('Acesso negado. O silêncio aguarda a chave correta.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-white dark:bg-gray-800 border border-zen-border p-12 rounded-sm shadow-2xl max-w-md w-full space-y-8 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif italic">Área Administrativa</h2>
            <p className="text-xs uppercase tracking-widest opacity-50">Protegido pelo Silêncio</p>
          </div>
          <div className="space-y-4">
            <input 
              type="password" 
              placeholder="Chave de Acesso" 
              className="w-full px-4 py-3 bg-zen-bg dark:bg-gray-900 border border-zen-border rounded-sm focus:outline-none focus:ring-1 focus:ring-zen-accent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full py-3 bg-zen-accent text-white rounded-sm font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2">
              <LogIn size={16} />
              <span>Entrar</span>
            </button>
          </div>
          <p className="text-[10px] opacity-30 italic">Pista: a chave é "zen-admin"</p>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 fade-in">
      <header className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="text-5xl font-serif italic mb-2">Painel do Guardião</h2>
          <p className="text-zen-lightText italic">Gerencie o fluxo de sabedoria da aplicação.</p>
        </div>
        <button 
          onClick={() => setIsAuthenticated(false)}
          className="text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-500"
        >
          Encerrar Sessão
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Quick Stats */}
        <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Capítulos', value: '81', icon: FileText },
            { label: 'Episódios', value: '12', icon: Music },
            { label: 'Vídeos/Imagens', value: '45', icon: Film },
            { label: 'Histórias', value: '08', icon: Layout }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 border border-zen-border p-6 rounded-sm text-center">
              <stat.icon size={20} className="mx-auto mb-2 text-zen-accent opacity-50" />
              <div className="text-2xl font-serif italic">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest font-bold opacity-40">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Upload Forms Mockups */}
        <div className="bg-white dark:bg-gray-800 border border-zen-border p-8 rounded-sm space-y-6">
          <h3 className="flex items-center space-x-2 font-serif italic text-xl border-b border-zen-border pb-4">
            <Music size={18} />
            <span>Novo Podcast</span>
          </h3>
          <input type="text" placeholder="Título do Episódio" className="w-full p-2 border border-zen-border bg-zen-bg dark:bg-gray-900 rounded-sm" />
          <textarea placeholder="Descrição Curta" className="w-full p-2 border border-zen-border bg-zen-bg dark:bg-gray-900 rounded-sm h-24" />
          <div className="border-2 border-dashed border-zen-border p-4 text-center rounded-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900">
            <Upload size={20} className="mx-auto mb-2 opacity-50" />
            <span className="text-xs uppercase tracking-widest font-bold opacity-50">Upload Áudio (MP3)</span>
          </div>
          <button className="w-full py-2 bg-zen-accent text-white rounded-sm text-xs font-bold uppercase tracking-widest">Publicar Episódio</button>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-zen-border p-8 rounded-sm space-y-6">
          <h3 className="flex items-center space-x-2 font-serif italic text-xl border-b border-zen-border pb-4">
            <Film size={18} />
            <span>Nova Mídia</span>
          </h3>
          <select className="w-full p-2 border border-zen-border bg-zen-bg dark:bg-gray-900 rounded-sm text-sm">
            <option>Categoria: Meditações Visuais</option>
            <option>Categoria: Natureza e Fluxo</option>
            <option>Categoria: Citações Animadas</option>
          </select>
          <div className="border-2 border-dashed border-zen-border p-4 text-center rounded-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900">
            <Upload size={20} className="mx-auto mb-2 opacity-50" />
            <span className="text-xs uppercase tracking-widest font-bold opacity-50">Upload Imagem ou Vídeo</span>
          </div>
          <button className="w-full py-2 bg-zen-accent text-white rounded-sm text-xs font-bold uppercase tracking-widest">Adicionar à Galeria</button>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-zen-border p-8 rounded-sm space-y-6">
          <h3 className="flex items-center space-x-2 font-serif italic text-xl border-b border-zen-border pb-4">
            <Layout size={18} />
            <span>Nova História</span>
          </h3>
          <input type="text" placeholder="Título da História" className="w-full p-2 border border-zen-border bg-zen-bg dark:bg-gray-900 rounded-sm" />
          <textarea placeholder="Conteúdo da História" className="w-full p-2 border border-zen-border bg-zen-bg dark:bg-gray-900 rounded-sm h-24" />
          <button className="w-full py-2 bg-zen-accent text-white rounded-sm text-xs font-bold uppercase tracking-widest">Salvar Rascunho</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;

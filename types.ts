
export interface Chapter {
  id: number;
  title: string;
  content: string;
  reflection?: string;
}

export interface Quote {
  id: number;
  text: string;
  reflection: string;
  chapterId: number;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  description: string;
  duration: string;
  date: string;
  audioUrl: string;
  coverUrl: string;
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'image' | 'video';
  url: string;
  description: string;
  category: 'Meditações Visuais' | 'Natureza e Fluxo' | 'Citações Animadas';
}

export interface Story {
  id: string;
  title: string;
  content: string;
  quoteId: number;
  imageUrl: string;
}

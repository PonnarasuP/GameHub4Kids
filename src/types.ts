export interface Game {
  id: string;
  title: string;
  description: string;
  url: string;
  category: 'Relaxation' | 'Focus' | 'Problem Solving' | 'Emotion';
  thumbnail: string;
}

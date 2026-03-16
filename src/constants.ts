import { Game } from './types';

export const GAMES: Game[] = [
  {
    id: 'calm-garden',
    title: 'Calm Garden',
    description: 'A relaxing game where you plant seeds and watch them grow.',
    url: 'https://itch.io/embed-upload/1234567?color=333333',
    category: 'Relaxation',
    thumbnail: 'https://picsum.photos/seed/garden/300/200'
  },
  {
    id: 'mindful-maze',
    title: 'Mindful Maze',
    description: 'Navigate through a peaceful maze to find your focus.',
    url: 'https://itch.io/embed-upload/2345678?color=333333',
    category: 'Focus',
    thumbnail: 'https://picsum.photos/seed/maze/300/200'
  },
  {
    id: 'emotion-match',
    title: 'Emotion Match',
    description: 'Match the emojis to the feelings.',
    url: 'https://itch.io/embed-upload/3456789?color=333333',
    category: 'Emotion',
    thumbnail: 'https://picsum.photos/seed/emotion/300/200'
  }
];

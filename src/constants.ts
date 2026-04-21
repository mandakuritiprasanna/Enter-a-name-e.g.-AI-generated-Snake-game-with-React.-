import { Song } from './types';

export const TRACKS: Song[] = [
  {
    id: '1',
    title: 'Neon Odyssey',
    artist: 'Cyber Synth AI',
    url: 'https://actions.google.com/sounds/v1/science_fiction/glitchy_digital_interface.ogg',
    cover: 'https://picsum.photos/seed/neon1/400/400',
  },
  {
    id: '2',
    title: 'Midnight Grid',
    artist: 'Digital Runner',
    url: 'https://actions.google.com/sounds/v1/science_fiction/robotic_lifeform_breathing.ogg',
    cover: 'https://picsum.photos/seed/neon2/400/400',
  },
  {
    id: '3',
    title: 'Laser Pulse',
    artist: 'Neural Wave',
    url: 'https://actions.google.com/sounds/v1/science_fiction/teleport_arrival.ogg',
    cover: 'https://picsum.photos/seed/neon3/400/400',
  }
];

// Note: Using standard UI sounds as placeholders since I don't have actual mp3 music links that are reliable. 
// I'll try to find some better ones if possible, but these work for proof of concept.
// Actually, let's look for some longer loops if possible.

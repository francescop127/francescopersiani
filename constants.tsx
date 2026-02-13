import { SectionData, Project } from './types';
import projectsData from './data/projects.json';

export const SECTIONS: SectionData[] = [
  {
    id: 'home',
    title: 'THE APEX',
    subtitle: 'Vivid Expedition',
    animal: 'TIGER',
    animalIcon: '🐅',
    color: 'text-white',
    bgClass: 'bg-black',
    accentColor: '#2E5BFF',
    heroVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-sunlight-streaming-through-the-dense-jungle-40011-large.mp4'
    ]
  },
  {
    id: 'projects',
    title: 'THE HUNT',
    subtitle: 'Vanguard Portfolio',
    animal: 'PANTHER',
    animalIcon: '🐆',
    color: 'text-black',
    bgClass: 'bg-black',
    accentColor: '#FF5C00',
    heroVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-a-panther-climbing-a-tree-40024-large.mp4'
    ]
  },
  {
    id: 'about',
    title: 'THE VISION',
    subtitle: 'Meta-Strategy',
    animal: 'PARROT',
    animalIcon: '🦜',
    color: 'text-black',
    bgClass: 'bg-black',
    accentColor: '#FF00D6',
    heroVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-colorful-parrots-flying-over-a-jungle-40027-large.mp4'
    ]
  },
  {
    id: 'contact',
    title: 'THE CORE',
    subtitle: 'Direct Frequency',
    animal: 'SNAKE',
    animalIcon: '🐍',
    color: 'text-black',
    bgClass: 'bg-black',
    accentColor: '#ADFF00',
    heroVideos: [
      'https://assets.mixkit.co/videos/preview/mixkit-a-snake-gliding-through-jungle-leaves-40031-large.mp4'
    ]
  }
];

// 🎯 PROJECTS ora importati da JSON
export const PROJECTS: Project[] = projectsData as Project[];


import { SectionData, Project } from './types';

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

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'DEEP CREATOR',
    category: 'AI / PRODUCTION',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-neon-lines-and-shapes-22004-large.mp4',
    description: 'Forging high-impact creative solutions.',
    fullDescription: 'A tech community and production house of 250+ artists merging Generative AI with classic Art Direction to redefine the content lifecycle.',
    tech: ['AI Strategy', 'Art Direction', 'Web3'],
    color: 'bg-electric-blue',
    client: 'Internal',
    year: '2024'
  },
  {
    id: 'p2',
    title: 'ACID FLORA',
    category: 'IDENTITY / MOTION',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1200',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-animation-of-colorful-flowing-lines-21010-large.mp4',
    description: 'Psychedelic visual odyssey.',
    fullDescription: 'Brand identity system developed for the digital-first era. High-saturation motion graphics meet responsive design.',
    tech: ['GSAP', 'Next.js', 'Figma'],
    color: 'bg-vibrant-cyan',
    client: 'Eco-System',
    year: '2024'
  },
  {
    id: 'p3',
    title: 'THE VOID',
    category: '3D / WEBGL',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1200',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-holographic-interface-animation-22007-large.mp4',
    description: 'Cyber-jungle survival.',
    fullDescription: 'Interactive spatial experience exploring digital solitude. Pushing the boundaries of what the browser can render in real-time.',
    tech: ['WebGPU', 'WASM', 'Rust'],
    color: 'bg-hot-pink',
    client: 'Void Runner',
    year: '2025'
  }
];
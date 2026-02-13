
export type SectionId = 'home' | 'projects' | 'about' | 'contact';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  video: string;
  description: string;
  fullDescription: string;
  tech: string[];
  color: string;
  client: string;
  year: string;
}

export interface SectionData {
  id: SectionId;
  title: string;
  subtitle: string;
  animal: string;
  animalIcon: string;
  color: string;
  bgClass: string;
  accentColor: string;
  heroVideos: string[];
}

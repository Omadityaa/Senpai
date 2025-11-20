export type Theme = 'dark' | 'light';

export interface Stats {
  wholesomeness: number;
  chaos: number;
  bingeWatching: number;
  gaming: number;
  creativity: number;
}

export interface Archetype {
  id: string;
  name: string;
  description: string;
  baseColor: string;
  iconPath: string; // SVG path data or image URL
}

export interface UserProfile {
  id: string;
  name: string; // Display name (or hidden if low bond)
  archetypeId: string;
  level: number;
  bio: string;
  stats: Stats;
  tags: string[];
  avatarConfig: {
    hairColor: string;
    outfitColor: string;
    accessory: string;
  };
  prompts: { question: string; answer: string }[];
  topWaifus: string[];
  voiceIntroUrl?: string;
  guildId?: string;
}

export interface Match {
  id: string;
  targetUserId: string;
  compatibility: number;
  bondLevel: number;
  lastMessage?: string;
  lastActive: string;
  isNoticed: boolean; // "Liked"
  hasCrossedPaths: boolean; // "Matched"
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  type: 'text' | 'image' | 'dice' | 'trivia' | 'system';
  timestamp: string;
  metadata?: any;
}

export interface TriviaQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

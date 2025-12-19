
export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface MoodEntry {
  id: string;
  value: number; // 1-5
  note: string;
  tags: string[];
  timestamp: number;
}

export interface UserProfile {
  name: string;
  university: string;
  streak: number;
  lastMoodEntry?: number;
}

export enum AppRoute {
  DASHBOARD = 'dashboard',
  CHAT = 'chat',
  MOOD = 'mood',
  RESOURCES = 'resources',
  SETTINGS = 'settings'
}

export interface Resource {
  id: string;
  title: string;
  category: 'Stress' | 'Focus' | 'Sleep' | 'Social';
  type: 'article' | 'exercise' | 'audio';
  duration?: string;
  thumbnail: string;
}

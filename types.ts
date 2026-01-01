
export interface GeneratedItem {
  id: string;
  type: 'image' | 'video';
  prompt: string;
  url: string;
  createdAt: number;
  metadata?: any;
}

export interface ApiKey {
  id: string;
  name: string;
  value: string;
  createdAt: number;
  lastUsed?: number;
}

export interface UserState {
  credits: number;
  history: GeneratedItem[];
  isPremium: boolean;
  apiKeys: ApiKey[];
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

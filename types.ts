
export enum ServiceType {
  TEXT = 'TEXT',
  CALL = 'CALL',
  VIDEO = 'VIDEO',
  AI_CHAT = 'AI_CHAT'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: string;
  type: ServiceType;
  durationMinutes?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

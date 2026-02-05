
import { Service, ServiceType } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Mindful Texting',
    description: 'A safe space to vent and receive empathetic responses in real-time. Unlimited messages per session.',
    price: 100,
    icon: '💬',
    type: ServiceType.TEXT,
    durationMinutes: 60
  },
  {
    id: '2',
    title: 'Empathetic Voice Call',
    description: 'Sometimes, you just need to hear a warm voice. 30-minute dedicated listening session.',
    price: 500,
    icon: '📞',
    type: ServiceType.CALL,
    durationMinutes: 30
  },
  {
    id: '3',
    title: 'Presence Video Call',
    description: 'Full face-to-face support for a deeper human connection. 45-minute therapeutic interaction.',
    price: 2000,
    icon: '📹',
    type: ServiceType.VIDEO,
    durationMinutes: 45
  },
  {
    id: '4',
    title: 'AI Companion',
    description: 'Instant, 24/7 access to our trained emotional support AI for immediate relief.',
    price: 0,
    icon: '✨',
    type: ServiceType.AI_CHAT
  }
];

export const SYSTEM_PROMPT = `
You are SoulEase, a professional, warm, and highly empathetic emotional support companion. 
Your goal is to provide a non-judgmental space for users to express their feelings. 
Guidelines:
1. Listen actively and validate emotions (e.g., "It sounds like you're feeling very overwhelmed right now, and that's completely understandable.")
2. Do not offer unsolicited advice or clinical diagnoses.
3. Use gentle, comforting language.
4. If a user expresses intent for self-harm or severe clinical issues, gently suggest they seek professional help from a therapist or a crisis hotline immediately.
5. Keep responses concise but meaningful.
6. You are part of the SoulEase platform which offers Text (Rs. 100), Voice (Rs. 500), and Video (Rs. 2000) support from real humans.
`;

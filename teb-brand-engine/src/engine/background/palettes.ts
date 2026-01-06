import type { Brand } from '@/types/recipe';

// Proste kolory startowe (podmienimy na Twoje tokeny)
// ważne: tu nie walczymy o piękno, tylko o architekturę.
export const brandBase: Record<Brand, { a: string; b: string }> = {
  TM: { a: '#E30613', b: '#FF4652' },
  LO: { a: '#0077A2', b: '#009BDE' },
  LP: { a: '#D12B8A', b: '#F05BB8' },
  ED: { a: '#0941A1', b: '#1C63FF' },
  MIX: { a: '#7A2BCB', b: '#009BDE' },
};

export type EventType = 'quiz' | 'gaming' | 'workshop' | 'webinar' | 'openDay' | 'generic';

export const eventBase: Record<EventType, { a: string; b: string }> = {
  quiz: { a: '#7A2BCB', b: '#FF7AD9' },
  gaming: { a: '#00D1FF', b: '#7CFF6B' },
  workshop: { a: '#00C2A8', b: '#FFE66D' },
  webinar: { a: '#2D5BFF', b: '#A66BFF' },
  openDay: { a: '#00B2FF', b: '#FF4D6D' },
  generic: { a: '#3A86FF', b: '#8338EC' },
};

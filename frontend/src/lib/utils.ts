import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getLevelLabel(level: string): string {
  const labels: Record<string, string> = {
    A1_BEGINNER: 'A1 - Iniciante',
    A2_ELEMENTARY: 'A2 - Elementar',
    B1_INTERMEDIATE: 'B1 - Intermediário',
    B2_UPPER_INTERMEDIATE: 'B2 - Intermediário Avançado',
    C1_ADVANCED: 'C1 - Avançado',
    C2_PROFICIENT: 'C2 - Proficiente',
  };
  return labels[level] || level;
}

export function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    VOCABULARY: 'Vocabulário',
    GRAMMAR: 'Gramática',
    CONVERSATION: 'Conversação',
    READING: 'Leitura',
    WRITING: 'Escrita',
    LISTENING: 'Audição',
    MIXED: 'Misto',
  };
  return labels[type] || type;
}

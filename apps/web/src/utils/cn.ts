import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Função utilitária para combinar classes Tailwind CSS.
 * Usa clsx para condicionalmente aplicar classes e tailwind-merge para mesclar classes conflitantes.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

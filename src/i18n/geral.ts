import pt from '../conteudo/pt/geral';
import en from '../conteudo/en/geral';
import type { Idioma } from './idiomas';

export const geral: Record<Idioma, typeof pt> = { pt, en };

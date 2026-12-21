import { Fragment } from 'react';

/** Palabras de enlace que se componen en cursiva para dar ritmo editorial. */
const CONNECTORS = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y', 'en']);

interface ProjectWordmarkProps {
  name: string;
  /** Color del acento en cursiva: bronce profundo sobre claro, bronce satinado sobre oscuro. */
  tone?: 'light' | 'dark';
}

/**
 * Nombre del proyecto como logotipo tipográfico (reemplaza los logos antiguos):
 * serif ligera, palabras de enlace en cursiva bronce. "Torres *de* Luca",
 * "Portales *del* Río".
 */
export default function ProjectWordmark({ name, tone = 'dark' }: ProjectWordmarkProps) {
  const words = name.trim().split(/\s+/);
  const accent = tone === 'light' ? 'text-bronze-light' : 'text-bronze';

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && ' '}
          {CONNECTORS.has(word.toLowerCase()) && index > 0 && index < words.length - 1 ? (
            <em className={`font-light italic ${accent}`}>{word}</em>
          ) : (
            word
          )}
        </Fragment>
      ))}
    </>
  );
}

'use client';

import { useToast } from '@/contexts/ToastContext';
import Link from 'next/link';

interface ProgressCardProps {
  figurinhas: number;
  total: number;
  selos: number;
  missoesAtivas: number;
}

export default function ProgressCard({ figurinhas, total, selos, missoesAtivas }: ProgressCardProps) {
  const { showToast } = useToast();

  // Build step indicators (up to 5 steps shown)
  const steps = Array.from({ length: 5 }, (_, i) => {
    const stepNum = i + 1;
    if (stepNum <= figurinhas) return 'done';
    if (stepNum === figurinhas + 1) return 'current';
    return 'pending';
  });

  return (
    <div className="progress-card">
      <div className="progress-card-top">
        <div>
          <div className="progress-label">Seu álbum</div>
          <div className="progress-count">
            {figurinhas} <span>de {total} figurinhas</span>
          </div>
        </div>
        <Link href="/album" className="btn-album">Ver álbum →</Link>
      </div>

      <div className="steps">
        {steps.map((s, i) => (
          <div key={i} style={{ display: 'contents' }}>
            <div className={`step ${s}`}>
              {s === 'done' ? '✓' : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`step-line ${steps[i + 1] !== 'pending' && s === 'done' ? 'done' : ''}`} />
            )}
          </div>
        ))}
      </div>

      <div className="seals-info">
        <div className="seal-stat">🎖️ <span><strong>{selos}</strong> selos pra usar</span></div>
        <div className="seal-stat">🎯 <span><strong>{missoesAtivas}</strong> missões ativas</span></div>
      </div>
    </div>
  );
}

'use client';

import { useToast } from '@/contexts/ToastContext';

interface StickerCardProps {
  id: number;
  numero: number;
  nome: string;
  emoji: string;
  filled: boolean;
  onUse?: (id: number) => void;
}

export default function StickerCard({ id, numero, nome, emoji, filled, onUse }: StickerCardProps) {
  const { showToast } = useToast();

  const handleClick = () => {
    if (filled) {
      showToast(`${emoji} ${nome} · Figurinha ${numero} 💜`);
    } else if (onUse) {
      onUse(id);
    } else {
      showToast('Complete missões para ganhar este selo! 🎯');
    }
  };

  return (
    <div className={`sticker-card ${filled ? 'filled' : 'empty'}`} onClick={handleClick}>
      {filled && <div className="sticker-glow" />}
      {filled && <div className="filled-check">✓</div>}
      <div className="sticker-num">{numero}</div>
      <div className="sticker-art">{emoji}</div>
      <div className="sticker-name">{nome}</div>
    </div>
  );
}

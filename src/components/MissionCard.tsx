'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

interface MissionCardProps {
  id: number;
  titulo: string;
  descricao: string;
  emoji: string;
  iconeBg: string;
  selosRecompensa: number;
  completed: boolean;
  onCompleted: () => void;
}

export default function MissionCard({
  id, titulo, descricao, emoji, iconeBg, selosRecompensa, completed, onCompleted
}: MissionCardProps) {
  const [loading, setLoading] = useState(false);
  const { token, refreshUser } = useAuth();
  const { showToast } = useToast();

  const handleCompletar = async () => {
    if (completed || loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/missoes/${id}/completar`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        showToast(`🎉 Missão completa! +${selosRecompensa} ${selosRecompensa === 1 ? 'selo' : 'selos'} 💜`);
        await refreshUser();
        onCompleted();
      } else {
        showToast(data.error || 'Erro ao completar missão');
      }
    } catch {
      showToast('Erro de conexão');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`mission-card ${completed ? 'completed' : ''}`}>
      <div className="mission-icon" style={{ background: iconeBg }}>
        {emoji}
      </div>
      <div className="mission-info">
        <div className="mission-title">{titulo}</div>
        <div className="mission-desc">{descricao}</div>
        <div className={`mission-badge ${completed ? 'done' : ''}`}>
          {completed ? '✅ Completa' : `🎖️ Ganhe ${selosRecompensa} ${selosRecompensa === 1 ? 'selo' : 'selos'}`}
        </div>
      </div>
      <button
        className="btn-completar"
        onClick={handleCompletar}
        disabled={completed || loading}
      >
        {loading ? '⏳' : completed ? '✓' : 'Completar'}
      </button>
    </div>
  );
}

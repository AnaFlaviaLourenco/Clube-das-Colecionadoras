'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

interface CheckInDay {
  dia: number;
  label: string;
  status: 'done' | 'today' | 'pending';
  selos: number;
}

interface CheckInStripProps {
  days: CheckInDay[];
  todayDone: boolean;
  onCheckin: () => void;
}

export default function CheckInStrip({ days, todayDone, onCheckin }: CheckInStripProps) {
  const [loading, setLoading] = useState(false);
  const { token, refreshUser } = useAuth();
  const { showToast } = useToast();

  const handleCheckin = async () => {
    if (todayDone || loading) return;
    setLoading(true);
    try {
      const res = await fetch('/api/checkin', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        showToast(`✅ Check-in feito! +${data.selosGanhos} ${data.selosGanhos === 1 ? 'selo' : 'selos'} 💕`);
        await refreshUser();
        onCheckin();
      } else {
        showToast(data.error || 'Erro no check-in');
      }
    } catch {
      showToast('Erro de conexão');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="checkin-strip">
        {days.map((day) => (
          <div key={day.dia} className="checkin-day">
            <div className={`checkin-bubble ${day.status}`}>
              {day.status === 'done' ? '✓' : `+${day.selos}`}
            </div>
            <div className="checkin-label">{day.label}</div>
          </div>
        ))}
      </div>

      <button
        className="btn-red"
        onClick={handleCheckin}
        disabled={todayDone || loading}
      >
        {todayDone ? '✅ Check-in feito hoje!' : loading ? '⏳ Fazendo check-in...' : 'Fazer check-in 💕'}
      </button>
    </>
  );
}

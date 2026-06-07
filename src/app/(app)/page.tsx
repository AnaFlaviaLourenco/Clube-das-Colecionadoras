'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import BottomNav from '@/components/BottomNav';
import ProgressCard from '@/components/ProgressCard';
import CheckInStrip from '@/components/CheckInStrip';
import MissionCard from '@/components/MissionCard';

interface CheckInDay {
  dia: number;
  date: string;
  label: string;
  status: 'done' | 'today' | 'pending';
  selos: number;
}

interface Missao {
  id: number;
  titulo: string;
  descricao: string;
  emoji: string;
  iconeBg: string;
  categoria: string;
  selosRecompensa: number;
  completed: boolean;
}

const CATEGORIAS = ['Destaques', 'Romance', 'Fantasia', 'Clássicos'];

export default function HomePage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();

  const [checkinDays, setCheckinDays] = useState<CheckInDay[]>([]);
  const [todayDone, setTodayDone] = useState(false);
  const [missoes, setMissoes] = useState<Missao[]>([]);
  const [activeTab, setActiveTab] = useState('Destaques');
  const [missoesLoading, setMissoesLoading] = useState(true);
  const [totalMissoes, setTotalMissoes] = useState(0);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (!token) return;
    fetch('/api/checkin', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => {
        setCheckinDays(data.days || []);
        setTodayDone(data.todayDone || false);
      });
  }, [token]);

  useEffect(() => {
    if (!token) return;
    setMissoesLoading(true);
    const q = activeTab !== 'Destaques' ? `?categoria=${activeTab}` : '';
    fetch(`/api/missoes${q}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => {
        setMissoes(data.missoes || []);
        if (activeTab === 'Destaques') setTotalMissoes(data.missoes?.length || 0);
      })
      .finally(() => setMissoesLoading(false));
  }, [token, activeTab]);

  if (loading) {
    return <div className="loading-spinner">🌸</div>;
  }

  if (!user) return null;

  const activeMissoes = totalMissoes - (user?.missoesCount ?? 0);

  return (
    <div className="page-content">
      {/* HERO */}
      <div className="hero">
        <div className="glitter">
          <span /><span /><span /><span /><span /><span />
        </div>
        <div className="hero-label">✨ Lendo Sáficos presents</div>
        <h1 className="hero-title">
          Álbum<br /><em>Sáfico</em>
        </h1>
        <p className="hero-subtitle">Cole selos, complete missões e ganhe prêmios!</p>
        <div className="hero-mascot">🌸</div>
        <svg className="hero-wave" viewBox="0 0 430 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 60 Q107 0 215 30 Q322 60 430 10 L430 60 Z" fill="#FFF5F9" />
        </svg>
      </div>

      {/* PROGRESS CARD */}
      <ProgressCard
        figurinhas={user.figurinhasCount}
        total={12}
        selos={user.selos}
        missoesAtivas={Math.max(0, activeMissoes)}
      />

      {/* CHECK-IN */}
      <div className="section">
        <div className="section-head">
          <h2 className="section-title">Check-in diário</h2>
        </div>
        <p className="section-desc">A cada dia, mais selos pra você! 💕</p>
        <CheckInStrip
          days={checkinDays}
          todayDone={todayDone}
          onCheckin={() => setTodayDone(true)}
        />
      </div>

      {/* MISSÕES */}
      <div className="section" style={{ marginTop: 8 }}>
        <div className="section-head">
          <h2 className="section-title">Missões pra você</h2>
          <a href="/missoes" className="section-link">Ver todas</a>
        </div>

        <div className="tabs">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              className={`tab ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>
          Missões {activeTab}
        </h3>

        {missoesLoading ? (
          <div className="loading-spinner">🌸</div>
        ) : (
          missoes.slice(0, 4).map((m) => (
            <MissionCard
              key={m.id}
              {...m}
              onCompleted={() => {
                setMissoes((prev) =>
                  prev.map((x) => (x.id === m.id ? { ...x, completed: true } : x))
                );
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}

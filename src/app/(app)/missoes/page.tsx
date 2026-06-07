'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import BottomNav from '@/components/BottomNav';
import MissionCard from '@/components/MissionCard';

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

export default function MissoesPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [missoes, setMissoes] = useState<Missao[]>([]);
  const [activeTab, setActiveTab] = useState('Destaques');
  const [missoesLoading, setMissoesLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (!token) return;
    setMissoesLoading(true);
    const q = activeTab !== 'Destaques' ? `?categoria=${activeTab}` : '';
    fetch(`/api/missoes${q}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => setMissoes(data.missoes || []))
      .finally(() => setMissoesLoading(false));
  }, [token, activeTab]);

  if (loading) return <div className="loading-spinner">🌸</div>;
  if (!user) return null;

  const completedCount = missoes.filter((m) => m.completed).length;

  return (
    <div className="page-content">
      {/* HERO */}
      <div className="album-hero" style={{ padding: '50px 24px 80px' }}>
        <div className="glitter"><span /><span /><span /></div>
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: "'Dancing Script', cursive", color: 'rgba(255,255,255,0.85)', fontSize: 16, marginBottom: 4 }}>
            Lendo Sáficos
          </div>
          <h1 className="album-hero-title">Missões<br />& Desafios</h1>
          <p className="album-hero-sub">Complete missões e ganhe selos para o álbum 🎯</p>
        </div>
        <div className="seals-counter">
          <div className="seals-counter-num">{completedCount}/{missoes.length}</div>
          <div className="seals-counter-label">completas</div>
        </div>
        <svg style={{ position: 'absolute', bottom: -2, left: 0, right: 0, width: '100%', height: 50 }} viewBox="0 0 430 50" fill="none" preserveAspectRatio="none">
          <path d="M0 50 Q107 0 215 25 Q322 50 430 5 L430 50 Z" fill="#FFF5F9" />
        </svg>
      </div>

      {/* TABS */}
      <div className="section" style={{ paddingTop: 20 }}>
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

        {missoesLoading ? (
          <div className="loading-spinner">🌸</div>
        ) : missoes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-emoji">🎯</div>
            <div className="empty-state-title">Nenhuma missão aqui</div>
            <p>Tente outra categoria!</p>
          </div>
        ) : (
          missoes.map((m) => (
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

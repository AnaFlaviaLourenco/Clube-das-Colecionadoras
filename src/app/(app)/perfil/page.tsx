'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import BottomNav from '@/components/BottomNav';

interface RankingEntry {
  pos: number;
  nome: string;
  figurinhas: number;
  selos: number;
}

export default function PerfilPage() {
  const { user, loading, logout, token } = useAuth();
  const router = useRouter();
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [myPos, setMyPos] = useState<number | null>(null);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (!token || !user) return;
    fetch('/api/ranking', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => {
        setRanking(data.ranking || []);
        const myEntry = data.ranking?.find((r: RankingEntry) => r.nome === user.nome);
        setMyPos(myEntry?.pos ?? null);
      });
  }, [token, user]);

  if (loading) return <div className="loading-spinner">🌸</div>;
  if (!user) return null;

  const medalFor = (pos: number) => {
    if (pos === 1) return '🥇';
    if (pos === 2) return '🥈';
    if (pos === 3) return '🥉';
    return `#${pos}`;
  };

  const topClass = (pos: number) => {
    if (pos === 1) return 'top1';
    if (pos === 2) return 'top2';
    if (pos === 3) return 'top3';
    return '';
  };

  return (
    <div className="page-content">
      {/* HERO */}
      <div className="perfil-hero">
        <div className="glitter"><span /><span /><span /></div>
        <div className="perfil-avatar">
          {user.nome.charAt(0).toUpperCase()}
        </div>
        <div className="perfil-name">{user.nome}</div>
        <div className="perfil-email">{user.email}</div>
        <svg style={{ position: 'absolute', bottom: -2, left: 0, right: 0, width: '100%', height: 50 }} viewBox="0 0 430 50" fill="none" preserveAspectRatio="none">
          <path d="M0 50 Q107 0 215 25 Q322 50 430 5 L430 50 Z" fill="#FFF5F9" />
        </svg>
      </div>

      {/* STATS */}
      <div className="perfil-stats">
        <div className="perfil-stat-card">
          <div className="perfil-stat-num">{user.figurinhasCount}</div>
          <div className="perfil-stat-label">Figurinhas</div>
        </div>
        <div className="perfil-stat-card">
          <div className="perfil-stat-num">{user.selos}</div>
          <div className="perfil-stat-label">Selos</div>
        </div>
        <div className="perfil-stat-card">
          <div className="perfil-stat-num">{myPos ? medalFor(myPos) : '–'}</div>
          <div className="perfil-stat-label">Ranking</div>
        </div>
      </div>

      {/* RANKING */}
      <div className="section" style={{ marginTop: 8 }}>
        <div className="section-head">
          <h2 className="section-title">Ranking 🏆</h2>
        </div>

        {ranking.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-emoji">🏆</div>
            <div className="empty-state-title">Seja a primeira!</div>
            <p>Complete missões e cole figurinhas para entrar no ranking</p>
          </div>
        ) : (
          ranking.map((entry) => (
            <div
              key={entry.pos}
              className="ranking-item"
              style={entry.nome === user.nome ? { border: '2px solid var(--pink)', background: '#FFF5F9' } : {}}
            >
              <div className={`ranking-pos ${topClass(entry.pos)}`}>
                {medalFor(entry.pos)}
              </div>
              <div className="ranking-avatar">
                {entry.nome.charAt(0).toUpperCase()}
              </div>
              <div className="ranking-name">
                {entry.nome}
                {entry.nome === user.nome && <span style={{ color: 'var(--pink)', fontSize: 11, marginLeft: 4 }}>(você)</span>}
              </div>
              <div className="ranking-count">
                {entry.figurinhas} fig.
              </div>
            </div>
          ))
        )}
      </div>

      {/* LOGOUT */}
      <div className="section" style={{ marginTop: 16, paddingBottom: 16 }}>
        <button
          className="btn-red"
          style={{ background: 'linear-gradient(135deg, #7A5C82, #2D1B33)' }}
          onClick={logout}
        >
          Sair da conta
        </button>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import BottomNav from '@/components/BottomNav';
import StickerCard from '@/components/StickerCard';
import MissionCard from '@/components/MissionCard';

interface SearchResult {
  type: 'figurinha' | 'missao';
  id: number;
  nome?: string;
  titulo?: string;
  emoji: string;
  filled?: boolean;
  completed?: boolean;
  selosRecompensa?: number;
  iconeBg?: string;
  descricao?: string;
  numero?: number;
  categoria?: string;
}

export default function BuscaPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searched, setSearched] = useState(false);
  const [all, setAll] = useState<SearchResult[]>([]);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  // Load all data once
  useEffect(() => {
    if (!token) return;
    Promise.all([
      fetch('/api/album', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
      fetch('/api/missoes', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
    ]).then(([albumData, missoesData]) => {
      const figurinhas = (albumData.album || []).map((f: any) => ({ ...f, type: 'figurinha' }));
      const missoes = (missoesData.missoes || []).map((m: any) => ({ ...m, type: 'missao' }));
      setAll([...figurinhas, ...missoes]);
    });
  }, [token]);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim().length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }
    const lower = q.toLowerCase();
    const filtered = all.filter((item) => {
      const text = item.type === 'figurinha'
        ? `${item.nome} ${item.categoria}`
        : `${item.titulo} ${item.descricao} ${item.categoria}`;
      return text.toLowerCase().includes(lower);
    });
    setResults(filtered);
    setSearched(true);
  };

  if (loading) return <div className="loading-spinner">🌸</div>;
  if (!user) return null;

  return (
    <div className="page-content">
      {/* HEADER */}
      <div className="hero" style={{ padding: '50px 24px 80px' }}>
        <div className="glitter"><span /><span /><span /></div>
        <h1 className="hero-title" style={{ fontSize: 28 }}>Busca<br /><em>Sáfica</em></h1>
        <p className="hero-subtitle">Encontre figurinhas e missões 🔍</p>
        <svg className="hero-wave" viewBox="0 0 430 60" fill="none" preserveAspectRatio="none">
          <path d="M0 60 Q107 0 215 30 Q322 60 430 10 L430 60 Z" fill="#FFF5F9" />
        </svg>
      </div>

      <div className="search-bar" style={{ marginTop: -30, position: 'relative', zIndex: 10 }}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar figurinhas, missões..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          autoFocus
        />
      </div>

      <div className="section" style={{ paddingTop: 16 }}>
        {!searched ? (
          <div className="empty-state">
            <div className="empty-state-emoji">🌸</div>
            <div className="empty-state-title">O que você procura?</div>
            <p>Digite o nome de uma figurinha ou missão</p>
          </div>
        ) : results.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-emoji">😔</div>
            <div className="empty-state-title">Nada encontrado</div>
            <p>Tente outra busca</p>
          </div>
        ) : (
          <>
            <p className="section-desc">{results.length} resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}</p>

            {/* Figurinhas */}
            {results.filter((r) => r.type === 'figurinha').length > 0 && (
              <>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>Figurinhas</h3>
                <div className="sticker-grid" style={{ marginBottom: 24 }}>
                  {results
                    .filter((r) => r.type === 'figurinha')
                    .map((r) => (
                      <StickerCard
                        key={r.id}
                        id={r.id}
                        numero={r.numero!}
                        nome={r.nome!}
                        emoji={r.emoji}
                        filled={r.filled!}
                      />
                    ))}
                </div>
              </>
            )}

            {/* Missões */}
            {results.filter((r) => r.type === 'missao').length > 0 && (
              <>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>Missões</h3>
                {results
                  .filter((r) => r.type === 'missao')
                  .map((r) => (
                    <MissionCard
                      key={r.id}
                      id={r.id}
                      titulo={r.titulo!}
                      descricao={r.descricao!}
                      emoji={r.emoji}
                      iconeBg={r.iconeBg || 'linear-gradient(135deg,#FFD6E8,#F4C842)'}
                      selosRecompensa={r.selosRecompensa!}
                      completed={r.completed!}
                      onCompleted={() => {
                        setAll((prev) => prev.map((x) => x.id === r.id && x.type === 'missao' ? { ...x, completed: true } : x));
                        setResults((prev) => prev.map((x) => x.id === r.id && x.type === 'missao' ? { ...x, completed: true } : x));
                      }}
                    />
                  ))}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

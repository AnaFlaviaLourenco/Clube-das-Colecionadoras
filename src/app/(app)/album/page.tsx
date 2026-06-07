'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import BottomNav from '@/components/BottomNav';
import StickerCard from '@/components/StickerCard';

interface AlbumSticker {
  id: number;
  numero: number;
  nome: string;
  emoji: string;
  categoria: string;
  filled: boolean;
}

export default function AlbumPage() {
  const { user, token, loading, refreshUser } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const [album, setAlbum] = useState<AlbumSticker[]>([]);
  const [albumLoading, setAlbumLoading] = useState(true);
  const [colando, setColando] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (!token) return;
    fetch('/api/album', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => setAlbum(data.album || []))
      .finally(() => setAlbumLoading(false));
  }, [token]);

  const handleColar = async (figurinhaId: number) => {
    if (!user?.selos || user.selos < 1) {
      showToast('Você não tem selos suficientes! Complete missões 🎯');
      return;
    }
    setColando(true);
    try {
      const res = await fetch(`/api/album/${figurinhaId}/colar`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        showToast(`🌟 Figurinha colada! "${data.figurinha.nome}" 💜`);
        setAlbum((prev) =>
          prev.map((s) => (s.id === figurinhaId ? { ...s, filled: true } : s))
        );
        await refreshUser();
      } else {
        showToast(data.error || 'Erro ao colar figurinha');
      }
    } catch {
      showToast('Erro de conexão');
    } finally {
      setColando(false);
    }
  };

  if (loading || albumLoading) {
    return <div className="loading-spinner">🌸</div>;
  }

  if (!user) return null;

  const filledCount = album.filter((s) => s.filled).length;
  const hasSelos = (user.selos ?? 0) > 0;

  return (
    <div className="page-content">
      {/* ALBUM HERO */}
      <div className="album-hero">
        <div className="glitter">
          <span /><span /><span /><span />
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: "'Dancing Script', cursive", color: 'rgba(255,255,255,0.85)', fontSize: 16, marginBottom: 4 }}>
            Lendo Sáficos
          </div>
          <h1 className="album-hero-title">
            Álbum das<br />Heroínas Sáficas
          </h1>
          <p className="album-hero-sub">Coleção 2025 · Edição Especial Pride 🏳️‍🌈</p>
        </div>

        <div className="seals-counter">
          <div className="seals-counter-num">{user.selos ?? 0}</div>
          <div className="seals-counter-label">selos pra usar</div>
        </div>

        <svg style={{ position: 'absolute', bottom: -2, left: 0, right: 0, width: '100%', height: 50 }} viewBox="0 0 430 50" fill="none" preserveAspectRatio="none">
          <path d="M0 50 Q107 0 215 25 Q322 50 430 5 L430 50 Z" fill="#FFF5F9" />
        </svg>
      </div>

      {/* INFO BAR */}
      <div className="sticker-info-bar">
        <div className="sticker-info-text">
          Você tem <strong>{user.selos ?? 0} selos</strong> pra usar
        </div>
        <button
          className={`btn-usar ${hasSelos ? 'ready' : ''}`}
          onClick={() => hasSelos ? showToast('Clique em uma figurinha vazia para colá-la! 💕') : showToast('Complete missões para ganhar selos 🎯')}
        >
          {hasSelos ? 'Usar selos' : 'Sem selos'}
        </button>
      </div>

      {/* STICKER GRID */}
      <div className="grid-section">
        <div className="grid-section-title">
          Heroínas & Casais 📖 ({filledCount}/{album.length})
        </div>
        <div className="sticker-grid">
          {album.map((sticker) => (
            <StickerCard
              key={sticker.id}
              {...sticker}
              onUse={hasSelos && !sticker.filled ? handleColar : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

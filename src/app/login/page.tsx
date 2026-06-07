'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const { login, register } = useAuth();

  const [mode, setMode]           = useState<'login' | 'register'>('login');
  const [apelido, setApelido]     = useState('');
  const [email, setEmail]         = useState('');
  const [senha, setSenha]         = useState('');
  const [mural, setMural]         = useState(false);
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [enviado, setEnviado]     = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let result;
      if (mode === 'login') {
        result = await login(email, senha);
      } else {
        if (!apelido.trim()) {
          setError('Informe seu apelido');
          return;
        }
        result = await register(apelido.trim(), email, senha, mural);
        if (!result.error) setEnviado(true);
      }
      if (result?.error) setError(result.error);
    } finally {
      setLoading(false);
    }
  };

  if (enviado) {
    return (
      <div className="login-page">
        <div className="login-hero">
          <div className="login-logo">🌸</div>
          <h1 className="login-title">Confirme seu e-mail</h1>
          <p className="login-subtitle">
            Enviamos um link de confirmação para <strong>{email}</strong>.<br />
            Verifique sua caixa de entrada!
          </p>
        </div>
        <div className="login-card" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-soft)', fontSize: 14, marginBottom: 20 }}>
            Após confirmar, você será redirecionada automaticamente.
          </p>
          <button
            className="btn-primary"
            onClick={() => { setEnviado(false); setMode('login'); }}
          >
            Ir para o login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-hero">
        <div className="login-logo">🌸</div>
        <h1 className="login-title">Meu Álbum Sáfico</h1>
        <p className="login-subtitle">Colecione seus surtos literários.</p>
      </div>

      <div className="login-card">
        <h2>{mode === 'login' ? 'Entrar na conta' : 'Criar conta'}</h2>

        {error && <div className="error-msg">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">Apelido ou nome</label>
              <input
                type="text"
                className="form-input"
                placeholder="Como quer ser chamada?"
                value={apelido}
                onChange={(e) => setApelido(e.target.value)}
                required
                maxLength={40}
                autoComplete="nickname"
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">E-mail</label>
            <input
              type="email"
              className="form-input"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Senha</label>
            <input
              type="password"
              className="form-input"
              placeholder={mode === 'register' ? 'Mínimo 6 caracteres' : '••••••••'}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              minLength={6}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            />
          </div>

          {mode === 'register' && (
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, margin: '12px 0 20px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={mural}
                onChange={(e) => setMural(e.target.checked)}
                style={{ marginTop: 3, flexShrink: 0, accentColor: 'var(--pink)', width: 16, height: 16 }}
              />
              <span style={{ fontSize: 13, color: 'var(--text-soft)', lineHeight: 1.4 }}>
                Quero aparecer no mural de colecionadoras com meu apelido e progresso
              </span>
            </label>
          )}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading
              ? '⏳ Aguarde...'
              : mode === 'login'
              ? 'Entrar 💜'
              : 'Criar conta 🌸'}
          </button>
        </form>

        <div className="login-switch">
          {mode === 'login' ? (
            <>
              Não tem conta?{' '}
              <button onClick={() => { setMode('register'); setError(''); }}>
                Criar agora
              </button>
            </>
          ) : (
            <>
              Já tem conta?{' '}
              <button onClick={() => { setMode('login'); setError(''); }}>
                Entrar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

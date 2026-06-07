-- ============================================================
--  MEU ÁLBUM SÁFICO · Lendo Sáficos
--  Schema completo para Supabase (PostgreSQL)
--  Execute no Supabase Dashboard → SQL Editor
-- ============================================================

-- ──────────────────────────────────────────────
-- EXTENSÕES
-- ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "unaccent";   -- para comparação de respostas sem acento

-- ──────────────────────────────────────────────
-- TIPOS / ENUMS
-- ──────────────────────────────────────────────
CREATE TYPE figurinha_tipo AS ENUM ('quiz', 'sortida', 'ls', 'frase');
CREATE TYPE elemento_tipo  AS ENUM ('cor', 'selo', 'icone', 'moldura', 'carimbo', 'tema');
CREATE TYPE codigo_tipo    AS ENUM ('resgate', 'bonus', 'doacao');
CREATE TYPE acao_tipo      AS ENUM ('whatsapp', 'instagram', 'tiktok', 'x', 'compartilhar');
CREATE TYPE obtida_por     AS ENUM ('quiz', 'codigo', 'clique', 'doacao', 'recompensa');

-- ──────────────────────────────────────────────
-- PROFILES (estende auth.users)
-- ──────────────────────────────────────────────
CREATE TABLE profiles (
  id                 UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  apelido            TEXT        NOT NULL,
  pagina_id          TEXT        UNIQUE NOT NULL,   -- slug único ex: "48291"
  avatar_id          TEXT        DEFAULT 'avatar1',
  aparece_no_mural   BOOLEAN     DEFAULT false,
  poster_final_url   TEXT,
  created_at         TIMESTAMPTZ DEFAULT NOW(),
  updated_at         TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────
-- CATÁLOGO DE FIGURINHAS (mestre, 60 itens)
-- ──────────────────────────────────────────────
CREATE TABLE figurinhas (
  id                INTEGER     PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  numero            INTEGER     UNIQUE NOT NULL CHECK (numero BETWEEN 1 AND 60),
  tipo              figurinha_tipo NOT NULL,
  nome              TEXT        NOT NULL,
  autora            TEXT,                           -- para figurinhas de livros
  subtitulo         TEXT,                           -- subtítulo ou tagline
  capa_url          TEXT,                           -- imagem desbloqueada
  capa_bloqueada_url TEXT,                          -- silhueta/placeholder
  -- QUIZ (apenas tipo = 'quiz')
  pergunta_1        TEXT,
  pergunta_2        TEXT,
  resposta_1        TEXT,
  resposta_2        TEXT,
  variacoes_1       JSONB       DEFAULT '[]',       -- ["resposta aceita", "outra variação"]
  variacoes_2       JSONB       DEFAULT '[]',
  link_amazon       TEXT,                           -- link afiliado
  -- RARIDADE (para ls e frase)
  raridade          TEXT        DEFAULT 'comum',    -- 'comum' | 'rara' | 'especial'
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────
-- FIGURINHAS DA USUÁRIA
-- ──────────────────────────────────────────────
CREATE TABLE usuario_figurinhas (
  id               UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  figurinha_id     INTEGER     NOT NULL REFERENCES figurinhas(id),
  autografada      BOOLEAN     DEFAULT false,       -- versão autografada (5% chance no quiz)
  quantidade       INTEGER     DEFAULT 1            CHECK (quantidade >= 1),
  tipo_obtida      obtida_por  NOT NULL,
  desbloqueada_em  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, figurinha_id)
  -- quantidade > 1 significa que há repetidas
);

-- ──────────────────────────────────────────────
-- PROGRESSO DO QUIZ POR FIGURINHA
-- ──────────────────────────────────────────────
CREATE TABLE quiz_progresso (
  id                UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID    NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  figurinha_id      INTEGER NOT NULL REFERENCES figurinhas(id),
  pergunta_sorteada INTEGER NOT NULL CHECK (pergunta_sorteada IN (1, 2)),
  erros_hoje        INTEGER DEFAULT 0  CHECK (erros_hoje BETWEEN 0 AND 3),
  data_erros        DATE    DEFAULT CURRENT_DATE,   -- reseta no dia seguinte
  desbloqueada      BOOLEAN DEFAULT false,
  UNIQUE(user_id, figurinha_id)
);

-- ──────────────────────────────────────────────
-- LIMITE DIÁRIO DO QUIZ (4 desbloqueios/dia)
-- ──────────────────────────────────────────────
CREATE TABLE quiz_diario (
  id            UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID    NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  data          DATE    NOT NULL DEFAULT CURRENT_DATE,
  desbloqueios  INTEGER DEFAULT 0 CHECK (desbloqueios BETWEEN 0 AND 4),
  UNIQUE(user_id, data)
);

-- ──────────────────────────────────────────────
-- CÓDIGOS DE RESGATE / DOAÇÃO / BÔNUS
-- ──────────────────────────────────────────────
CREATE TABLE codigos (
  id               UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  codigo           TEXT        UNIQUE NOT NULL,
  tipo             codigo_tipo NOT NULL,
  -- Para códigos de pool (resgate/bônus):
  pool_figurinhas  JSONB       DEFAULT '[]',        -- [figurinha_id, figurinha_id, ...]
  -- Para código de doação específica:
  figurinha_id     INTEGER     REFERENCES figurinhas(id),
  criado_por       UUID        REFERENCES profiles(id),   -- doadora
  expira_em        TIMESTAMPTZ,
  ativo            BOOLEAN     DEFAULT true,
  usos_maximos     INTEGER     DEFAULT 1,
  usos_atuais      INTEGER     DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ──────────────────────────────────────────────
-- CONTROLE DE USO DE CÓDIGOS
-- ──────────────────────────────────────────────
CREATE TABLE codigo_usos (
  id                    UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  codigo_id             UUID        NOT NULL REFERENCES codigos(id),
  user_id               UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  figurinha_recebida_id INTEGER     REFERENCES figurinhas(id),
  usado_em              TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(codigo_id, user_id)
);

-- ──────────────────────────────────────────────
-- ELEMENTOS PERSONALIZADOS DO ÁLBUM
-- ──────────────────────────────────────────────
CREATE TABLE elementos_personalizados (
  id             INTEGER       PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  tipo           elemento_tipo NOT NULL,
  nome           TEXT          NOT NULL,
  descricao      TEXT,
  valor          JSONB,                             -- { "hex": "#FF4D8D" } ou { "url": "..." }
  disponivel_em  DATE,                              -- quando foi liberado (nulo = sempre disponível)
  ativo          BOOLEAN       DEFAULT true,
  created_at     TIMESTAMPTZ   DEFAULT NOW()
);

-- ──────────────────────────────────────────────
-- ELEMENTOS DESBLOQUEADOS POR USUÁRIA
-- ──────────────────────────────────────────────
CREATE TABLE usuario_elementos (
  id               UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  elemento_id      INTEGER     NOT NULL REFERENCES elementos_personalizados(id),
  desbloqueado_em  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, elemento_id)
);

-- ──────────────────────────────────────────────
-- AÇÕES DE CLIQUE (WhatsApp, redes sociais)
-- ──────────────────────────────────────────────
CREATE TABLE acoes_clique (
  id           INTEGER    PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  tipo         acao_tipo  NOT NULL,
  nome         TEXT       NOT NULL,
  descricao    TEXT,
  link         TEXT,
  figurinha_id INTEGER    REFERENCES figurinhas(id),  -- figurinha que a ação libera
  ativo        BOOLEAN    DEFAULT true,
  ordem        INTEGER    DEFAULT 0
);

-- ──────────────────────────────────────────────
-- AÇÕES COMPLETADAS POR USUÁRIA
-- ──────────────────────────────────────────────
CREATE TABLE usuario_acoes (
  id            UUID       PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID       NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  acao_id       INTEGER    NOT NULL REFERENCES acoes_clique(id),
  completada_em TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, acao_id)
);

-- ──────────────────────────────────────────────
-- MARCOS DE PROGRESSO (liberam figurinhas)
-- ──────────────────────────────────────────────
CREATE TABLE recompensas_progresso (
  id                INTEGER NOT NULL PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  tipo_gatilho      TEXT    NOT NULL,               -- 'quiz_total' | 'total_geral'
  quantidade_gatilho INTEGER NOT NULL,              -- ex: 5, 10, 30, 45, 60
  figurinha_id      INTEGER NOT NULL REFERENCES figurinhas(id),
  descricao         TEXT,
  ativo             BOOLEAN DEFAULT true,
  UNIQUE(tipo_gatilho, quantidade_gatilho)
);

-- ──────────────────────────────────────────────
-- RECOMPENSAS JÁ RECLAMADAS POR USUÁRIA
-- ──────────────────────────────────────────────
CREATE TABLE usuario_recompensas (
  id               UUID    PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID    NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  recompensa_id    INTEGER NOT NULL REFERENCES recompensas_progresso(id),
  desbloqueada_em  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, recompensa_id)
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE profiles                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuario_figurinhas       ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_progresso           ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_diario              ENABLE ROW LEVEL SECURITY;
ALTER TABLE codigos                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE codigo_usos              ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuario_elementos        ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuario_acoes            ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuario_recompensas      ENABLE ROW LEVEL SECURITY;

-- Tabelas públicas (somente leitura sem auth)
ALTER TABLE figurinhas               ENABLE ROW LEVEL SECURITY;
ALTER TABLE elementos_personalizados ENABLE ROW LEVEL SECURITY;
ALTER TABLE acoes_clique             ENABLE ROW LEVEL SECURITY;
ALTER TABLE recompensas_progresso    ENABLE ROW LEVEL SECURITY;

-- ── PROFILES ──
CREATE POLICY "Perfis visíveis publicamente"
  ON profiles FOR SELECT USING (true);

CREATE POLICY "Usuária cria seu perfil"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Usuária atualiza seu perfil"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- ── USUARIO_FIGURINHAS ──
CREATE POLICY "Figurinhas visíveis pelo dono"
  ON usuario_figurinhas FOR SELECT USING (auth.uid() = user_id);

-- Perfis no mural são públicos (apenas id + apelido + progresso)
CREATE POLICY "Figurinhas de mural visíveis publicamente"
  ON usuario_figurinhas FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = usuario_figurinhas.user_id
        AND p.aparece_no_mural = true
    )
  );

CREATE POLICY "Usuária insere suas figurinhas"
  ON usuario_figurinhas FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuária atualiza suas figurinhas"
  ON usuario_figurinhas FOR UPDATE USING (auth.uid() = user_id);

-- ── QUIZ ──
CREATE POLICY "Quiz progresso do dono"
  ON quiz_progresso FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuária insere quiz progresso"
  ON quiz_progresso FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Usuária atualiza quiz progresso"
  ON quiz_progresso FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Quiz diário do dono"
  ON quiz_diario FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuária insere quiz diário"
  ON quiz_diario FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Usuária atualiza quiz diário"
  ON quiz_diario FOR UPDATE USING (auth.uid() = user_id);

-- ── CÓDIGOS ──
CREATE POLICY "Códigos ativos visíveis por qualquer autenticada"
  ON codigos FOR SELECT TO authenticated USING (ativo = true);

CREATE POLICY "Usuária cria código de doação"
  ON codigos FOR INSERT WITH CHECK (auth.uid() = criado_por);

CREATE POLICY "Criadora atualiza código de doação"
  ON codigos FOR UPDATE USING (auth.uid() = criado_por);

-- ── CODIGO_USOS ──
CREATE POLICY "Uso de código visível pelo usuário"
  ON codigo_usos FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuária registra uso de código"
  ON codigo_usos FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ── ELEMENTOS ──
CREATE POLICY "Elementos públicos visíveis por todos"
  ON elementos_personalizados FOR SELECT USING (true);
CREATE POLICY "Elementos do usuário"
  ON usuario_elementos FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuária adiciona elemento"
  ON usuario_elementos FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ── AÇÕES ──
CREATE POLICY "Ações visíveis por todos"
  ON acoes_clique FOR SELECT USING (true);
CREATE POLICY "Ações do usuário"
  ON usuario_acoes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuária completa ação"
  ON usuario_acoes FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ── RECOMPENSAS ──
CREATE POLICY "Recompensas visíveis por todos"
  ON recompensas_progresso FOR SELECT USING (true);
CREATE POLICY "Recompensas do usuário"
  ON usuario_recompensas FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuária resgata recompensa"
  ON usuario_recompensas FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ── FIGURINHAS (catálogo público) ──
CREATE POLICY "Catálogo de figurinhas visível por todos"
  ON figurinhas FOR SELECT USING (true);

-- ============================================================
-- TRIGGER: criar profile automaticamente no cadastro
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  novo_pagina_id TEXT;
  tentativas     INTEGER := 0;
BEGIN
  -- Gera um pagina_id único de 5 dígitos
  LOOP
    novo_pagina_id := LPAD(FLOOR(RANDOM() * 90000 + 10000)::TEXT, 5, '0');
    EXIT WHEN NOT EXISTS (SELECT 1 FROM public.profiles WHERE pagina_id = novo_pagina_id);
    tentativas := tentativas + 1;
    IF tentativas > 100 THEN
      -- Fallback: usa parte do UUID
      novo_pagina_id := SUBSTRING(NEW.id::TEXT, 1, 8);
      EXIT;
    END IF;
  END LOOP;

  INSERT INTO public.profiles (id, apelido, pagina_id, aparece_no_mural)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'apelido', 'Colecionadora'),
    novo_pagina_id,
    COALESCE((NEW.raw_user_meta_data->>'aparece_no_mural')::BOOLEAN, false)
  );

  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- TRIGGER: atualizar updated_at no profiles
-- ============================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- TRIGGER: expirar código de doação (retornar figurinha)
-- ============================================================
-- Nota: a expiração é verificada no momento do resgate.
-- Códigos expirados sem uso são detectados pelo campo expira_em.

-- ============================================================
-- FUNÇÃO: resgatar código (lógica de pool com prioridade)
-- ============================================================
CREATE OR REPLACE FUNCTION public.resgatar_codigo(
  p_user_id UUID,
  p_codigo  TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_codigo         codigos%ROWTYPE;
  v_figurinha_id   INTEGER;
  v_pool           INTEGER[];
  v_nao_tem        INTEGER[];
  v_escolhida      INTEGER;
BEGIN
  -- Busca código ativo
  SELECT * INTO v_codigo
    FROM codigos
   WHERE codigo = p_codigo AND ativo = true;

  IF NOT FOUND THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Código inválido ou expirado');
  END IF;

  -- Verifica expiração
  IF v_codigo.expira_em IS NOT NULL AND v_codigo.expira_em < NOW() THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Código expirado');
  END IF;

  -- Verifica usos disponíveis
  IF v_codigo.usos_atuais >= v_codigo.usos_maximos THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Código já foi usado');
  END IF;

  -- Verifica se a usuária já usou esse código
  IF EXISTS (SELECT 1 FROM codigo_usos WHERE codigo_id = v_codigo.id AND user_id = p_user_id) THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Você já usou este código');
  END IF;

  -- Não pode resgatar código que ela mesma criou
  IF v_codigo.criado_por = p_user_id THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Você não pode resgatar seu próprio código');
  END IF;

  -- Determina a figurinha a entregar
  IF v_codigo.tipo = 'doacao' THEN
    -- Código de doação: figurinha específica
    v_escolhida := v_codigo.figurinha_id;
  ELSE
    -- Código de pool: prioriza figurinhas que a usuária ainda não tem
    SELECT ARRAY(
      SELECT elem::INTEGER
      FROM jsonb_array_elements_text(v_codigo.pool_figurinhas) elem
    ) INTO v_pool;

    SELECT ARRAY(
      SELECT p_fid
      FROM UNNEST(v_pool) p_fid
      WHERE NOT EXISTS (
        SELECT 1 FROM usuario_figurinhas uf
        WHERE uf.user_id = p_user_id AND uf.figurinha_id = p_fid
      )
    ) INTO v_nao_tem;

    IF array_length(v_nao_tem, 1) > 0 THEN
      -- Entrega uma que ela não tem (aleatória)
      v_escolhida := v_nao_tem[1 + FLOOR(RANDOM() * array_length(v_nao_tem, 1))::INTEGER];
    ELSE
      -- Ela já tem todas: entrega repetida aleatória da pool
      v_escolhida := v_pool[1 + FLOOR(RANDOM() * array_length(v_pool, 1))::INTEGER];
    END IF;
  END IF;

  -- Adiciona figurinha ou incrementa repetida
  INSERT INTO usuario_figurinhas (user_id, figurinha_id, tipo_obtida, quantidade)
  VALUES (p_user_id, v_escolhida, 'codigo', 1)
  ON CONFLICT (user_id, figurinha_id)
  DO UPDATE SET quantidade = usuario_figurinhas.quantidade + 1;

  -- Registra uso do código
  INSERT INTO codigo_usos (codigo_id, user_id, figurinha_recebida_id)
  VALUES (v_codigo.id, p_user_id, v_escolhida);

  -- Incrementa contador de usos
  UPDATE codigos SET usos_atuais = usos_atuais + 1 WHERE id = v_codigo.id;

  -- Desativa código se atingiu limite
  IF v_codigo.usos_atuais + 1 >= v_codigo.usos_maximos THEN
    UPDATE codigos SET ativo = false WHERE id = v_codigo.id;
  END IF;

  RETURN json_build_object('sucesso', true, 'figurinha_id', v_escolhida);
END;
$$;

-- ============================================================
-- FUNÇÃO: gerar código de doação
-- ============================================================
CREATE OR REPLACE FUNCTION public.gerar_codigo_doacao(
  p_user_id     UUID,
  p_figurinha_id INTEGER
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_repetidas INTEGER;
  v_codigo    TEXT;
  v_id        UUID;
BEGIN
  -- Verifica se a usuária tem repetida desta figurinha
  SELECT quantidade INTO v_repetidas
    FROM usuario_figurinhas
   WHERE user_id = p_user_id AND figurinha_id = p_figurinha_id;

  IF v_repetidas IS NULL OR v_repetidas <= 1 THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Você não tem repetidas desta figurinha');
  END IF;

  -- Verifica que não é figurinha de quiz (quiz não gera repetidas no sistema)
  IF EXISTS (
    SELECT 1 FROM figurinhas WHERE id = p_figurinha_id AND tipo = 'quiz'
  ) THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Figurinhas de quiz não podem ser doadas');
  END IF;

  -- Gera código único alfanumérico de 8 caracteres
  LOOP
    v_codigo := UPPER(SUBSTRING(MD5(RANDOM()::TEXT || NOW()::TEXT), 1, 8));
    EXIT WHEN NOT EXISTS (SELECT 1 FROM codigos WHERE codigo = v_codigo);
  END LOOP;

  -- Cria o código (expira em 24h)
  INSERT INTO codigos (codigo, tipo, figurinha_id, criado_por, expira_em, usos_maximos)
  VALUES (v_codigo, 'doacao', p_figurinha_id, p_user_id, NOW() + INTERVAL '24 hours', 1)
  RETURNING id INTO v_id;

  -- Desconta 1 repetida
  UPDATE usuario_figurinhas
     SET quantidade = quantidade - 1
   WHERE user_id = p_user_id AND figurinha_id = p_figurinha_id;

  RETURN json_build_object('sucesso', true, 'codigo', v_codigo);
END;
$$;

-- ============================================================
-- FUNÇÃO: tentar resposta do quiz
-- ============================================================
CREATE OR REPLACE FUNCTION public.tentar_quiz(
  p_user_id     UUID,
  p_figurinha_id INTEGER,
  p_resposta    TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_fig         figurinhas%ROWTYPE;
  v_prog        quiz_progresso%ROWTYPE;
  v_diario      quiz_diario%ROWTYPE;
  v_resposta_correta TEXT;
  v_variacoes   JSONB;
  v_acertou     BOOLEAN := false;
  v_autografada BOOLEAN := false;
  v_normalizada TEXT;
BEGIN
  -- Busca figurinha
  SELECT * INTO v_fig FROM figurinhas WHERE id = p_figurinha_id AND tipo = 'quiz';
  IF NOT FOUND THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Figurinha não encontrada');
  END IF;

  -- Busca ou cria progresso do quiz
  SELECT * INTO v_prog
    FROM quiz_progresso
   WHERE user_id = p_user_id AND figurinha_id = p_figurinha_id;

  IF NOT FOUND THEN
    -- Sorteia a pergunta (1 ou 2)
    INSERT INTO quiz_progresso (user_id, figurinha_id, pergunta_sorteada)
    VALUES (p_user_id, p_figurinha_id, CASE WHEN RANDOM() < 0.5 THEN 1 ELSE 2 END)
    RETURNING * INTO v_prog;
  END IF;

  -- Já desbloqueou?
  IF v_prog.desbloqueada THEN
    RETURN json_build_object('sucesso', false, 'erro', 'Você já desbloqueou esta figurinha');
  END IF;

  -- Reseta erros se é dia diferente
  IF v_prog.data_erros < CURRENT_DATE THEN
    UPDATE quiz_progresso
       SET erros_hoje = 0, data_erros = CURRENT_DATE
     WHERE user_id = p_user_id AND figurinha_id = p_figurinha_id;
    v_prog.erros_hoje := 0;
  END IF;

  -- Limite de 3 erros por dia nesta pergunta
  IF v_prog.erros_hoje >= 3 THEN
    RETURN json_build_object(
      'sucesso', false,
      'erro', 'Limite de tentativas atingido para hoje. Tente amanhã!',
      'bloqueada', true
    );
  END IF;

  -- Verifica limite diário de 4 desbloqueios
  SELECT * INTO v_diario
    FROM quiz_diario
   WHERE user_id = p_user_id AND data = CURRENT_DATE;

  IF v_diario IS NOT NULL AND v_diario.desbloqueios >= 4 THEN
    RETURN json_build_object(
      'sucesso', false,
      'erro', 'Você já desbloqueou 4 figurinhas de quiz hoje. Volte amanhã!',
      'limite_diario', true
    );
  END IF;

  -- Define resposta correta e variações baseado na pergunta sorteada
  IF v_prog.pergunta_sorteada = 1 THEN
    v_resposta_correta := v_fig.resposta_1;
    v_variacoes        := v_fig.variacoes_1;
  ELSE
    v_resposta_correta := v_fig.resposta_2;
    v_variacoes        := v_fig.variacoes_2;
  END IF;

  -- Normaliza resposta: minúsculas + sem acento + sem pontuação extra
  v_normalizada := LOWER(TRIM(unaccent(p_resposta)));

  -- Checa resposta principal
  IF v_normalizada = LOWER(unaccent(v_resposta_correta)) THEN
    v_acertou := true;
  ELSE
    -- Checa variações aceitas
    SELECT true INTO v_acertou
      FROM jsonb_array_elements_text(v_variacoes) variacao
     WHERE LOWER(unaccent(variacao)) = v_normalizada
     LIMIT 1;
  END IF;

  IF v_acertou THEN
    -- Sorteia se é autografada (5% de chance)
    v_autografada := RANDOM() < 0.05;

    -- Marca como desbloqueada no progresso
    UPDATE quiz_progresso
       SET desbloqueada = true
     WHERE user_id = p_user_id AND figurinha_id = p_figurinha_id;

    -- Adiciona figurinha ao álbum
    INSERT INTO usuario_figurinhas (user_id, figurinha_id, autografada, tipo_obtida, quantidade)
    VALUES (p_user_id, p_figurinha_id, v_autografada, 'quiz', 1)
    ON CONFLICT (user_id, figurinha_id) DO NOTHING;

    -- Registra desbloqueio diário
    INSERT INTO quiz_diario (user_id, data, desbloqueios)
    VALUES (p_user_id, CURRENT_DATE, 1)
    ON CONFLICT (user_id, data)
    DO UPDATE SET desbloqueios = quiz_diario.desbloqueios + 1;

    RETURN json_build_object(
      'sucesso', true,
      'acertou', true,
      'autografada', v_autografada,
      'figurinha_id', p_figurinha_id
    );
  ELSE
    -- Incrementa erros
    UPDATE quiz_progresso
       SET erros_hoje = erros_hoje + 1, data_erros = CURRENT_DATE
     WHERE user_id = p_user_id AND figurinha_id = p_figurinha_id;

    v_prog.erros_hoje := v_prog.erros_hoje + 1;

    RETURN json_build_object(
      'sucesso', true,
      'acertou', false,
      'erros_restantes', 3 - v_prog.erros_hoje
    );
  END IF;
END;
$$;

-- ============================================================
-- SEED: 15 Códigos principais (3/dia por 5 dias) + 1 bônus
-- (pool de figurinhas dos tipos sortida=31-60)
-- ============================================================
-- Substitua os IDs de figurinhas depois de inserir o catálogo completo.
-- Exemplo: pool dia 1 = figurinhas 31, 32, 33, 34, 35

-- NOTA: Execute após inserir as figurinhas no catálogo.
-- Os códigos abaixo usam pools genéricas. Ajuste conforme seu catálogo.

INSERT INTO codigos (codigo, tipo, pool_figurinhas, usos_maximos, expira_em) VALUES
-- DIA 1
('SAFICAS01', 'resgate', '[31, 32, 33, 34, 35]', 9999, NULL),
('SAFICAS02', 'resgate', '[36, 37, 38, 39, 40]', 9999, NULL),
('SAFICAS03', 'resgate', '[41, 42, 43, 44, 45]', 9999, NULL),
-- DIA 2
('SAFICAS04', 'resgate', '[31, 32, 36, 37, 41]', 9999, NULL),
('SAFICAS05', 'resgate', '[33, 34, 38, 39, 42]', 9999, NULL),
('SAFICAS06', 'resgate', '[35, 40, 43, 44, 45]', 9999, NULL),
-- DIA 3
('SAFICAS07', 'resgate', '[46, 47, 48, 49, 50]', 9999, NULL),
('SAFICAS08', 'resgate', '[51, 52, 53, 54, 55]', 9999, NULL),
('SAFICAS09', 'resgate', '[31, 36, 41, 46, 51]', 9999, NULL),
-- DIA 4
('SAFICAS10', 'resgate', '[32, 37, 42, 47, 52]', 9999, NULL),
('SAFICAS11', 'resgate', '[33, 38, 43, 48, 53]', 9999, NULL),
('SAFICAS12', 'resgate', '[34, 39, 44, 49, 54]', 9999, NULL),
-- DIA 5
('SAFICAS13', 'resgate', '[35, 40, 45, 50, 55]', 9999, NULL),
('SAFICAS14', 'resgate', '[56, 57, 58, 59, 60]', 9999, NULL),
('SAFICAS15', 'resgate', '[31, 37, 43, 49, 55]', 9999, NULL),
-- BÔNUS (repescagem para quem perdeu dias)
('SAFICASBONUS', 'bonus', '[31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45]', 9999, NULL);

-- ============================================================
-- SEED: Ações de clique
-- ============================================================
-- Substitua figurinha_id pelos IDs corretos após criar o catálogo
INSERT INTO acoes_clique (tipo, nome, descricao, link, figurinha_id, ordem) VALUES
('whatsapp',    'Canal WhatsApp',    'Entre no canal do LS no WhatsApp e ganhe uma figurinha!',  'https://whatsapp.com/channel/LINK_AQUI',    NULL, 1),
('instagram',   'Seguir Instagram',  'Siga o @LendoSaficos no Instagram',                        'https://instagram.com/lendosaficos',        NULL, 2),
('tiktok',      'Seguir TikTok',     'Siga o @LendoSaficos no TikTok',                           'https://tiktok.com/@lendosaficos',          NULL, 3),
('x',           'Seguir no X',       'Siga o @LendoSaficos no X (Twitter)',                      'https://x.com/lendosaficos',                NULL, 4),
('compartilhar','Compartilhar Álbum','Copie o link do seu álbum e compartilhe',                  NULL,                                        NULL, 5);

-- ============================================================
-- SEED: Marcos de recompensa por progresso
-- ============================================================
-- Substitua figurinha_id pelos IDs das figurinhas LS (51-55) e frases (56-60)
INSERT INTO recompensas_progresso (tipo_gatilho, quantidade_gatilho, figurinha_id, descricao) VALUES
('quiz_total',  5,  51, 'Completou 5 figurinhas de quiz → figurinha LS'),
('quiz_total',  10, 56, 'Completou 10 figurinhas de quiz → figurinha de frase'),
('quiz_total',  15, 52, 'Completou 15 figurinhas de quiz → figurinha LS'),
('quiz_total',  20, 53, 'Completou 20 figurinhas de quiz → figurinha LS'),
('total_geral', 30, 57, 'Completou 30 figurinhas totais → figurinha de frase'),
('total_geral', 45, 58, 'Completou 45 figurinhas totais → figurinha de frase'),
('total_geral', 60, 54, 'Álbum completo! → pôster final + figurinha LS especial');

-- ============================================================
-- VIEWS ÚTEIS
-- ============================================================

-- View: progresso público para o mural
CREATE OR REPLACE VIEW mural_publico AS
SELECT
  p.id,
  p.apelido,
  p.pagina_id,
  p.avatar_id,
  COUNT(uf.figurinha_id) AS total_figurinhas,
  ROUND(COUNT(uf.figurinha_id)::NUMERIC / 60 * 100, 1) AS porcentagem
FROM profiles p
LEFT JOIN usuario_figurinhas uf ON uf.user_id = p.id AND uf.quantidade >= 1
WHERE p.aparece_no_mural = true
GROUP BY p.id, p.apelido, p.pagina_id, p.avatar_id
ORDER BY total_figurinhas DESC;

-- View: resumo do álbum por usuária
CREATE OR REPLACE VIEW album_resumo AS
SELECT
  p.id AS user_id,
  p.apelido,
  p.pagina_id,
  COUNT(uf.figurinha_id)                                              AS total_desbloqueadas,
  COUNT(uf.figurinha_id) FILTER (WHERE f.tipo = 'quiz')              AS quiz_desbloqueadas,
  COUNT(uf.figurinha_id) FILTER (WHERE f.tipo = 'sortida')           AS sortidas_desbloqueadas,
  COUNT(uf.figurinha_id) FILTER (WHERE f.tipo = 'ls')                AS ls_desbloqueadas,
  COUNT(uf.figurinha_id) FILTER (WHERE f.tipo = 'frase')             AS frases_desbloqueadas,
  COALESCE(SUM(uf.quantidade) - COUNT(uf.figurinha_id), 0)           AS total_repetidas,
  ROUND(COUNT(uf.figurinha_id)::NUMERIC / 60 * 100, 1)               AS porcentagem
FROM profiles p
LEFT JOIN usuario_figurinhas uf ON uf.user_id = p.id
LEFT JOIN figurinhas f ON f.id = uf.figurinha_id
GROUP BY p.id, p.apelido, p.pagina_id;

-- ============================================================
-- FIM DO SCHEMA
-- ============================================================
-- Próximo passo: inserir o catálogo de 60 figurinhas em:
--   INSERT INTO figurinhas (...) VALUES (...)
-- ============================================================

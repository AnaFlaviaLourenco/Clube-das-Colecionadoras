# Meu Álbum Sáfico · Lendo Sáficos

> 🌸 *Colecione seus surtos literários.*

App mobile-first com **Next.js 14 + TypeScript + Supabase**.

---

## 🗃️ Configurar banco de dados (Supabase)

### 1. Execute os SQLs no Supabase Dashboard → SQL Editor

Na ordem:

```
1. supabase/schema.sql    → Cria todas as tabelas, funções, triggers e RLS
2. supabase/figurinhas.sql → Insere o catálogo das 60 figurinhas
```

> **Importante:** Antes de executar `figurinhas.sql`, preencha os dados reais dos livros (perguntas, respostas, links da Amazon, URLs das capas).

### 2. Configure as variáveis de ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

Preencha com os dados do seu projeto Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-aqui
```

---

## 🚀 Rodar localmente

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

---

## 🌐 Deploy na Vercel

1. Push para GitHub
2. Conecte o repositório na Vercel
3. Adicione as variáveis de ambiente na Vercel (Settings → Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy automático!

---

## 📱 Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Home: álbum, progresso, ações, quiz |
| `/album` | Grade completa das 60 figurinhas |
| `/album/u/[id]` | Página pública de cada colecionadora |
| `/quiz` | Quiz para desbloquear figurinhas |
| `/codigos` | Resgatar códigos |
| `/faltam` | Figurinhas que faltam + botão pedir |
| `/repetidas` | Figurinhas repetidas + gerar código de doação |
| `/mural` | Mural público das colecionadoras |
| `/perfil` | Perfil, stats, pôster final |
| `/login` | Login / Cadastro |

---

## 🗄️ Estrutura do banco

| Tabela | Descrição |
|--------|-----------|
| `profiles` | Dados da usuária (extends auth.users) |
| `figurinhas` | Catálogo das 60 figurinhas |
| `usuario_figurinhas` | Coleção de cada usuária |
| `quiz_progresso` | Progresso do quiz por figurinha |
| `quiz_diario` | Limite diário de 4 desbloqueios |
| `codigos` | Códigos de resgate/doação/bônus |
| `codigo_usos` | Controle de uso por usuária |
| `elementos_personalizados` | Customizações do álbum |
| `usuario_elementos` | Elementos desbloqueados |
| `acoes_clique` | Ações (WhatsApp, Instagram...) |
| `usuario_acoes` | Ações completadas |
| `recompensas_progresso` | Marcos de progresso |
| `usuario_recompensas` | Recompensas reclamadas |

### Funções RPC no banco
- `tentar_quiz(user_id, figurinha_id, resposta)` → lógica do quiz com validação
- `resgatar_codigo(user_id, codigo)` → resgate com pool inteligente
- `gerar_codigo_doacao(user_id, figurinha_id)` → gera código único de doação

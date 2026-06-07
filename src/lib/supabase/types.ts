// Tipos gerados do schema Supabase
// Para gerar automaticamente, rode: npx supabase gen types typescript --project-id nepplfurytcxwlgyfumm > src/lib/supabase/types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          apelido: string;
          pagina_id: string;
          avatar_id: string | null;
          aparece_no_mural: boolean;
          poster_final_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          apelido: string;
          pagina_id: string;
          avatar_id?: string | null;
          aparece_no_mural?: boolean;
          poster_final_url?: string | null;
        };
        Update: {
          apelido?: string;
          avatar_id?: string | null;
          aparece_no_mural?: boolean;
          poster_final_url?: string | null;
        };
      };
      figurinhas: {
        Row: {
          id: number;
          numero: number;
          tipo: 'quiz' | 'sortida' | 'ls' | 'frase';
          nome: string;
          autora: string | null;
          subtitulo: string | null;
          capa_url: string | null;
          capa_bloqueada_url: string | null;
          pergunta_1: string | null;
          pergunta_2: string | null;
          resposta_1: string | null;
          resposta_2: string | null;
          variacoes_1: Json;
          variacoes_2: Json;
          link_amazon: string | null;
          raridade: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['figurinhas']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['figurinhas']['Insert']>;
      };
      usuario_figurinhas: {
        Row: {
          id: string;
          user_id: string;
          figurinha_id: number;
          autografada: boolean;
          quantidade: number;
          tipo_obtida: 'quiz' | 'codigo' | 'clique' | 'doacao' | 'recompensa';
          desbloqueada_em: string;
        };
        Insert: {
          user_id: string;
          figurinha_id: number;
          autografada?: boolean;
          quantidade?: number;
          tipo_obtida: 'quiz' | 'codigo' | 'clique' | 'doacao' | 'recompensa';
        };
        Update: {
          quantidade?: number;
          autografada?: boolean;
        };
      };
      quiz_progresso: {
        Row: {
          id: string;
          user_id: string;
          figurinha_id: number;
          pergunta_sorteada: 1 | 2;
          erros_hoje: number;
          data_erros: string;
          desbloqueada: boolean;
        };
        Insert: {
          user_id: string;
          figurinha_id: number;
          pergunta_sorteada: 1 | 2;
        };
        Update: {
          erros_hoje?: number;
          data_erros?: string;
          desbloqueada?: boolean;
        };
      };
      quiz_diario: {
        Row: {
          id: string;
          user_id: string;
          data: string;
          desbloqueios: number;
        };
        Insert: {
          user_id: string;
          data: string;
          desbloqueios?: number;
        };
        Update: {
          desbloqueios?: number;
        };
      };
      codigos: {
        Row: {
          id: string;
          codigo: string;
          tipo: 'resgate' | 'bonus' | 'doacao';
          pool_figurinhas: Json;
          figurinha_id: number | null;
          criado_por: string | null;
          expira_em: string | null;
          ativo: boolean;
          usos_maximos: number;
          usos_atuais: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['codigos']['Row'], 'id' | 'created_at' | 'usos_atuais'>;
        Update: Partial<Database['public']['Tables']['codigos']['Insert']>;
      };
      codigo_usos: {
        Row: {
          id: string;
          codigo_id: string;
          user_id: string;
          figurinha_recebida_id: number | null;
          usado_em: string;
        };
        Insert: {
          codigo_id: string;
          user_id: string;
          figurinha_recebida_id?: number | null;
        };
        Update: never;
      };
      elementos_personalizados: {
        Row: {
          id: number;
          tipo: 'cor' | 'selo' | 'icone' | 'moldura' | 'carimbo' | 'tema';
          nome: string;
          descricao: string | null;
          valor: Json | null;
          disponivel_em: string | null;
          ativo: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['elementos_personalizados']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['elementos_personalizados']['Insert']>;
      };
      usuario_elementos: {
        Row: {
          id: string;
          user_id: string;
          elemento_id: number;
          desbloqueado_em: string;
        };
        Insert: {
          user_id: string;
          elemento_id: number;
        };
        Update: never;
      };
      acoes_clique: {
        Row: {
          id: number;
          tipo: 'whatsapp' | 'instagram' | 'tiktok' | 'x' | 'compartilhar';
          nome: string;
          descricao: string | null;
          link: string | null;
          figurinha_id: number | null;
          ativo: boolean;
          ordem: number;
        };
        Insert: Omit<Database['public']['Tables']['acoes_clique']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['acoes_clique']['Insert']>;
      };
      usuario_acoes: {
        Row: {
          id: string;
          user_id: string;
          acao_id: number;
          completada_em: string;
        };
        Insert: {
          user_id: string;
          acao_id: number;
        };
        Update: never;
      };
      recompensas_progresso: {
        Row: {
          id: number;
          tipo_gatilho: string;
          quantidade_gatilho: number;
          figurinha_id: number;
          descricao: string | null;
          ativo: boolean;
        };
        Insert: Omit<Database['public']['Tables']['recompensas_progresso']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['recompensas_progresso']['Insert']>;
      };
      usuario_recompensas: {
        Row: {
          id: string;
          user_id: string;
          recompensa_id: number;
          desbloqueada_em: string;
        };
        Insert: {
          user_id: string;
          recompensa_id: number;
        };
        Update: never;
      };
    };
    Views: {
      mural_publico: {
        Row: {
          id: string;
          apelido: string;
          pagina_id: string;
          avatar_id: string | null;
          total_figurinhas: number;
          porcentagem: number;
        };
      };
      album_resumo: {
        Row: {
          user_id: string;
          apelido: string;
          pagina_id: string;
          total_desbloqueadas: number;
          quiz_desbloqueadas: number;
          sortidas_desbloqueadas: number;
          ls_desbloqueadas: number;
          frases_desbloqueadas: number;
          total_repetidas: number;
          porcentagem: number;
        };
      };
    };
    Functions: {
      resgatar_codigo: {
        Args: { p_user_id: string; p_codigo: string };
        Returns: Json;
      };
      gerar_codigo_doacao: {
        Args: { p_user_id: string; p_figurinha_id: number };
        Returns: Json;
      };
      tentar_quiz: {
        Args: { p_user_id: string; p_figurinha_id: number; p_resposta: string };
        Returns: Json;
      };
    };
  };
};

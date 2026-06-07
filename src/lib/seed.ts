import { prisma } from './db';

const FIGURINHAS = [
  { numero: 1, nome: 'Amora', emoji: '💜', categoria: 'Romance' },
  { numero: 2, nome: 'Vantagens de Ser Você', emoji: '🌹', categoria: 'Romance' },
  { numero: 3, nome: 'Jardim para Duas', emoji: '🌸', categoria: 'Romance' },
  { numero: 4, nome: 'A Tempestade', emoji: '🦋', categoria: 'Fantasia' },
  { numero: 5, nome: 'Noite Sem Fim', emoji: '🌙', categoria: 'Fantasia' },
  { numero: 6, nome: 'Estrelas Rebeldes', emoji: '⭐', categoria: 'Fantasia' },
  { numero: 7, nome: 'Mar de Sonhos', emoji: '🌊', categoria: 'Clássicos' },
  { numero: 8, nome: 'Flores do Caos', emoji: '🌺', categoria: 'Clássicos' },
  { numero: 9, nome: 'A Feiticeira', emoji: '🔮', categoria: 'Fantasia' },
  { numero: 10, nome: 'Arco-Íris Eterno', emoji: '🌈', categoria: 'Destaques' },
  { numero: 11, nome: 'Luz das Estrelas', emoji: '💫', categoria: 'Destaques' },
  { numero: 12, nome: 'Laço de Amor', emoji: '🎀', categoria: 'Romance' },
];

const MISSOES = [
  {
    titulo: 'Leia um romance sáfico',
    descricao: 'Vale 1 selo pro seu álbum LS',
    emoji: '📚',
    categoria: 'Destaques',
    selosRecompensa: 1,
    iconeBg: 'linear-gradient(135deg,#FFD6E8,#F4C842)',
  },
  {
    titulo: 'Escreva uma resenha',
    descricao: 'Compartilhe sua opinião sobre um livro sáfico',
    emoji: '✍️',
    categoria: 'Destaques',
    selosRecompensa: 2,
    iconeBg: 'linear-gradient(135deg,#D4AAFF,#9B5DE5)',
  },
  {
    titulo: 'Indique pra uma amiga',
    descricao: 'Convide uma amiga para o clube',
    emoji: '🌈',
    categoria: 'Destaques',
    selosRecompensa: 2,
    iconeBg: 'linear-gradient(135deg,#FFD6E8,#FF4D8D)',
  },
  {
    titulo: 'Ouça o podcast LS',
    descricao: 'Escute um episódio completo do podcast',
    emoji: '🎧',
    categoria: 'Destaques',
    selosRecompensa: 1,
    iconeBg: 'linear-gradient(135deg,#B8F0C8,#2ECC71)',
  },
  {
    titulo: 'Leia fantasia sáfica',
    descricao: 'Um livro do gênero fantasia com protagonistas sáficas',
    emoji: '🔮',
    categoria: 'Fantasia',
    selosRecompensa: 1,
    iconeBg: 'linear-gradient(135deg,#D4AAFF,#6A0DAD)',
  },
  {
    titulo: 'Romance de época',
    descricao: 'Leia um romance sáfico histórico',
    emoji: '📜',
    categoria: 'Romance',
    selosRecompensa: 2,
    iconeBg: 'linear-gradient(135deg,#FFD6E8,#F4C842)',
  },
  {
    titulo: 'Clássico lésbico',
    descricao: 'Leia um clássico da literatura safica',
    emoji: '📖',
    categoria: 'Clássicos',
    selosRecompensa: 3,
    iconeBg: 'linear-gradient(135deg,#B8F0C8,#27AE60)',
  },
];

export async function seedDatabase() {
  const figurinhaCount = await prisma.figurinha.count();
  if (figurinhaCount === 0) {
    await prisma.figurinha.createMany({ data: FIGURINHAS });
    console.log('✅ Figurinhas criadas');
  }

  const missaoCount = await prisma.missao.count();
  if (missaoCount === 0) {
    await prisma.missao.createMany({ data: MISSOES });
    console.log('✅ Missões criadas');
  }
}

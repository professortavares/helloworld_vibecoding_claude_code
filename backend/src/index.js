import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Armazenamento em memória para scores
let scores = [];

// GET /health - Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// GET /leaderboard - Retorna os 10 melhores scores
app.get('/leaderboard', (req, res) => {
  res.json(scores);
});

// POST /score - Recebe e armazena um novo score
app.post('/score', (req, res) => {
  const { name, score } = req.body;

  // Validação básica
  if (!name || typeof score !== 'number') {
    return res.status(400).json({ error: 'Nome e score são obrigatórios' });
  }

  // Adiciona o novo score
  scores.push({
    name: name.trim().substring(0, 50),
    score: Math.floor(score),
    timestamp: new Date().toISOString()
  });

  // Ordena do maior para o menor score
  scores.sort((a, b) => b.score - a.score);

  // Mantém apenas os 10 melhores
  scores = scores.slice(0, 10);

  res.json({
    message: 'Score registrado com sucesso',
    leaderboard: scores
  });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});

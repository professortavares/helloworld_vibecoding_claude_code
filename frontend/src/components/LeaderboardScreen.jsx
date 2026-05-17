import { useEffect, useState } from 'react';

function LeaderboardScreen({ playerName, finalScore, leaderboard, onPlayAgain }) {
  const [allScores, setAllScores] = useState(leaderboard || []);
  const [playerRank, setPlayerRank] = useState(null);
  const [loading, setLoading] = useState(!leaderboard || leaderboard.length === 0);

  // Se o leaderboard veio vazio, tenta buscar novamente
  useEffect(() => {
    if (loading) {
      fetchLeaderboard();
    }
  }, [loading]);

  useEffect(() => {
    // Se temos scores, encontra a posição do jogador atual
    if (allScores.length > 0) {
      const rank = allScores.findIndex(s => s.name === playerName && s.score === finalScore);
      setPlayerRank(rank + 1);
    }
  }, [allScores, playerName, finalScore]);

  const fetchLeaderboard = async () => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
      const response = await fetch(`${backendUrl}/leaderboard`);

      if (response.ok) {
        const data = await response.json();
        setAllScores(data);
      }
    } catch (error) {
      console.error('Erro ao buscar leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen leaderboard-screen">
      <div className="leaderboard-container">
        <h1>🏆 Fim de Jogo 🏆</h1>

        <div className="result-section">
          <div className="player-result">
            <p className="result-label">Sua Pontuação:</p>
            <p className="result-score">{finalScore}</p>
            <p className="player-name">{playerName}</p>
            {playerRank && (
              <p className="player-rank">
                {playerRank === 1 ? '🥇 Você está em 1º lugar!' : `Você está em ${playerRank}º lugar`}
              </p>
            )}
          </div>
        </div>

        <div className="leaderboard-section">
          <h2>🎯 Leaderboard Top 10</h2>

          {allScores.length === 0 ? (
            <p className="no-scores">Nenhum score registrado ainda...</p>
          ) : (
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>Posição</th>
                  <th>Jogador</th>
                  <th>Pontos</th>
                </tr>
              </thead>
              <tbody>
                {allScores.map((entry, index) => (
                  <tr
                    key={index}
                    className={entry.name === playerName && entry.score === finalScore ? 'highlight' : ''}
                  >
                    <td className="rank">
                      {index === 0 && '🥇'}
                      {index === 1 && '🥈'}
                      {index === 2 && '🥉'}
                      {index > 2 && `#${index + 1}`}
                    </td>
                    <td className="name">{entry.name}</td>
                    <td className="score">{entry.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <button className="btn btn-primary" onClick={onPlayAgain}>
          Jogar Novamente
        </button>
      </div>
    </div>
  );
}

export default LeaderboardScreen;

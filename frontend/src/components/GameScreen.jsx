import { useState, useEffect, useRef } from 'react';

function GameScreen({ playerName, onGameEnd }) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [bugPosition, setBugPosition] = useState(null);
  const [gameActive, setGameActive] = useState(true);
  const gameContainerRef = useRef(null);
  const GAME_DURATION = 30;

  // Timer effect
  useEffect(() => {
    if (!gameActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive]);

  // Gera nova posição do bug aleatória
  const generateNewBugPosition = () => {
    if (!gameContainerRef.current) return;

    const container = gameContainerRef.current;
    const bugSize = 50;

    const randomX = Math.random() * (container.clientWidth - bugSize);
    const randomY = Math.random() * (container.clientHeight - bugSize);

    setBugPosition({
      x: randomX,
      y: randomY
    });
  };

  // Gera o primeiro bug quando o jogo inicia
  useEffect(() => {
    generateNewBugPosition();
  }, []);

  // Quando o jogo termina, envia o score para o backend
  useEffect(() => {
    if (!gameActive && timeLeft === 0) {
      sendScoreToBackend();
    }
  }, [gameActive, timeLeft]);

  const sendScoreToBackend = async () => {
    try {
      // Usa a variável de ambiente ou URL local
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

      const response = await fetch(`${backendUrl}/score`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: playerName,
          score: score
        })
      });

      if (response.ok) {
        const data = await response.json();
        onGameEnd(score, data.leaderboard);
      } else {
        console.error('Erro ao enviar score');
        onGameEnd(score, []);
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      alert('Erro ao conectar ao servidor. Verifique se o backend está rodando.');
      onGameEnd(score, []);
    }
  };

  const handleBugClick = (e) => {
    if (!gameActive) return;

    e.stopPropagation();
    setScore((prev) => prev + 1);
    generateNewBugPosition();
  };

  const handleGameAreaClick = () => {
    if (!gameActive) return;
    generateNewBugPosition();
  };

  return (
    <div className="screen game-screen">
      <div className="game-header">
        <div className="player-info">
          <h2>Jogador: {playerName}</h2>
        </div>
        <div className="game-stats">
          <div className="stat">
            <span className="stat-label">Pontos:</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Tempo:</span>
            <span className="stat-value">{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div
        ref={gameContainerRef}
        className="game-container"
        onClick={handleGameAreaClick}
      >
        {!gameActive && (
          <div className="game-over-overlay">
            <p>Fim de Jogo!</p>
          </div>
        )}

        {bugPosition && gameActive && (
          <button
            className="bug"
            style={{
              left: `${bugPosition.x}px`,
              top: `${bugPosition.y}px`
            }}
            onClick={handleBugClick}
            title="Clique no bug!"
          >
            🐛
          </button>
        )}
      </div>

      {!gameActive && (
        <div className="loading-message">
          Enviando resultado... 🚀
        </div>
      )}
    </div>
  );
}

export default GameScreen;

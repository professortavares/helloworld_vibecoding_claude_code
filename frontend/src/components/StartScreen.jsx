import { useState } from 'react';

function StartScreen({ onStartGame }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Por favor, digite seu nome');
      return;
    }

    if (trimmedName.length > 50) {
      setError('Nome muito longo (máximo 50 caracteres)');
      return;
    }

    onStartGame(trimmedName);
  };

  return (
    <div className="screen start-screen">
      <div className="start-container">
        <h1 className="title">🐛 Catch the Bugs! 🐛</h1>
        <p className="subtitle">Clique nos bugs antes do tempo acabar!</p>

        <form onSubmit={handleSubmit} className="start-form">
          <input
            type="text"
            placeholder="Digite seu nome"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            className="input-name"
            maxLength="50"
            autoFocus
          />
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="btn btn-primary">
            Começar Jogo
          </button>
        </form>

        <div className="instructions">
          <h3>Como jogar:</h3>
          <ul>
            <li>✅ Você tem 30 segundos</li>
            <li>✅ Clique nos bugs para ganhar pontos</li>
            <li>✅ Cada bug clicado = 1 ponto</li>
            <li>✅ Seu score aparecerá no leaderboard</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default StartScreen;

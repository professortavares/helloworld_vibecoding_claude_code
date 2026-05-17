import { useState } from 'react';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import './App.css';

function App() {
  const [screen, setScreen] = useState('start'); // 'start', 'game', 'leaderboard'
  const [playerName, setPlayerName] = useState('');
  const [finalScore, setFinalScore] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);

  const handleStartGame = (name) => {
    setPlayerName(name);
    setScreen('game');
  };

  const handleGameEnd = (score, leaderboardData) => {
    setFinalScore(score);
    setLeaderboard(leaderboardData);
    setScreen('leaderboard');
  };

  const handlePlayAgain = () => {
    setScreen('start');
    setPlayerName('');
    setFinalScore(0);
  };

  return (
    <div className="app">
      {screen === 'start' && (
        <StartScreen onStartGame={handleStartGame} />
      )}
      {screen === 'game' && (
        <GameScreen playerName={playerName} onGameEnd={handleGameEnd} />
      )}
      {screen === 'leaderboard' && (
        <LeaderboardScreen
          playerName={playerName}
          finalScore={finalScore}
          leaderboard={leaderboard}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </div>
  );
}

export default App;

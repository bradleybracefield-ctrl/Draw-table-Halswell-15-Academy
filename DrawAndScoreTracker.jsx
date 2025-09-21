import React, { useState, useEffect } from 'react';

// The main App component that contains all the logic and UI
const App = () => {
  const [games, setGames] = useState([]);

  // Load game data from local storage on component mount
  useEffect(() => {
    const gamesData = [
      { id: 'game-1', opponent: 'Selwyn UFC 15 Black', date: '22.09.2025', time: '09:00', field: 'TBA' },
      { id: 'game-2', opponent: 'Burwood 15 Firebirds', date: '22.09.2025', time: '11:30', field: 'TBA' },
      { id: 'game-3', opponent: 'Mid Canterbury Utd 15 Blue', date: '22.09.2025', time: '14:00', field: 'TBA' },
      { id: 'game-4', opponent: 'Coastal Spirit 15th Grade Black', date: '23.09.2025', time: '09:00', field: 'TBA' },
      { id: 'game-5', opponent: 'BYE', date: '23.09.2025', time: '11:30', field: 'TBA' },
      { id: 'game-6', opponent: 'Selwyn UFC 15 Black', date: '23.09.2025', time: '14:00', field: 'TBA' },
      { id: 'game-7', opponent: 'Nomads United 15 Red', date: '24.09.2025', time: '09:00', field: 'TBA' },
      { id: 'game-8', opponent: '', date: '24.09.2025', time: '12:00', type: 'Final', description: '3rd Place Playoff' },
      { id: 'game-9', opponent: '', date: '24.09.2025', time: '12:00', type: 'Final', description: '5th Place Playoff' },
      { id: 'game-10', opponent: '', date: '24.09.2025', time: '13:00', type: 'Final', description: 'Cup Final' }
    ];

    try {
      const storedScores = localStorage.getItem('gamescores');
      if (storedScores) {
        const parsedScores = JSON.parse(storedScores);
        // Merge stored scores with the initial game data
        const mergedGames = gamesData.map(game => ({
          ...game,
          ...parsedScores[game.id],
        }));
        setGames(mergedGames);
      } else {
        setGames(gamesData);
      }
    } catch (e) {
      console.error("Error loading scores from localStorage:", e);
      setGames(gamesData);
    }
  }, []);

  // Handle changes to score or opponent inputs
  const handleInputChange = (gameId, key, value) => {
    const updatedGames = games.map(game =>
      game.id === gameId ? { ...game, [key]: value } : game
    );
    setGames(updatedGames);
    
    // Save updated state to local storage
    try {
      const scoresToSave = updatedGames.reduce((acc, game) => {
        const { id, halftimeScore, fulltimeScore, opponent } = game;
        acc[id] = { halftimeScore, fulltimeScore, opponent };
        return acc;
      }, {});
      localStorage.setItem('gamescores', JSON.stringify(scoresToSave));
    } catch (e) {
      console.error("Error saving data to localStorage:", e);
    }
  };

  const GameCard = ({ game }) => {
    let opponentDisplay;
    let scoreInputs;

    if (game.opponent === 'BYE') {
      opponentDisplay = <span className="text-green-600 font-bold">{game.opponent}</span>;
      scoreInputs = <div className="text-lg font-bold text-gray-700">BYE</div>;
    } else if (game.type === 'Final') {
      opponentDisplay = (
        <div className="flex flex-col">
          <label htmlFor={`opponent-${game.id}`} className="text-xs text-gray-500 mb-1">Opponent</label>
          <input
            id={`opponent-${game.id}`}
            type="text"
            placeholder="Enter Opponent"
            className="opponent-input"
            value={game.opponent || ''}
            onChange={(e) => handleInputChange(game.id, 'opponent', e.target.value)}
          />
        </div>
      );
    } else {
      opponentDisplay = <span className="text-green-600">{game.opponent}</span>;
    }

    if (game.opponent !== 'BYE') {
      scoreInputs = (
        <div className="flex items-center space-x-4">
          <div className="flex flex-col items-center">
            <label htmlFor={`ht-score-${game.id}`} className="text-xs text-gray-500">Halftime</label>
            <input
              id={`ht-score-${game.id}`}
              type="number"
              placeholder="0"
              className="score-input mt-1"
              value={game.halftimeScore || ''}
              onChange={(e) => handleInputChange(game.id, 'halftimeScore', e.target.value)}
            />
          </div>
          <div className="text-xl font-bold text-gray-700">-</div>
          <div className="flex flex-col items-center">
            <label htmlFor={`ft-score-${game.id}`} className="text-xs text-gray-500">Fulltime</label>
            <input
              id={`ft-score-${game.id}`}
              type="number"
              placeholder="0"
              className="score-input mt-1"
              value={game.fulltimeScore || ''}
              onChange={(e) => handleInputChange(game.id, 'fulltimeScore', e.target.value)}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="card flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0 md:flex-grow">
          <p className="text-sm text-gray-500 font-medium">
            {game.type === 'Final' ? game.description : 'Draw Information'}
          </p>
          <div className="text-lg font-semibold text-gray-900">
            <span className="text-blue-600">Halswell United 15th Academy</span> vs {opponentDisplay}
          </div>
          <p className="text-gray-700 mt-1">Date: {game.date} | Time: {game.time} | Field: {game.field || 'TBA'}</p>
        </div>
        {scoreInputs}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="container bg-white p-6 rounded-3xl shadow-lg w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Halswell United 15th Academy Draw</h1>
        <div className="space-y-6">
          {games.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Global styles for the app
const styleSheet = `
body {
    font-family: 'Inter', sans-serif;
    background-color: #f3f4f6;
    color: #1f2937;
}
.container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 1.5rem;
    background-color: #ffffff;
    border-radius: 1.5rem;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
.card {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 1rem;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
}
.score-input, .opponent-input {
    width: 3rem;
    text-align: center;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    padding: 0.5rem;
    background-color: #ffffff;
    transition: all 0.2s ease-in-out;
}
.opponent-input {
    width: 15rem;
    text-align: left;
    padding-left: 0.75rem;
}
.score-input:focus, .opponent-input:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
}
`;

// Inject global styles into the document head
const styleElement = document.createElement('style');
styleElement.innerHTML = styleSheet;
document.head.appendChild(styleElement);

export default App;

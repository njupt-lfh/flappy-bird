import { useGame } from './hooks/useGame';
import { GameCanvas } from './components/GameCanvas';

function App() {
  const {
    gameState,
    bird,
    pipes,
    score,
    highScore,
    screenShake,
    groundOffset,
    handleJump,
    updateGame,
  } = useGame(400, 600);

  return (
    <div className="app">
      <GameCanvas
        gameState={gameState}
        bird={bird}
        pipes={pipes}
        score={score}
        highScore={highScore}
        screenShake={screenShake}
        groundOffset={groundOffset}
        handleJump={handleJump}
        updateGame={updateGame}
      />
    </div>
  );
}

export default App;
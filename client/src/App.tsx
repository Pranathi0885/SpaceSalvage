import { useEffect } from "react";
import { useAudio } from "./lib/stores/useAudio";
import { useSpaceGame } from "./lib/stores/useSpaceGame";
import StartScreen from "./components/game/StartScreen";
import PlanetSelection from "./components/game/PlanetSelection";
import GameCanvas from "./components/game/GameCanvas";
import GameUI from "./components/game/GameUI";
import ManufacturingPanel from "./components/game/ManufacturingPanel";
import "@fontsource/inter";

function App() {
  const { gamePhase } = useSpaceGame();
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();

  // Initialize audio on component mount
  useEffect(() => {
    const bgMusic = new Audio("/sounds/background.mp3");
    const hitSfx = new Audio("/sounds/hit.mp3");
    const successSfx = new Audio("/sounds/success.mp3");
    
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    setBackgroundMusic(bgMusic);
    setHitSound(hitSfx);
    setSuccessSound(successSfx);
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      backgroundColor: '#000012'
    }}>
      {gamePhase === 'start' && <StartScreen />}
      {gamePhase === 'planet_selection' && <PlanetSelection />}
      {(gamePhase === 'traveling' || gamePhase === 'collecting' || gamePhase === 'manufacturing') && (
        <>
          <GameCanvas />
          <GameUI />
          {gamePhase === 'manufacturing' && <ManufacturingPanel />}
        </>
      )}
    </div>
  );
}

export default App;

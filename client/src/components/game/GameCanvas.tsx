import { useEffect, useRef } from "react";
import { useSpaceGame } from "@/lib/stores/useSpaceGame";
import { useKeyboard } from "@/hooks/useKeyboard";
import { GameRenderer } from "@/lib/game/renderer";
import { Player, Debris, Planet } from "@/lib/game/entities";
import { checkCollision } from "@/lib/game/collision";
import { useAudio } from "@/lib/stores/useAudio";

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number>();
  const rendererRef = useRef<GameRenderer>();
  const playerRef = useRef<Player>();
  const debrisRef = useRef<Debris[]>([]);
  const planetRef = useRef<Planet>();

  const { 
    gamePhase, 
    currentPlanet, 
    inventory, 
    score, 
    tools,
    collectDebris, 
    setGamePhase,
    addScore 
  } = useSpaceGame();
  
  const { playHit, playSuccess } = useAudio();
  const keys = useKeyboard();

  // Initialize game objects
  useEffect(() => {
    if (!canvasRef.current || !currentPlanet) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Initialize renderer
    rendererRef.current = new GameRenderer(ctx, canvas.width, canvas.height);

    // Initialize player with upgraded tools
    playerRef.current = new Player(canvas.width / 2, canvas.height / 2, tools);

    // Initialize planet
    planetRef.current = new Planet(
      currentPlanet.name,
      canvas.width - 100,
      100,
      currentPlanet.color
    );

    // Generate debris based on planet
    debrisRef.current = [];
    const debrisCount = 15 + (currentPlanet.difficulty * 5);
    for (let i = 0; i < debrisCount; i++) {
      const debrisType = currentPlanet.debrisTypes[
        Math.floor(Math.random() * currentPlanet.debrisTypes.length)
      ];
      
      debrisRef.current.push(new Debris(
        Math.random() * (canvas.width - 100) + 50,
        Math.random() * (canvas.height - 100) + 50,
        debrisType
      ));
    }

    console.log('Game initialized with', debrisRef.current.length, 'debris pieces');
  }, [currentPlanet]);

  // Game loop
  useEffect(() => {
    if (!rendererRef.current || !playerRef.current || gamePhase !== 'collecting') return;

    const gameLoop = () => {
      const player = playerRef.current!;
      const renderer = rendererRef.current!;
      const debris = debrisRef.current;
      const planet = planetRef.current!;

      // Handle input with upgraded speed
      if (keys.w || keys.ArrowUp) player.y -= player.speed;
      if (keys.s || keys.ArrowDown) player.y += player.speed;
      if (keys.a || keys.ArrowLeft) player.x -= player.speed;
      if (keys.d || keys.ArrowRight) player.x += player.speed;

      // Keep player in bounds
      player.x = Math.max(player.radius, Math.min(renderer.width - player.radius, player.x));
      player.y = Math.max(player.radius, Math.min(renderer.height - player.radius, player.y));

      // Deploy net and check debris collection
      if (keys[' ']) { // Spacebar
        player.deployNet();
        for (let i = debris.length - 1; i >= 0; i--) {
          const debrisPiece = debris[i];
          const distance = Math.sqrt(
            Math.pow(player.x - debrisPiece.x, 2) + 
            Math.pow(player.y - debrisPiece.y, 2)
          );
          
          // Check if debris is within net range
          if (distance <= player.netRadius) {
            // Collect debris
            collectDebris(debrisPiece.type, 1);
            addScore(debrisPiece.value);
            debris.splice(i, 1);
            playHit();
            console.log('Collected', debrisPiece.type, '- Score:', debrisPiece.value);
          }
        }
      }

      // Check if all debris collected
      if (debris.length === 0) {
        setGamePhase('manufacturing');
        playSuccess();
        console.log('All debris collected! Opening manufacturing panel');
      }

      // Update entities
      player.update();
      debris.forEach(d => d.update(renderer.width, renderer.height));
      planet.update();

      // Render everything
      renderer.clear();
      renderer.renderBackground();
      renderer.renderPlanet(planet);
      renderer.renderPlayer(player);
      debris.forEach(d => renderer.renderDebris(d));

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gamePhase, keys, collectDebris, addScore, setGamePhase, playHit, playSuccess]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && rendererRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        rendererRef.current.width = window.innerWidth;
        rendererRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      style={{ background: 'linear-gradient(to bottom, #000428, #004e92)' }}
    />
  );
}

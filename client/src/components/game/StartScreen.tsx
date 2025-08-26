import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSpaceGame } from "@/lib/stores/useSpaceGame";
import { Rocket, Star, Zap } from "lucide-react";

export default function StartScreen() {
  const { startGame, setGamePhase } = useSpaceGame();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-black">
      {/* Stars background */}
      <div className="absolute inset-0">
        {Array.from({ length: 100 }).map((_, i) => (
          <Star
            key={i}
            className="absolute text-white opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 8 + 4}px`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <Card className="relative z-10 w-full max-w-md mx-4 bg-black/80 border-purple-500/50 text-white">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Rocket className="h-16 w-16 text-purple-400" />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Space Salvage
          </CardTitle>
          <p className="text-gray-300 mt-2">
            Collect orbital debris and manufacture products for profit across the galaxy!
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-400" />
              <span>Travel to all seven planets in our solar system</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-green-400" />
              <span>Upgrade your tools and equipment</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-blue-400" />
              <span>Manufacture valuable products for profit</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-gray-400 bg-gray-900/50 p-3 rounded">
            <p><strong>Controls:</strong></p>
            <p>WASD or Arrow Keys - Move astronaut</p>
            <p>Spacebar - Deploy collection net</p>
            <p>M - Open manufacturing panel</p>
          </div>

          <div className="space-y-3">
            <Button 
              onClick={() => setGamePhase('tools_upgrade')}
              className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-semibold py-3"
            >
              Upgrade Tools
            </Button>
            <Button 
              onClick={startGame}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3"
            >
              Launch Mission
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

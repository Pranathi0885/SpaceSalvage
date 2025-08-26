import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSpaceGame } from "@/lib/stores/useSpaceGame";
import { ArrowLeft, Package, Star, Wrench } from "lucide-react";

export default function GameUI() {
  const { 
    score, 
    inventory, 
    currentPlanet, 
    gamePhase, 
    setGamePhase, 
    credits 
  } = useSpaceGame();

  const totalItems = Object.values(inventory).reduce((sum, count) => sum + count, 0);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-auto">
        <Card className="bg-black/80 border-purple-500/50 text-white p-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-medium">{score.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-sm">₹{credits.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-blue-400" />
              <span className="text-sm">{totalItems} items</span>
            </div>
          </div>
        </Card>

        <Card className="bg-black/80 border-purple-500/50 text-white p-3">
          <div className="text-center">
            <h3 className="text-sm font-medium text-purple-400">{currentPlanet?.name}</h3>
            <p className="text-xs text-gray-300">
              {gamePhase === 'collecting' ? 'Collecting Debris' : 'Manufacturing'}
            </p>
          </div>
        </Card>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setGamePhase('planet_selection')}
          className="border-purple-500/50 text-purple-400 hover:bg-purple-500/20"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Return
        </Button>
      </div>

      {/* Inventory Panel */}
      <Card className="absolute bottom-4 left-4 bg-black/80 border-purple-500/50 text-white p-4 pointer-events-auto">
        <div className="flex items-center gap-2 mb-3">
          <Package className="h-4 w-4 text-blue-400" />
          <span className="text-sm font-medium">Inventory</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {Object.entries(inventory).map(([type, count]) => (
            <div key={type} className="flex flex-col items-center p-2 bg-gray-900/50 rounded">
              <span className="text-gray-300 capitalize">{type}</span>
              <span className="text-white font-medium">{count}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Controls Help */}
      <Card className="absolute bottom-4 right-4 bg-black/80 border-purple-500/50 text-white p-3 pointer-events-auto">
        <div className="flex items-center gap-2 mb-2">
          <Wrench className="h-4 w-4 text-purple-400" />
          <span className="text-sm font-medium">Controls</span>
        </div>
        <div className="text-xs text-gray-300 space-y-1">
          <p>WASD / Arrows: Move</p>
          <p>Spacebar: Deploy Net</p>
          {gamePhase === 'collecting' && <p>M: Manufacturing</p>}
        </div>
      </Card>

      {/* Game Phase Instructions */}
      {gamePhase === 'collecting' && (
        <Card className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-black/80 border-purple-500/50 text-white p-3 pointer-events-auto">
          <p className="text-sm text-center text-purple-400">
            Move near debris and press Spacebar to deploy your collection net
          </p>
        </Card>
      )}
    </div>
  );
}

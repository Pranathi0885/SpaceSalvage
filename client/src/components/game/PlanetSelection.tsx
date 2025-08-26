import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSpaceGame } from "@/lib/stores/useSpaceGame";
import { planets } from "@/lib/game/gameData";
import { ArrowLeft, MapPin } from "lucide-react";

export default function PlanetSelection() {
  const { selectPlanet, setGamePhase, currentStage } = useSpaceGame();
  
  const isPlanetUnlocked = (planet: any) => planet.stageRequired <= currentStage;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-black p-4">
      <Card className="w-full max-w-4xl bg-black/80 border-purple-500/50 text-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl font-bold text-purple-400">
              Select Destination
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setGamePhase('start')}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/20"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
          <p className="text-gray-300">Choose a planet to begin your salvage mission</p>
        </CardHeader>

        <CardContent>
          <div className="mb-4 text-center">
            <p className="text-sm text-blue-400">🌍 Your journey begins from Earth orbit</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {planets.map((planet) => {
              const isUnlocked = isPlanetUnlocked(planet);
              
              return (
              <Card 
                key={planet.id}
                className={`bg-gray-900/50 border-gray-700 transition-colors ${
                  isUnlocked 
                    ? 'hover:border-purple-500/50 cursor-pointer' 
                    : 'opacity-50 cursor-not-allowed border-red-700/50'
                }`}
                onClick={() => isUnlocked && selectPlanet(planet.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className={`h-5 w-5 ${isUnlocked ? 'text-purple-400' : 'text-gray-600'}`} />
                      <CardTitle className={`text-lg ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>
                        {planet.name}
                      </CardTitle>
                    </div>
                    {!isUnlocked && (
                      <div className="text-xs bg-red-900/50 text-red-400 px-2 py-1 rounded">
                        🔒 Stage {planet.stageRequired}
                      </div>
                    )}
                    {isUnlocked && planet.stageRequired > 1 && (
                      <div className="text-xs bg-green-900/50 text-green-400 px-2 py-1 rounded">
                        ✓ Unlocked
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  <p className={`text-sm ${isUnlocked ? 'text-gray-300' : 'text-gray-500'}`}>
                    {isUnlocked ? planet.description : 'Complete previous missions to unlock this planet'}
                  </p>
                  
                  {isUnlocked && (
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Debris Density:</span>
                        <span className="text-yellow-400">
                          {'★'.repeat(planet.difficulty)}{'☆'.repeat(5 - planet.difficulty)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Distance:</span>
                        <span className="text-blue-400">{planet.distance} AU</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Profit Multiplier:</span>
                        <span className="text-green-400">{planet.profitMultiplier}x</span>
                      </div>
                    </div>
                  )}

                  {isUnlocked && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Available Debris:</p>
                      <div className="flex flex-wrap gap-1">
                        {planet.debrisTypes.map((type) => (
                          <span 
                            key={type}
                            className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button 
                    className={`w-full mt-3 ${
                      isUnlocked 
                        ? 'bg-purple-600 hover:bg-purple-700' 
                        : 'bg-gray-600 cursor-not-allowed'
                    }`}
                    disabled={!isUnlocked}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isUnlocked) selectPlanet(planet.id);
                    }}
                  >
                    {isUnlocked ? `Launch to ${planet.name}` : `Locked - Stage ${planet.stageRequired} Required`}
                  </Button>
                </CardContent>
              </Card>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-gray-900/50 rounded border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-purple-400">Mission Progress</p>
              <p className="text-sm text-gray-400">Current Stage: {currentStage}</p>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
              <div 
                className="bg-purple-500 h-2 rounded-full transition-all"
                style={{ width: `${Math.min((currentStage / planets.length) * 100, 100)}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 text-center">
              Complete missions to unlock distant planets across the solar system
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSpaceGame } from "@/lib/stores/useSpaceGame";
import { recipes } from "@/lib/game/gameData";
import { ArrowRight, Package, Star, X } from "lucide-react";

export default function ManufacturingPanel() {
  const { 
    inventory, 
    credits,
    manufactureProduct, 
    setGamePhase,
    currentPlanet,
    completeMission
  } = useSpaceGame();

  const canCraft = (recipe: typeof recipes[0]) => {
    return Object.entries(recipe.ingredients).every(
      ([material, required]) => inventory[material] >= required
    );
  };

  const handleCraft = (recipe: typeof recipes[0]) => {
    if (canCraft(recipe)) {
      const profit = recipe.baseValue * (currentPlanet?.profitMultiplier || 1);
      manufactureProduct(recipe.ingredients, profit);
      console.log(`Manufactured ${recipe.name} for ${profit} credits`);
    }
  };

  const availableRecipes = recipes.filter(recipe => 
    Object.keys(recipe.ingredients).some(material => inventory[material] > 0)
  );

  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl bg-black/90 border-purple-500/50 text-white max-h-[80vh] overflow-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-purple-400">
              Manufacturing Bay
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setGamePhase('planet_selection')}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-gray-300">Convert raw materials into valuable products</p>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-green-400">Credits: ₹{credits.toLocaleString()}</span>
            <span className="text-purple-400">
              Profit Multiplier: {currentPlanet?.profitMultiplier}x
            </span>
          </div>
        </CardHeader>

        <CardContent>
          {availableRecipes.length === 0 ? (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No materials available for manufacturing</p>
              <Button 
                onClick={() => setGamePhase('collecting')}
                className="mt-4 bg-purple-600 hover:bg-purple-700"
              >
                Continue Collecting
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableRecipes.map((recipe) => {
                const canMake = canCraft(recipe);
                const profit = recipe.baseValue * (currentPlanet?.profitMultiplier || 1);

                return (
                  <Card 
                    key={recipe.id}
                    className={`bg-gray-900/50 border-gray-700 ${
                      canMake ? 'hover:border-green-500/50' : 'opacity-60'
                    }`}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-white flex items-center gap-2">
                        <Package className="h-5 w-5 text-purple-400" />
                        {recipe.name}
                      </CardTitle>
                      <p className="text-sm text-gray-300">{recipe.description}</p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-400 mb-2">Required Materials:</p>
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(recipe.ingredients).map(([material, required]) => (
                            <div 
                              key={material}
                              className={`flex justify-between text-xs p-2 rounded ${
                                inventory[material] >= required 
                                  ? 'bg-green-900/30 text-green-300' 
                                  : 'bg-red-900/30 text-red-300'
                              }`}
                            >
                              <span className="capitalize">{material}</span>
                              <span>{inventory[material]}/{required}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-700">
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-400" />
                          <span className="text-green-400 font-medium">
                            ₹{profit.toLocaleString()}
                          </span>
                        </div>
                        <Button
                          onClick={() => handleCraft(recipe)}
                          disabled={!canMake}
                          className={`${
                            canMake 
                              ? 'bg-green-600 hover:bg-green-700' 
                              : 'bg-gray-600 cursor-not-allowed'
                          }`}
                        >
                          <ArrowRight className="h-4 w-4 mr-2" />
                          Craft
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          <div className="mt-6 flex justify-center gap-4">
            <Button
              variant="outline"
              onClick={() => setGamePhase('collecting')}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/20"
            >
              Continue Collecting
            </Button>
            <Button
              onClick={() => {
                completeMission();
                setGamePhase('planet_selection');
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              Complete Mission & Return
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

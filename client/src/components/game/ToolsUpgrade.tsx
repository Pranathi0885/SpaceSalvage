import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSpaceGame } from "@/lib/stores/useSpaceGame";
import { ArrowLeft, Zap, Rocket, Search, Star } from "lucide-react";

const toolUpgrades = [
  {
    id: 'netSize',
    name: 'Collection Net Size',
    description: 'Increase the radius of your collection net',
    icon: <Search className="h-6 w-6 text-blue-400" />,
    baseCost: 500,
    currentLevel: (tools: any) => Math.floor((tools.netSize - 25) / 10) + 1,
    maxLevel: 5,
    benefit: '+10 collection radius'
  },
  {
    id: 'jetpackSpeed',
    name: 'Jetpack Speed',
    description: 'Move faster through space',
    icon: <Rocket className="h-6 w-6 text-red-400" />,
    baseCost: 750,
    currentLevel: (tools: any) => Math.floor((tools.jetpackSpeed - 5) / 2) + 1,
    maxLevel: 5,
    benefit: '+2 movement speed'
  },
  {
    id: 'scannerRange',
    name: 'Debris Scanner',
    description: 'Highlight valuable debris from farther away',
    icon: <Zap className="h-6 w-6 text-yellow-400" />,
    baseCost: 1000,
    currentLevel: (tools: any) => Math.floor((tools.scannerRange - 50) / 25) + 1,
    maxLevel: 4,
    benefit: '+25 scanner range'
  }
];

export default function ToolsUpgrade() {
  const { credits, tools, upgradeTool, setGamePhase } = useSpaceGame();

  const getUpgradeCost = (tool: any, currentLevel: number) => {
    return tool.baseCost * currentLevel;
  };

  const canAfford = (cost: number) => credits >= cost;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-black p-4">
      <Card className="w-full max-w-4xl bg-black/80 border-purple-500/50 text-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl font-bold text-purple-400">
              Tools & Equipment Upgrade
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setGamePhase('planet_selection')}
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/20"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
          <p className="text-gray-300">Enhance your equipment to collect debris more efficiently</p>
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-yellow-400" />
            <span className="text-green-400 font-medium">Credits: ₹{credits.toLocaleString()}</span>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {toolUpgrades.map((tool) => {
              const currentLevel = tool.currentLevel(tools);
              const isMaxLevel = currentLevel >= tool.maxLevel;
              const upgradeCost = getUpgradeCost(tool, currentLevel);
              const affordable = canAfford(upgradeCost);

              return (
                <Card 
                  key={tool.id}
                  className="bg-gray-900/50 border-gray-700"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      {tool.icon}
                      <div>
                        <CardTitle className="text-lg text-white">{tool.name}</CardTitle>
                        <p className="text-xs text-gray-400">Level {currentLevel}/{tool.maxLevel}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-300">{tool.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Upgrade Benefit:</span>
                        <span className="text-green-400">{tool.benefit}</span>
                      </div>
                      
                      {/* Progress bar */}
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-purple-500 h-2 rounded-full transition-all"
                          style={{ width: `${(currentLevel / tool.maxLevel) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-700">
                      {isMaxLevel ? (
                        <div className="text-center">
                          <span className="text-yellow-400 text-sm font-medium">MAX LEVEL</span>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-400">Upgrade Cost:</span>
                            <span className={`text-sm font-medium ${
                              affordable ? 'text-green-400' : 'text-red-400'
                            }`}>
                              ₹{upgradeCost.toLocaleString()}
                            </span>
                          </div>
                          <Button
                            onClick={() => upgradeTool(tool.id as any, upgradeCost)}
                            disabled={!affordable}
                            className={`w-full ${
                              affordable 
                                ? 'bg-purple-600 hover:bg-purple-700' 
                                : 'bg-gray-600 cursor-not-allowed'
                            }`}
                          >
                            {affordable ? 'Upgrade' : 'Insufficient Credits'}
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400 mb-4">
              Earn more credits by collecting debris and manufacturing products
            </p>
            <Button
              onClick={() => setGamePhase('planet_selection')}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              Continue to Planet Selection
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
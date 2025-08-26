import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { planets, recipes } from "@/lib/game/gameData";

export type GamePhase = "start" | "planet_selection" | "traveling" | "collecting" | "manufacturing";

interface Planet {
  id: string;
  name: string;
  description: string;
  distance: number;
  difficulty: number;
  profitMultiplier: number;
  debrisTypes: string[];
  color: string;
  stageRequired: number;
}

interface Inventory {
  [key: string]: number;
}

interface SpaceGameState {
  gamePhase: GamePhase;
  currentPlanet: Planet | null;
  currentStage: number;
  score: number;
  credits: number;
  inventory: Inventory;
  
  // Actions
  startGame: () => void;
  setGamePhase: (phase: GamePhase) => void;
  selectPlanet: (planetId: string) => void;
  collectDebris: (type: string, amount: number) => void;
  addScore: (points: number) => void;
  manufactureProduct: (ingredients: Inventory, profit: number) => void;
  reset: () => void;
}

const initialInventory: Inventory = {
  nuts: 0,
  bolts: 0,
  'satellite parts': 0,
  'metal scraps': 0,
  'circuit boards': 0,
  'fuel cells': 0,
};

export const useSpaceGame = create<SpaceGameState>()(
  subscribeWithSelector((set, get) => ({
    gamePhase: "start",
    currentPlanet: null,
    currentStage: 1,
    score: 0,
    credits: 1000,
    inventory: { ...initialInventory },
    
    startGame: () => {
      console.log("Starting game");
      set({ gamePhase: "planet_selection" });
    },
    
    setGamePhase: (phase) => {
      console.log(`Changing game phase to: ${phase}`);
      set({ gamePhase: phase });
    },
    
    selectPlanet: (planetId) => {
      const planet = planets.find(p => p.id === planetId);
      if (planet) {
        console.log(`Selected planet: ${planet.name}`);
        set({ 
          currentPlanet: planet, 
          gamePhase: "collecting" 
        });
      }
    },
    
    collectDebris: (type, amount) => {
      set((state) => ({
        inventory: {
          ...state.inventory,
          [type]: (state.inventory[type] || 0) + amount
        }
      }));
      console.log(`Collected ${amount} ${type}`);
    },
    
    addScore: (points) => {
      set((state) => ({
        score: state.score + points
      }));
    },
    
    manufactureProduct: (ingredients, profit) => {
      set((state) => {
        const newInventory = { ...state.inventory };
        
        // Remove ingredients
        Object.entries(ingredients).forEach(([material, amount]) => {
          newInventory[material] = Math.max(0, newInventory[material] - amount);
        });
        
        return {
          inventory: newInventory,
          credits: state.credits + profit,
          score: state.score + Math.floor(profit / 10)
        };
      });
      console.log(`Manufactured product for ${profit} credits`);
    },
    
    reset: () => {
      set({
        gamePhase: "start",
        currentPlanet: null,
        currentStage: 1,
        score: 0,
        credits: 1000,
        inventory: { ...initialInventory }
      });
    }
  }))
);

// Planet data
export const planets = [
  {
    id: 'earth',
    name: 'Earth Orbit',
    description: 'Low orbit around Earth with basic space debris',
    distance: 0.1,
    difficulty: 1,
    profitMultiplier: 1.0,
    debrisTypes: ['nuts', 'bolts', 'metal scraps'],
    color: '#4488ff',
    stageRequired: 1
  },
  {
    id: 'luna',
    name: 'Luna',
    description: 'Moon orbit with abandoned satellite components',
    distance: 0.4,
    difficulty: 2,
    profitMultiplier: 1.5,
    debrisTypes: ['nuts', 'bolts', 'satellite parts', 'circuit boards'],
    color: '#cccccc',
    stageRequired: 1
  },
  {
    id: 'mars',
    name: 'Mars',
    description: 'Mars orbit containing failed mission debris',
    distance: 1.5,
    difficulty: 3,
    profitMultiplier: 2.0,
    debrisTypes: ['satellite parts', 'circuit boards', 'fuel cells', 'metal scraps'],
    color: '#ff4444',
    stageRequired: 2
  },
  {
    id: 'europa',
    name: 'Europa',
    description: 'Jupiter moon with advanced research station wreckage',
    distance: 5.2,
    difficulty: 4,
    profitMultiplier: 3.0,
    debrisTypes: ['circuit boards', 'fuel cells', 'satellite parts'],
    color: '#88ccff',
    stageRequired: 3
  },
  {
    id: 'titan',
    name: 'Titan',
    description: 'Saturn moon with rare materials from deep space missions',
    distance: 9.5,
    difficulty: 5,
    profitMultiplier: 4.0,
    debrisTypes: ['fuel cells', 'circuit boards', 'satellite parts'],
    color: '#ffaa44',
    stageRequired: 4
  }
];

// Manufacturing recipes
export const recipes = [
  {
    id: 'basic_components',
    name: 'Basic Components',
    description: 'Simple manufactured parts from nuts and bolts',
    ingredients: {
      'nuts': 5,
      'bolts': 3
    },
    baseValue: 200
  },
  {
    id: 'communication_array',
    name: 'Communication Array',
    description: 'Rebuilt satellite communication equipment',
    ingredients: {
      'satellite parts': 2,
      'circuit boards': 1,
      'metal scraps': 3
    },
    baseValue: 800
  },
  {
    id: 'power_module',
    name: 'Power Module',
    description: 'Advanced power generation system',
    ingredients: {
      'fuel cells': 2,
      'circuit boards': 3,
      'metal scraps': 2
    },
    baseValue: 1500
  },
  {
    id: 'navigation_computer',
    name: 'Navigation Computer',
    description: 'High-tech navigation system for spacecraft',
    ingredients: {
      'circuit boards': 4,
      'satellite parts': 1,
      'nuts': 10,
      'bolts': 8
    },
    baseValue: 2200
  },
  {
    id: 'fusion_reactor',
    name: 'Fusion Reactor',
    description: 'Ultimate power source from premium materials',
    ingredients: {
      'fuel cells': 5,
      'circuit boards': 6,
      'satellite parts': 3,
      'metal scraps': 5
    },
    baseValue: 5000
  }
];

// Debris value and rarity
export const debrisInfo = {
  'nuts': { value: 10, rarity: 0.4 },
  'bolts': { value: 15, rarity: 0.35 },
  'metal scraps': { value: 20, rarity: 0.3 },
  'satellite parts': { value: 50, rarity: 0.15 },
  'circuit boards': { value: 75, rarity: 0.1 },
  'fuel cells': { value: 100, rarity: 0.05 }
};

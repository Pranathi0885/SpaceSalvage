// Base entity class
export class Entity {
  x: number;
  y: number;
  radius: number;
  
  constructor(x: number, y: number, radius: number = 10) {
    this.x = x;
    this.y = y;
    this.radius = radius;
  }
  
  update() {
    // Override in subclasses
  }
}

// Player spaceship
export class Player extends Entity {
  constructor(x: number, y: number) {
    super(x, y, 15);
  }
  
  update() {
    // Player update logic (if needed)
  }
}

// Debris pieces
export class Debris extends Entity {
  type: string;
  value: number;
  rotation: number;
  rotationSpeed: number;
  
  constructor(x: number, y: number, type: string) {
    super(x, y, 8);
    this.type = type;
    this.value = this.getValueForType(type);
    this.rotation = 0;
    this.rotationSpeed = (Math.random() - 0.5) * 0.1;
  }
  
  private getValueForType(type: string): number {
    const values: { [key: string]: number } = {
      'nuts': 10,
      'bolts': 15,
      'satellite parts': 50,
      'metal scraps': 20,
      'circuit boards': 75,
      'fuel cells': 100
    };
    return values[type] || 10;
  }
  
  update() {
    this.rotation += this.rotationSpeed;
  }
}

// Planets
export class Planet extends Entity {
  name: string;
  color: string;
  
  constructor(name: string, x: number, y: number, color: string) {
    super(x, y, 60);
    this.name = name;
    this.color = color;
  }
  
  update() {
    // Planet animations (if needed)
  }
}

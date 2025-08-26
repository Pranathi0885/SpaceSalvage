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

// Player astronaut
export class Player extends Entity {
  hasNet: boolean;
  netRadius: number;
  speed: number;
  
  constructor(x: number, y: number, tools?: any) {
    super(x, y, 15);
    this.hasNet = false;
    this.netRadius = tools?.netSize || 25;
    this.speed = tools?.jetpackSpeed || 5;
  }
  
  update() {
    // Player update logic (if needed)
  }
  
  deployNet() {
    this.hasNet = true;
    setTimeout(() => {
      this.hasNet = false;
    }, 500); // Net deploys for 500ms
  }
}

// Debris pieces
export class Debris extends Entity {
  type: string;
  value: number;
  rotation: number;
  rotationSpeed: number;
  velocityX: number;
  velocityY: number;
  
  constructor(x: number, y: number, type: string) {
    super(x, y, 8);
    this.type = type;
    this.value = this.getValueForType(type);
    this.rotation = 0;
    this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    this.velocityX = (Math.random() - 0.5) * 2; // Random horizontal movement
    this.velocityY = (Math.random() - 0.5) * 2; // Random vertical movement
  }
  
  private getValueForType(type: string): number {
    const values: { [key: string]: number } = {
      'nuts': 10,
      'bolts': 15,
      'satellite parts': 50,
      'metal scraps': 20,
      'circuit boards': 75,
      'fuel cells': 100,
      'advanced alloys': 150,
      'quantum cores': 250
    };
    return values[type] || 10;
  }
  
  update(canvasWidth: number, canvasHeight: number) {
    this.rotation += this.rotationSpeed;
    
    // Move debris
    this.x += this.velocityX;
    this.y += this.velocityY;
    
    // Bounce off edges
    if (this.x <= this.radius || this.x >= canvasWidth - this.radius) {
      this.velocityX *= -1;
      this.x = Math.max(this.radius, Math.min(canvasWidth - this.radius, this.x));
    }
    if (this.y <= this.radius || this.y >= canvasHeight - this.radius) {
      this.velocityY *= -1;
      this.y = Math.max(this.radius, Math.min(canvasHeight - this.radius, this.y));
    }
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

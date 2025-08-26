import { Player, Debris, Planet } from "./entities";

export class GameRenderer {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  
  constructor(ctx: CanvasRenderingContext2D, width: number, height: number) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
  }
  
  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }
  
  renderBackground() {
    // Stars
    this.ctx.fillStyle = 'white';
    for (let i = 0; i < 100; i++) {
      const x = (i * 137.508) % this.width; // Pseudo-random but consistent
      const y = (i * 41.237) % this.height;
      const size = ((i * 7.489) % 3) + 1;
      
      this.ctx.globalAlpha = 0.3 + ((i * 3.141) % 0.7);
      this.ctx.fillRect(x, y, size, size);
    }
    this.ctx.globalAlpha = 1;
  }
  
  renderPlayer(player: Player) {
    this.ctx.save();
    this.ctx.translate(player.x, player.y);
    
    // Draw spaceship as a triangle
    this.ctx.fillStyle = '#00ff88';
    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 2;
    
    this.ctx.beginPath();
    this.ctx.moveTo(0, -player.radius);
    this.ctx.lineTo(-player.radius * 0.6, player.radius * 0.8);
    this.ctx.lineTo(player.radius * 0.6, player.radius * 0.8);
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.stroke();
    
    // Engine glow
    this.ctx.fillStyle = '#ff4444';
    this.ctx.beginPath();
    this.ctx.arc(0, player.radius * 0.6, 3, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.restore();
  }
  
  renderDebris(debris: Debris) {
    this.ctx.save();
    this.ctx.translate(debris.x, debris.y);
    this.ctx.rotate(debris.rotation);
    
    const colors: { [key: string]: string } = {
      'nuts': '#ffaa00',
      'bolts': '#888888',
      'satellite parts': '#4488ff',
      'metal scraps': '#666666',
      'circuit boards': '#00ff44',
      'fuel cells': '#ff44ff'
    };
    
    this.ctx.fillStyle = colors[debris.type] || '#ffffff';
    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 1;
    
    // Draw different shapes based on type
    if (debris.type === 'nuts' || debris.type === 'bolts') {
      // Hexagon for nuts/bolts
      this.ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const x = Math.cos(angle) * debris.radius * 0.8;
        const y = Math.sin(angle) * debris.radius * 0.8;
        if (i === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      }
      this.ctx.closePath();
    } else if (debris.type === 'satellite parts') {
      // Rectangle for satellite parts
      this.ctx.fillRect(-debris.radius * 0.8, -debris.radius * 0.6, debris.radius * 1.6, debris.radius * 1.2);
    } else {
      // Circle for other types
      this.ctx.beginPath();
      this.ctx.arc(0, 0, debris.radius * 0.8, 0, Math.PI * 2);
      this.ctx.closePath();
    }
    
    this.ctx.fill();
    this.ctx.stroke();
    
    this.ctx.restore();
  }
  
  renderPlanet(planet: Planet) {
    this.ctx.save();
    this.ctx.translate(planet.x, planet.y);
    
    // Planet body
    this.ctx.fillStyle = planet.color;
    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 2;
    
    this.ctx.beginPath();
    this.ctx.arc(0, 0, planet.radius, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.stroke();
    
    // Planet details (surface features)
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    this.ctx.beginPath();
    this.ctx.arc(-planet.radius * 0.3, -planet.radius * 0.3, planet.radius * 0.2, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.beginPath();
    this.ctx.arc(planet.radius * 0.2, planet.radius * 0.4, planet.radius * 0.15, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.restore();
  }
}

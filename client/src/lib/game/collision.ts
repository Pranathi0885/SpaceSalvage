import { Entity } from "./entities";

// Simple AABB collision detection
export function checkCollision(entity1: Entity, entity2: Entity): boolean {
  const dx = entity1.x - entity2.x;
  const dy = entity1.y - entity2.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  return distance < (entity1.radius + entity2.radius);
}

// Check if point is within entity bounds
export function checkPointInEntity(x: number, y: number, entity: Entity): boolean {
  const dx = x - entity.x;
  const dy = y - entity.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  return distance <= entity.radius;
}

// Get distance between two entities
export function getDistance(entity1: Entity, entity2: Entity): number {
  const dx = entity1.x - entity2.x;
  const dy = entity1.y - entity2.y;
  return Math.sqrt(dx * dx + dy * dy);
}

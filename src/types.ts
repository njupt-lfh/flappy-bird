export interface Bird {
  x: number;
  y: number;
  velocityY: number;
  rotation: number;
}

export interface Pipe {
  id: number;
  x: number;
  topHeight: number;
  passed: boolean;
}

export type GameState = 'menu' | 'playing' | 'gameover';

export interface GameConfig {
  gravity: number;
  jumpForce: number;
  speed: number;
  gapSize: number;
  pipeWidth: number;
  birdSize: number;
  groundHeight: number;
  spawnInterval: number;
  rotationSpeed: number;
  maxRotation: number;
  minRotation: number;
}
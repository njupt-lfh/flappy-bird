import type { Bird, Pipe, GameConfig } from '../types';

export function applyGravity(bird: Bird, config: GameConfig): Bird {
  return {
    ...bird,
    velocityY: bird.velocityY + config.gravity,
    y: bird.y + bird.velocityY,
  };
}

export function jump(bird: Bird, config: GameConfig): Bird {
  return {
    ...bird,
    velocityY: config.jumpForce,
    rotation: config.maxRotation,
  };
}

export function updateRotation(bird: Bird, config: GameConfig): Bird {
  const targetRotation = bird.velocityY > 0 
    ? Math.min(bird.rotation + config.rotationSpeed, config.maxRotation)
    : Math.max(bird.rotation - config.rotationSpeed * 2, config.minRotation);
  return {
    ...bird,
    rotation: targetRotation,
  };
}

export function movePipes(pipes: Pipe[], config: GameConfig): Pipe[] {
  return pipes.map(pipe => ({
    ...pipe,
    x: pipe.x - config.speed,
  })).filter(pipe => pipe.x + config.pipeWidth > -50);
}

export function checkCollision(
  bird: Bird,
  pipes: Pipe[],
  config: GameConfig,
  canvasHeight: number
): boolean {
  const birdRadius = config.birdSize / 2;
  const birdLeft = bird.x - birdRadius;
  const birdRight = bird.x + birdRadius;
  const birdTop = bird.y - birdRadius;
  const birdBottom = bird.y + birdRadius;

  if (birdTop < 0 || birdBottom > canvasHeight - config.groundHeight) {
    return true;
  }

  for (const pipe of pipes) {
    const pipeLeft = pipe.x;
    const pipeRight = pipe.x + config.pipeWidth;
    const pipeTopBottom = pipe.topHeight;
    const pipeBottomTop = pipe.topHeight + config.gapSize;

    if (birdRight > pipeLeft && birdLeft < pipeRight) {
      if (birdTop < pipeTopBottom || birdBottom > pipeBottomTop) {
        return true;
      }
    }
  }

  return false;
}

export function checkPassedPipes(bird: Bird, pipes: Pipe[]): Pipe[] {
  return pipes.map(pipe => ({
    ...pipe,
    passed: pipe.passed || bird.x > pipe.x + 70,
  }));
}

export function calculateScore(pipes: Pipe[]): number {
  return pipes.filter(pipe => pipe.passed).length;
}
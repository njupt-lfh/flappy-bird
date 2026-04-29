import type { Bird, Pipe, GameConfig } from '../types';

export function drawBird(
  ctx: CanvasRenderingContext2D,
  bird: Bird,
  config: GameConfig
): void {
  ctx.save();
  ctx.translate(bird.x, bird.y);
  ctx.rotate((bird.rotation * Math.PI) / 180);
  
  const radius = config.birdSize / 2;
  
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#FF8C00';
  ctx.beginPath();
  ctx.arc(-radius * 0.3, -radius * 0.2, radius * 0.15, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(radius * 0.2, -radius * 0.3, radius * 0.1, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
}

export function drawPipes(
  ctx: CanvasRenderingContext2D,
  pipes: Pipe[],
  config: GameConfig,
  canvasHeight: number
): void {
  ctx.fillStyle = '#2E8B57';
  
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, 0, config.pipeWidth, pipe.topHeight);
    
    ctx.fillRect(
      pipe.x,
      pipe.topHeight + config.gapSize,
      config.pipeWidth,
      canvasHeight - pipe.topHeight - config.gapSize - config.groundHeight
    );
    
    ctx.fillStyle = '#3CB371';
    ctx.fillRect(pipe.x - 5, pipe.topHeight - 10, config.pipeWidth + 10, 15);
    ctx.fillRect(pipe.x - 5, pipe.topHeight + config.gapSize - 5, config.pipeWidth + 10, 15);
    ctx.fillStyle = '#2E8B57';
  });
}

export function drawGround(
  ctx: CanvasRenderingContext2D,
  config: GameConfig,
  canvasWidth: number,
  canvasHeight: number,
  offset: number
): void {
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(0, canvasHeight - config.groundHeight, canvasWidth, config.groundHeight);
  
  ctx.fillStyle = '#654321';
  const tileWidth = 30;
  for (let x = offset % tileWidth; x < canvasWidth; x += tileWidth) {
    ctx.fillRect(x, canvasHeight - config.groundHeight, tileWidth / 2, config.groundHeight);
  }
}

export function drawScore(
  ctx: CanvasRenderingContext2D,
  score: number,
  canvasWidth: number,
  fontSize: number = 48
): void {
  ctx.fillStyle = '#FFF';
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 3;
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = 'center';
  
  const text = score.toString();
  ctx.strokeText(text, canvasWidth / 2, 60);
  ctx.fillText(text, canvasWidth / 2, 60);
}

export function drawMenu(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  highScore: number
): void {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  
  ctx.fillStyle = '#FFF';
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 4;
  
  ctx.font = 'bold 64px Arial';
  ctx.textAlign = 'center';
  ctx.strokeText('FLAPPY BIRD', canvasWidth / 2, canvasHeight / 2 - 80);
  ctx.fillText('FLAPPY BIRD', canvasWidth / 2, canvasHeight / 2 - 80);
  
  ctx.font = 'bold 32px Arial';
  ctx.strokeText('点击或按空格开始', canvasWidth / 2, canvasHeight / 2 + 20);
  ctx.fillText('点击或按空格开始', canvasWidth / 2, canvasHeight / 2 + 20);
  
  if (highScore > 0) {
    ctx.font = '24px Arial';
    ctx.strokeText(`最高分: ${highScore}`, canvasWidth / 2, canvasHeight / 2 + 80);
    ctx.fillText(`最高分: ${highScore}`, canvasWidth / 2, canvasHeight / 2 + 80);
  }
}

export function drawGameOver(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  score: number,
  highScore: number,
  isNewHighScore: boolean
): void {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  
  ctx.fillStyle = '#FF6B6B';
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 4;
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  ctx.strokeText('游戏结束', canvasWidth / 2, canvasHeight / 2 - 60);
  ctx.fillText('游戏结束', canvasWidth / 2, canvasHeight / 2 - 60);
  
  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 36px Arial';
  ctx.strokeText(`得分: ${score}`, canvasWidth / 2, canvasHeight / 2 + 10);
  ctx.fillText(`得分: ${score}`, canvasWidth / 2, canvasHeight / 2 + 10);
  
  if (isNewHighScore) {
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 28px Arial';
    ctx.strokeText('🎉 新纪录！', canvasWidth / 2, canvasHeight / 2 + 60);
    ctx.fillText('🎉 新纪录！', canvasWidth / 2, canvasHeight / 2 + 60);
  } else {
    ctx.font = '24px Arial';
    ctx.strokeText(`最高分: ${highScore}`, canvasWidth / 2, canvasHeight / 2 + 60);
    ctx.fillText(`最高分: ${highScore}`, canvasWidth / 2, canvasHeight / 2 + 60);
  }
  
  ctx.font = '28px Arial';
  ctx.strokeText('点击或按空格重新开始', canvasWidth / 2, canvasHeight / 2 + 110);
  ctx.fillText('点击或按空格重新开始', canvasWidth / 2, canvasHeight / 2 + 110);
}
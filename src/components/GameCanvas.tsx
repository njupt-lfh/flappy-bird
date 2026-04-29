import React, { useRef, useEffect, useCallback } from 'react';
import type { Bird, Pipe, GameState } from '../types';
import { CONFIG } from '../config';
import {
  drawBird,
  drawPipes,
  drawGround,
  drawScore,
  drawMenu,
  drawGameOver,
} from '../utils/render';

interface GameCanvasProps {
  gameState: GameState;
  bird: Bird;
  pipes: Pipe[];
  score: number;
  highScore: number;
  screenShake: boolean;
  groundOffset: number;
  handleJump: () => void;
  updateGame: (timestamp: number) => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  gameState,
  bird,
  pipes,
  score,
  highScore,
  screenShake,
  groundOffset,
  handleJump,
  updateGame,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#71C5CF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawPipes(ctx, pipes, CONFIG, canvas.height);
    drawGround(ctx, CONFIG, canvas.width, canvas.height, groundOffset);
    drawBird(ctx, bird, CONFIG);
    drawScore(ctx, score, canvas.width);

    if (gameState === 'menu') {
      drawMenu(ctx, canvas.width, canvas.height, highScore);
    } else if (gameState === 'gameover') {
      drawGameOver(ctx, canvas.width, canvas.height, score, highScore, score >= highScore && score > 0);
    }
  }, [bird, pipes, score, highScore, gameState, groundOffset]);

  useEffect(() => {
    const handleAnimation = (timestamp: number) => {
      updateGame(timestamp);
      render();
      animationRef.current = requestAnimationFrame(handleAnimation);
    };

    animationRef.current = requestAnimationFrame(handleAnimation);

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [updateGame, render]);

  useEffect(() => {
    const handleClick = () => handleJump();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleJump();
      }
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleJump]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeCanvas = () => {
      const maxWidth = Math.min(window.innerWidth - 20, 400);
      canvas.width = 400;
      canvas.height = 600;
      canvas.style.width = `${maxWidth}px`;
      canvas.style.height = `${maxWidth * 1.5}px`;
      container.style.width = `${maxWidth}px`;
      container.style.height = `${maxWidth * 1.5}px`;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  return (
    <div
      ref={containerRef}
      className="game-container"
      style={{
        transform: screenShake ? 'translate(3px, 3px)' : 'translate(0, 0)',
        transition: screenShake ? 'transform 0.05s' : 'none',
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
};
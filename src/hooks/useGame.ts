import { useState, useCallback, useEffect, useRef } from 'react';
import type { Bird, Pipe, GameState } from '../types';
import { CONFIG } from '../config';
import {
  applyGravity,
  jump,
  updateRotation,
  movePipes,
  checkCollision,
  checkPassedPipes,
  calculateScore,
} from '../utils/physics';

export function useGame(canvasWidth: number, canvasHeight: number) {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [bird, setBird] = useState<Bird>({
    x: canvasWidth / 4,
    y: canvasHeight / 2,
    velocityY: 0,
    rotation: 0,
  });
  const [pipes, setPipes] = useState<Pipe[]>([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [screenShake, setScreenShake] = useState(false);
  
  const pipeIdRef = useRef(0);
  const lastSpawnTimeRef = useRef(0);
  const groundOffsetRef = useRef(0);

  const spawnPipe = useCallback((): Pipe => {
    const minHeight = 80;
    const maxHeight = canvasHeight - CONFIG.groundHeight - CONFIG.gapSize - minHeight;
    const topHeight = Math.random() * maxHeight + minHeight;
    
    return {
      id: pipeIdRef.current++,
      x: canvasWidth + 50,
      topHeight,
      passed: false,
    };
  }, [canvasWidth]);

  const resetGame = useCallback(() => {
    setBird({
      x: canvasWidth / 4,
      y: canvasHeight / 2,
      velocityY: 0,
      rotation: 0,
    });
    setPipes([]);
    setScore(0);
    pipeIdRef.current = 0;
    lastSpawnTimeRef.current = 0;
    groundOffsetRef.current = 0;
  }, [canvasWidth, canvasHeight]);

  const handleJump = useCallback(() => {
    if (gameState === 'menu') {
      setGameState('playing');
      resetGame();
    } else if (gameState === 'playing') {
      setBird(prev => jump(prev, CONFIG));
    } else if (gameState === 'gameover') {
      resetGame();
      setGameState('playing');
    }
  }, [gameState, resetGame]);

  const updateGame = useCallback((timestamp: number) => {
    if (gameState !== 'playing') return;

    groundOffsetRef.current += CONFIG.speed;

    if (timestamp - lastSpawnTimeRef.current > CONFIG.spawnInterval) {
      setPipes(prev => [...prev, spawnPipe()]);
      lastSpawnTimeRef.current = timestamp;
    }

    setBird(prev => {
      const withGravity = applyGravity(prev, CONFIG);
      return updateRotation(withGravity, CONFIG);
    });

    setPipes(prev => {
      const moved = movePipes(prev, CONFIG);
      const checked = checkPassedPipes(bird, moved);
      const newPassed = checked.filter(p => p.passed).length;
      const oldPassed = prev.filter(p => p.passed).length;
      if (newPassed > oldPassed) {
        setScore(prev => prev + (newPassed - oldPassed));
      }
      return checked;
    });
  }, [gameState, bird, spawnPipe]);

  useEffect(() => {
    const saved = localStorage.getItem('flappy-highscore');
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  useEffect(() => {
    if (gameState === 'playing') {
      const collision = checkCollision(bird, pipes, CONFIG, canvasHeight);
      if (collision) {
        setScreenShake(true);
        setTimeout(() => setScreenShake(false), 200);
        
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem('flappy-highscore', score.toString());
        }
        
        setGameState('gameover');
      }
    }
  }, [bird, pipes, gameState, score, highScore, canvasHeight]);

  return {
    gameState,
    bird,
    pipes,
    score,
    highScore,
    screenShake,
    groundOffset: groundOffsetRef.current,
    handleJump,
    updateGame,
  };
}
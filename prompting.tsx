"use client";

import { useEffect, useRef } from "react";

const COLOR = "#FFD700";
const HIT_COLOR = "#3a2800";
const BACKGROUND_COLOR = "#0a0800";
const BALL_COLOR = "#FFD700";
const PADDLE_COLOR = "#FFD700";
const LETTER_SPACING = 1;
const WORD_SPACING = 3;

const PIXEL_MAP = {
  H: [
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [1, 1, 1, 1],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
  ],
  I: [
    [1, 1, 1],
    [0, 1, 0],
    [0, 1, 0],
    [0, 1, 0],
    [1, 1, 1],
  ],
  A: [
    [0, 1, 1, 0],
    [1, 0, 0, 1],
    [1, 1, 1, 1],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
  ],
  M: [
    [1, 0, 0, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  G: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
  ],
  O: [
    [1, 1, 1, 1],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [1, 1, 1, 1],
  ],
  L: [
    [1, 0, 0, 0],
    [1, 0, 0, 0],
    [1, 0, 0, 0],
    [1, 0, 0, 0],
    [1, 1, 1, 1],
  ],
  D: [
    [1, 1, 1, 0],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [1, 1, 1, 0],
  ],
  Y: [
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ],
};

export default function PromptingIsAllYouNeed({ fullscreen = true }) {
  const canvasRef = useRef(null);
  const pixelsRef = useRef([]);
  const ballRef = useRef({ x: 0, y: 0, dx: 0, dy: 0, radius: 0 });
  const paddlesRef = useRef([]);
  const scaleRef = useRef(1);
  const animFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      scaleRef.current = Math.min(canvas.width / 1000, canvas.height / 1000);
      initializeGame();
    };

    const calculateWordWidth = (word, pixelSize) => {
      return (
        word.split("").reduce((width, letter) => {
          const letterWidth = PIXEL_MAP[letter]?.[0]?.length ?? 0;
          return width + letterWidth * pixelSize + LETTER_SPACING * pixelSize;
        }, 0) -
        LETTER_SPACING * pixelSize
      );
    };

    const initializeGame = () => {
      const scale = scaleRef.current;
      const LARGE_PIXEL_SIZE = 9 * scale;
      const SMALL_PIXEL_SIZE = 3 * scale;
      const BALL_SPEED = 1 * scale;

      pixelsRef.current = [];

      // Line 1: "Hi I am" (small)
      // Line 2: "Goldy" (large)
      const line1 = "HI I AM";
      const line2 = "GOLDY";

      // Calculate widths
      const line1Words = line1.split(" ");
      const line1Width = line1Words.reduce((w, word, idx) => {
        return (
          w +
          calculateWordWidth(word, SMALL_PIXEL_SIZE) +
          (idx > 0 ? WORD_SPACING * SMALL_PIXEL_SIZE : 0)
        );
      }, 0);
      const line2Width = calculateWordWidth(line2, LARGE_PIXEL_SIZE);

      // Scale so the largest line fits nicely
      const maxWidth = Math.max(line1Width, line2Width);
      const scaleFactor = (canvas.width * 0.75) / maxWidth;

      const adjSmall = SMALL_PIXEL_SIZE * scaleFactor;
      const adjLarge = LARGE_PIXEL_SIZE * scaleFactor;

      const smallTextHeight = 5 * adjSmall;
      const largeTextHeight = 5 * adjLarge;
      const spaceBetween = 4 * adjSmall;
      const totalHeight = smallTextHeight + spaceBetween + largeTextHeight;

      let curY = (canvas.height - totalHeight) / 2;

      // Draw line 1: "HI I AM"
      const line1TotalWidth = line1Words.reduce((w, word, idx) => {
        return (
          w +
          calculateWordWidth(word, adjSmall) +
          (idx > 0 ? WORD_SPACING * adjSmall : 0)
        );
      }, 0);
      let curX = (canvas.width - line1TotalWidth) / 2;

      line1Words.forEach((word, wIdx) => {
        if (wIdx > 0) curX += WORD_SPACING * adjSmall;
        word.split("").forEach((letter) => {
          const pixelMap = PIXEL_MAP[letter];
          if (!pixelMap) {
            curX += adjSmall * 2;
            return;
          }
          for (let i = 0; i < pixelMap.length; i++) {
            for (let j = 0; j < pixelMap[i].length; j++) {
              if (pixelMap[i][j]) {
                pixelsRef.current.push({
                  x: curX + j * adjSmall,
                  y: curY + i * adjSmall,
                  size: adjSmall,
                  hit: false,
                  isSmall: true,
                });
              }
            }
          }
          curX += (pixelMap[0].length + LETTER_SPACING) * adjSmall;
        });
      });

      curY += smallTextHeight + spaceBetween;

      // Draw line 2: "GOLDY"
      const line2TotalWidth = calculateWordWidth(line2, adjLarge);
      curX = (canvas.width - line2TotalWidth) / 2;

      line2.split("").forEach((letter) => {
        const pixelMap = PIXEL_MAP[letter];
        if (!pixelMap) return;
        for (let i = 0; i < pixelMap.length; i++) {
          for (let j = 0; j < pixelMap[i].length; j++) {
            if (pixelMap[i][j]) {
              pixelsRef.current.push({
                x: curX + j * adjLarge,
                y: curY + i * adjLarge,
                size: adjLarge,
                hit: false,
                isSmall: false,
              });
            }
          }
        }
        curX += (pixelMap[0].length + LETTER_SPACING) * adjLarge;
      });

      // Ball
      ballRef.current = {
        x: canvas.width * 0.85,
        y: canvas.height * 0.15,
        dx: -BALL_SPEED * scaleFactor,
        dy: BALL_SPEED * scaleFactor,
        radius: adjLarge / 2,
      };

      const paddleWidth = adjLarge;
      const paddleLength = 10 * adjLarge;

      paddlesRef.current = [
        {
          x: 0,
          y: canvas.height / 2 - paddleLength / 2,
          width: paddleWidth,
          height: paddleLength,
          targetY: canvas.height / 2 - paddleLength / 2,
          isVertical: true,
        },
        {
          x: canvas.width - paddleWidth,
          y: canvas.height / 2 - paddleLength / 2,
          width: paddleWidth,
          height: paddleLength,
          targetY: canvas.height / 2 - paddleLength / 2,
          isVertical: true,
        },
        {
          x: canvas.width / 2 - paddleLength / 2,
          y: 0,
          width: paddleLength,
          height: paddleWidth,
          targetY: canvas.width / 2 - paddleLength / 2,
          isVertical: false,
        },
        {
          x: canvas.width / 2 - paddleLength / 2,
          y: canvas.height - paddleWidth,
          width: paddleLength,
          height: paddleWidth,
          targetY: canvas.width / 2 - paddleLength / 2,
          isVertical: false,
        },
      ];
    };

    const updateGame = () => {
      const ball = ballRef.current;
      const paddles = paddlesRef.current;

      ball.x += ball.dx;
      ball.y += ball.dy;

      if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height)
        ball.dy = -ball.dy;
      if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width)
        ball.dx = -ball.dx;

      paddles.forEach((paddle) => {
        if (paddle.isVertical) {
          if (
            ball.x - ball.radius < paddle.x + paddle.width &&
            ball.x + ball.radius > paddle.x &&
            ball.y > paddle.y &&
            ball.y < paddle.y + paddle.height
          ) {
            ball.dx = -ball.dx;
          }
        } else {
          if (
            ball.y - ball.radius < paddle.y + paddle.height &&
            ball.y + ball.radius > paddle.y &&
            ball.x > paddle.x &&
            ball.x < paddle.x + paddle.width
          ) {
            ball.dy = -ball.dy;
          }
        }
      });

      paddles.forEach((paddle) => {
        if (paddle.isVertical) {
          paddle.targetY = ball.y - paddle.height / 2;
          paddle.targetY = Math.max(
            0,
            Math.min(canvas.height - paddle.height, paddle.targetY),
          );
          paddle.y += (paddle.targetY - paddle.y) * 0.1;
        } else {
          paddle.targetY = ball.x - paddle.width / 2;
          paddle.targetY = Math.max(
            0,
            Math.min(canvas.width - paddle.width, paddle.targetY),
          );
          paddle.x += (paddle.targetY - paddle.x) * 0.1;
        }
      });

      pixelsRef.current.forEach((pixel) => {
        if (
          !pixel.hit &&
          ball.x + ball.radius > pixel.x &&
          ball.x - ball.radius < pixel.x + pixel.size &&
          ball.y + ball.radius > pixel.y &&
          ball.y - ball.radius < pixel.y + pixel.size
        ) {
          pixel.hit = true;
          const centerX = pixel.x + pixel.size / 2;
          const centerY = pixel.y + pixel.size / 2;
          if (Math.abs(ball.x - centerX) > Math.abs(ball.y - centerY))
            ball.dx = -ball.dx;
          else ball.dy = -ball.dy;
        }
      });
    };

    const drawGame = () => {
      ctx.fillStyle = BACKGROUND_COLOR;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle gold grid/scanlines for depth
      ctx.strokeStyle = "rgba(255,215,0,0.04)";
      ctx.lineWidth = 1;
      for (let y = 0; y < canvas.height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      pixelsRef.current.forEach((pixel) => {
        if (pixel.hit) {
          ctx.fillStyle = HIT_COLOR;
          ctx.fillRect(pixel.x, pixel.y, pixel.size, pixel.size);
        } else {
          // Gold glow effect
          ctx.shadowColor = "#FFD700";
          ctx.shadowBlur = pixel.isSmall ? 4 : 8;
          ctx.fillStyle = COLOR;
          ctx.fillRect(pixel.x, pixel.y, pixel.size, pixel.size);
          ctx.shadowBlur = 0;
        }
      });

      // Ball with glow
      ctx.shadowColor = "#FFD700";
      ctx.shadowBlur = 20;
      ctx.fillStyle = BALL_COLOR;
      ctx.beginPath();
      ctx.arc(
        ballRef.current.x,
        ballRef.current.y,
        ballRef.current.radius,
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.shadowBlur = 0;

      // Paddles with glow
      ctx.shadowColor = "#FFD700";
      ctx.shadowBlur = 12;
      ctx.fillStyle = PADDLE_COLOR;
      paddlesRef.current.forEach((paddle) => {
        ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
      });
      ctx.shadowBlur = 0;
    };

    const gameLoop = () => {
      updateGame();
      drawGame();
      animFrameRef.current = requestAnimationFrame(gameLoop);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    gameLoop();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: "block", background: "#0a0800" }}
      className={
        fullscreen
          ? "fixed top-0 left-0 w-full h-full z-0"
          : "w-full h-full relative z-0"
      }
      aria-label="Hi I am Goldy - Interactive Pong animation"
    />
  );
}

import { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface PatternLockProps {
  value: number[];
  onChange: (pattern: number[]) => void;
  readOnly?: boolean;
  size?: number;
}

const DOT_COUNT = 9;
const GRID_SIZE = 3;

export function PatternLock({ value, onChange, readOnly = false, size = 200 }: PatternLockProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [pattern, setPattern] = useState<number[]>(value || []);
  const dotPositions = useRef<{ x: number; y: number }[]>([]);

  const dotRadius = size / 12;
  const padding = size / 6;
  const spacing = (size - padding * 2) / (GRID_SIZE - 1);

  // Calculate dot positions
  useEffect(() => {
    const positions: { x: number; y: number }[] = [];
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        positions.push({
          x: padding + j * spacing,
          y: padding + i * spacing,
        });
      }
    }
    dotPositions.current = positions;
  }, [size, padding, spacing]);

  const drawPattern = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Draw lines between selected dots
    if (pattern.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = 'hsl(217, 91%, 60%)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const firstDot = dotPositions.current[pattern[0]];
      ctx.moveTo(firstDot.x, firstDot.y);

      for (let i = 1; i < pattern.length; i++) {
        const dot = dotPositions.current[pattern[i]];
        ctx.lineTo(dot.x, dot.y);
      }
      ctx.stroke();
    }

    // Draw dots
    dotPositions.current.forEach((pos, index) => {
      const isActive = pattern.includes(index);
      
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, dotRadius, 0, Math.PI * 2);
      
      if (isActive) {
        // Active dot
        ctx.fillStyle = 'hsl(217, 91%, 60%)';
        ctx.fill();
        
        // Glow effect
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, dotRadius + 4, 0, Math.PI * 2);
        ctx.fillStyle = 'hsla(217, 91%, 60%, 0.2)';
        ctx.fill();
      } else {
        // Inactive dot
        ctx.fillStyle = readOnly ? 'hsl(215, 16%, 47%)' : 'hsl(214, 32%, 91%)';
        ctx.fill();
        ctx.strokeStyle = 'hsl(214, 32%, 85%)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });
  }, [pattern, size, dotRadius, readOnly]);

  useEffect(() => {
    drawPattern();
  }, [drawPattern]);

  useEffect(() => {
    setPattern(value || []);
  }, [value]);

  const getDotAtPosition = (x: number, y: number): number | null => {
    for (let i = 0; i < dotPositions.current.length; i++) {
      const dot = dotPositions.current[i];
      const distance = Math.sqrt(Math.pow(x - dot.x, 2) + Math.pow(y - dot.y, 2));
      if (distance <= dotRadius * 1.5) {
        return i;
      }
    }
    return null;
  };

  const getEventPosition = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = size / rect.width;
    const scaleY = size / rect.height;

    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (readOnly) return;
    
    const pos = getEventPosition(e);
    const dot = getDotAtPosition(pos.x, pos.y);
    
    if (dot !== null) {
      setIsDrawing(true);
      setPattern([dot]);
    }
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || readOnly) return;

    const pos = getEventPosition(e);
    const dot = getDotAtPosition(pos.x, pos.y);

    if (dot !== null && !pattern.includes(dot)) {
      setPattern([...pattern, dot]);
    }
  };

  const handleEnd = () => {
    if (!isDrawing || readOnly) return;
    
    setIsDrawing(false);
    onChange(pattern);
  };

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className={cn(
          "rounded-2xl bg-muted/30 touch-none",
          !readOnly && "cursor-pointer hover:bg-muted/50 transition-colors"
        )}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
      />
      {!readOnly && pattern.length > 0 && (
        <button
          onClick={() => {
            setPattern([]);
            onChange([]);
          }}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Limpiar patrón
        </button>
      )}
    </div>
  );
}

"use client";
import React, { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const BackgroundRippleEffect = ({
  rows = 14,
  cols = 40,
  cellSize = 48,
}) => {
  const [clickedCell, setClickedCell] = useState(null);
  const [rippleKey, setRippleKey] = useState(0);
  const ref = useRef(null);

  return (
    <div
      ref={ref}
      className={cn(
        "h-full w-full",
        "[--cell-border-color:rgba(255,255,255,0.12)]",
        "[--cell-fill-color:rgba(255,255,255,0.04)]",
        "[--cell-shadow-color:rgba(0,0,0,0.6)]"
      )}
      
    >
      {/* soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/90 z-[1]" />

      <DivGrid
        key={`base-${rippleKey}`}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70"
        rows={rows}
        cols={cols}
        cellSize={cellSize}
        borderColor="var(--cell-border-color)"
        fillColor="var(--cell-fill-color)"
        clickedCell={clickedCell}
        onCellClick={(row, col) => {
          setClickedCell({ row, col });
          setRippleKey((k) => k + 1);
        }}
        interactive
      />
    </div>
  );
};

const DivGrid = ({
  className,
  rows,
  cols,
  cellSize,
  borderColor,
  fillColor,
  clickedCell,
  onCellClick,
  interactive,
}) => {
  const cells = useMemo(
    () => Array.from({ length: rows * cols }, (_, i) => i),
    [rows, cols]
  );

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
    gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
    width: cols * cellSize,
    height: rows * cellSize,
  };

  return (
    <div className={cn("relative z-[2]", className)} style={gridStyle}>
      {cells.map((idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;

        const distance = clickedCell
          ? Math.hypot(clickedCell.row - r, clickedCell.col - c)
          : 0;

        const delay = distance * 40;
        const duration = 300 + distance * 60;

        return (
          <div
            key={idx}
            onClick={() => interactive && onCellClick(r, c)}
            className={cn(
              "cell border opacity-30 hover:opacity-70 transition",
              clickedCell && "animate-cell-ripple"
            )}
            style={{
              width: cellSize,
              height: cellSize,
              borderColor,
              backgroundColor: fillColor,
              "--delay": `${delay}ms`,
              "--duration": `${duration}ms`,
            }}
          />
        );
      })}
    </div>
  );
};

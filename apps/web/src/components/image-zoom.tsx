"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const LENS_SIZE = 180;
const ZOOM = 2.5;

export function ImageZoom({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [show, setShow] = React.useState(false);
  const [percent, setPercent] = React.useState({ x: 50, y: 50 });
  const [cursor, setCursor] = React.useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursor({ x, y });
    setPercent({
      x: Math.min(100, Math.max(0, (x / rect.width) * 100)),
      y: Math.min(100, Math.max(0, (y / rect.height) * 100)),
    });
  }

  return (
    <div
      ref={containerRef}
      className={cn("relative cursor-zoom-in overflow-hidden", className)}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onMouseMove={handleMouseMove}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- data URLs (uploads or generated placeholders), not optimizable by next/image */}
      <img src={src} alt={alt} className="size-full object-cover" />

      {show && (
        <div
          className="pointer-events-none absolute rounded-full border-2 border-white shadow-2xl"
          style={{
            width: LENS_SIZE,
            height: LENS_SIZE,
            left: cursor.x - LENS_SIZE / 2,
            top: cursor.y - LENS_SIZE / 2,
            backgroundImage: `url(${src})`,
            backgroundSize: `${ZOOM * 100}%`,
            backgroundPosition: `${percent.x}% ${percent.y}%`,
            backgroundRepeat: "no-repeat",
          }}
        />
      )}
    </div>
  );
}

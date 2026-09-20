"use client";

import { useEffect, useRef, useState } from "react";
import { createRenderer } from "./renderer";

interface ParticlesOceanProps {
  readonly className?: string;
}

export function ParticlesOcean({ className = "" }: ParticlesOceanProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    // Check if WebGPU is available in browser
    if (
      typeof navigator === "undefined" ||
      !("gpu" in navigator) ||
      !navigator.gpu
    ) {
      setIsSupported(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let renderer: ReturnType<typeof createRenderer> | null = null;

    try {
      renderer = createRenderer({ canvas });
      renderer.ready
        .then(() => {
          if (!disposed) {
            setIsLoaded(true);
          }
        })
        .catch((err) => {
          // Gracefully fallback if WebGPU adapter or device failed
          console.warn("Particles ocean WebGPU failed to initialize:", err);
          if (!disposed) {
            setIsSupported(false);
          }
        });
    } catch (err) {
      console.warn("Failed to create ocean renderer:", err);
      setIsSupported(false);
    }

    return () => {
      disposed = true;
      try {
        renderer?.dispose();
      } catch {
        // Best-effort cleanup
      }
    };
  }, []);

  if (!isSupported) {
    return null;
  }

  return (
    <div
      className={`absolute inset-0 h-full w-full overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className={`block h-full w-full touch-none transition-opacity duration-1000 ease-out ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export const Example = ParticlesOcean;
export default ParticlesOcean;

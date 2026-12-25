import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { initMinaEngine } from '../lib/minaEngine';
import { MINA_SPRITES } from '../data/minaSprites';

export default function LivingPortrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!wrap || !canvas || !fallback) return;
    return initMinaEngine(wrap, canvas, fallback);
  }, []);

  return (
    <div
      ref={wrapRef}
      id="mina-portrait"
      className="hero-portrait-inner"
      role="img"
      tabIndex={0}
      aria-label="Amber, a full-body chibi 3D character with a shoulder-length dark bob, wispy bangs, pearl earrings, a grey blazer, blue shorts and black boots, waving beside a silver Trip suitcase. Move your cursor to wake her. Hover her eyes, nose or mouth for a reaction, tap her hair to recolor it, tap her face for expressions, or drag to stretch her."
    >
      <div className="portrait-aura" aria-hidden="true" />
      <img
        ref={fallbackRef}
        id="faceFallback"
        src={MINA_SPRITES.rest}
        width={1024}
        height={1536}
        alt=""
        draggable={false}
      />
      <canvas ref={canvasRef} id="faceGl" aria-hidden="true" />
      <Sparkles className="portrait-sparkle s1" strokeWidth={1.6} aria-hidden="true" />
      <Sparkles className="portrait-sparkle s2" strokeWidth={1.5} aria-hidden="true" />
      <Sparkles className="portrait-sparkle s3" strokeWidth={1.7} aria-hidden="true" />
      <span className="portrait-pill" aria-hidden="true">
        <span className="portrait-pill-dot" />
        Live · Q-3D
      </span>
    </div>
  );
}

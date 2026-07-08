"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

type FrameManifest = {
  format: "webp" | "png";
  fps: number;
  width: number;
  height: number;
  frameCount: number;
  frames: string[];
};

type FrameSequenceCanvasProps = {
  onProgress?: (progress: number) => void;
  onFrameInfo?: (info: { frame: number; brightness: number }) => void;
};

const INITIAL_PRELOAD = 28;
const BACKGROUND_BATCH = 18;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function withBasePath(src: string) {
  if (!BASE_PATH || !src.startsWith("/")) return src;
  return `${BASE_PATH}${src}`;
}

function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(image, x, y, drawWidth, drawHeight);
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

export function FrameSequenceCanvas({ onProgress, onFrameInfo }: FrameSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const manifestRef = useRef<FrameManifest | null>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const requestedRef = useRef<Set<number>>(new Set());
  const frameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const resizeRafRef = useRef<number | null>(null);
  const sampledFrameRef = useRef(-1);
  const lastBrightnessRef = useRef(-1);
  const [status, setStatus] = useState<"loading" | "ready" | "missing">("loading");

  useEffect(() => {
    let cancelled = false;
    let trigger: ScrollTrigger | null = null;
    const imageCache = imagesRef.current;
    const requestedFrames = requestedRef.current;
    gsap.registerPlugin(ScrollTrigger);

    const sampleBrightness = (ctx: CanvasRenderingContext2D, frame: number) => {
      if (!onFrameInfo || sampledFrameRef.current === frame) return;
      sampledFrameRef.current = frame;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const size = Math.max(24, Math.round(Math.min(canvas.width, canvas.height) * 0.08));
      const x = Math.max(0, Math.round(canvas.width * 0.5 - size / 2));
      const y = Math.max(0, Math.round(canvas.height * 0.46 - size / 2));
      const pixels = ctx.getImageData(x, y, size, size).data;
      let total = 0;
      for (let i = 0; i < pixels.length; i += 16) {
        total += (pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722) / 255;
      }
      const brightness = total / (pixels.length / 16);
      if (Math.abs(brightness - lastBrightnessRef.current) > 0.025 || frame === 0) {
        lastBrightnessRef.current = brightness;
        onFrameInfo({ frame, brightness });
      }
    };

    const render = () => {
      rafRef.current = null;
      const canvas = canvasRef.current;
      const manifest = manifestRef.current;
      if (!canvas || !manifest) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const frame = Math.min(manifest.frames.length - 1, Math.max(0, Math.round(frameRef.current)));
      const current = imagesRef.current.get(frame);
      if (current) {
        drawCover(ctx, current, canvas.width, canvas.height);
        sampleBrightness(ctx, frame);
        return;
      }

      for (let offset = 1; offset < 12; offset += 1) {
        const before = imagesRef.current.get(frame - offset);
        const after = imagesRef.current.get(frame + offset);
        const fallback = before ?? after;
        if (fallback) {
          drawCover(ctx, fallback, canvas.width, canvas.height);
          sampleBrightness(ctx, frame);
          break;
        }
      }
    };

    const scheduleRender = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(render);
    };

    const requestFrame = (index: number) => {
      const manifest = manifestRef.current;
      if (!manifest || index < 0 || index >= manifest.frames.length) return;
      if (imageCache.has(index) || requestedFrames.has(index)) return;
      requestedFrames.add(index);
      loadImage(manifest.frames[index])
        .then((image) => {
          if (cancelled) return;
          imageCache.set(index, image);
          scheduleRender();
        })
        .catch(() => {
          requestedFrames.delete(index);
        });
    };

    const preloadAround = (center: number) => {
      const manifest = manifestRef.current;
      if (!manifest) return;
      for (let i = 0; i < 10; i += 1) requestFrame(center + i);
      for (let i = 1; i < 5; i += 1) requestFrame(center - i);
    };

    const lazyLoadAll = () => {
      const manifest = manifestRef.current;
      if (!manifest) return;
      let cursor = INITIAL_PRELOAD;
      const pump = () => {
        if (cancelled || !manifestRef.current) return;
        const end = Math.min(cursor + BACKGROUND_BATCH, manifest.frames.length);
        for (let i = cursor; i < end; i += 1) requestFrame(i);
        cursor = end;
        if (cursor < manifest.frames.length) {
          window.setTimeout(pump, 80);
        }
      };
      window.setTimeout(pump, 180);
    };

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = "100vw";
      canvas.style.height = "100vh";
      scheduleRender();
    };

    const onResize = () => {
      if (resizeRafRef.current !== null) return;
      resizeRafRef.current = requestAnimationFrame(() => {
        resizeRafRef.current = null;
        resize();
      });
    };

    fetch(withBasePath("/frames/manifest.json"), { cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("Frame manifest missing");
        return response.json() as Promise<FrameManifest>;
      })
      .then(async (manifest) => {
        if (cancelled) return;
        const normalizedManifest = {
          ...manifest,
          frames: manifest.frames.map((frame) => withBasePath(frame))
        };
        manifestRef.current = normalizedManifest;
        resize();

        const initial = normalizedManifest.frames.slice(0, Math.min(INITIAL_PRELOAD, normalizedManifest.frames.length));
        const loaded = await Promise.allSettled(initial.map((src) => loadImage(src)));
        loaded.forEach((result, index) => {
          requestedFrames.add(index);
          if (result.status === "fulfilled") imageCache.set(index, result.value);
        });
        if (cancelled) return;

        setStatus("ready");
        scheduleRender();
        lazyLoadAll();

        trigger = ScrollTrigger.create({
          trigger: "#sequence-stage",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
          onUpdate: (self) => {
            const maxFrame = manifest.frames.length - 1;
            const nextFrame = self.progress * maxFrame;
            frameRef.current = nextFrame;
            preloadAround(Math.round(nextFrame));
            onProgress?.(self.progress);
            scheduleRender();
          }
        });
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });

    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      trigger?.kill();
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (resizeRafRef.current !== null) cancelAnimationFrame(resizeRafRef.current);
      imageCache.clear();
      requestedFrames.clear();
    };
  }, [onFrameInfo, onProgress]);

  return (
    <div className="fixed inset-0 z-0 bg-obsidian">
      <canvas ref={canvasRef} aria-label="Scroll controlled brick manufacturing film" className="h-screen w-screen" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0_52%,rgba(0,0,0,0.46)_100%)]" />
      {status === "missing" ? (
        <div className="absolute inset-0 grid place-items-center px-5 text-center">
          <div className="glass-story-panel max-w-xl">
            <p className="text-xs uppercase tracking-[0.36em] text-ember">Frames Missing</p>
            <h1 className="cinematic-title mt-4 text-4xl font-bold md:text-6xl">Run the frame extraction step.</h1>
            <p className="mt-5 text-sm leading-7 text-bone/62">
              Install FFmpeg, then run <span className="font-semibold text-bone">npm run extract-frames</span>. The
              canvas will use <span className="font-semibold text-bone">public/frames/manifest.json</span> once frames
              are generated.
            </p>
          </div>
        </div>
      ) : null}
      {status === "loading" ? (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.32em] text-bone/54">
          Preparing frames
        </div>
      ) : null}
    </div>
  );
}

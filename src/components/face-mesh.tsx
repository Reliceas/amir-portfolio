"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number; z: number };
type MeshData = { points: Point[]; w: number; h: number };

// MediaPipe FaceLandmarker iris indices (478-point model)
const IRIS_INDICES = new Set([
  468, 469, 470, 471, 472, // right iris (5 points)
  473, 474, 475, 476, 477, // left iris (5 points)
]);
const IRIS_CENTERS = [468, 473]; // brightest pupil dots
const CDN =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.16/wasm";
const MODEL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

export function FaceMesh() {
  const [mesh, setMesh] = useState<MeshData | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<SVGGElement>(null);

  // Mouse parallax / 3D tilt + iris gaze tracking
  useEffect(() => {
    const wrap = containerRef.current;
    const tilt = tiltRef.current;
    if (!wrap || !tilt) return;
    let raf = 0;
    let tx = 0,
      ty = 0;
    let rx = 0,
      ry = 0;
    let gx = 0,
      gy = 0;
    let gxCurrent = 0,
      gyCurrent = 0;

    const onMove = (e: PointerEvent) => {
      const dx = e.clientX / window.innerWidth - 0.5;
      const dy = e.clientY / window.innerHeight - 0.5;
      tx = dx * 16;
      ty = -dy * 10;
      // gaze offset in viewBox units (px in mesh space)
      // mesh.w is generally 1024–2048, so 8–14 looks like a glance
      gx = dx * 14;
      gy = dy * 14;
    };
    const tick = () => {
      rx += (ty - rx) * 0.04;
      ry += (tx - ry) * 0.04;
      gxCurrent += (gx - gxCurrent) * 0.08;
      gyCurrent += (gy - gyCurrent) * 0.08;
      tilt.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      const iris = irisRef.current;
      if (iris) {
        iris.style.transform = `translate(${gxCurrent}px, ${gyCurrent}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [mesh]);

  // Compute / load the mesh
  useEffect(() => {
    let cancelled = false;

    (async () => {
      // 1. Try precomputed static JSON
      try {
        const res = await fetch("/data/face-mesh.json", {
          cache: "force-cache",
        });
        if (res.ok) {
          const data = (await res.json()) as MeshData;
          if (!cancelled && data?.points?.length) {
            setMesh(data);
            setStatus("ready");
            return;
          }
        }
      } catch {
        /* fall through */
      }

      // 2. Try localStorage cache
      try {
        const cached = localStorage.getItem("amir.facemesh.v1");
        if (cached) {
          const data = JSON.parse(cached) as MeshData;
          if (!cancelled && data?.points?.length) {
            setMesh(data);
            setStatus("ready");
            return;
          }
        }
      } catch {
        /* ignore */
      }

      // 3. Otherwise compute with MediaPipe in the browser
      try {
        const { FilesetResolver, FaceLandmarker } = await import(
          "@mediapipe/tasks-vision"
        );
        const vision = await FilesetResolver.forVisionTasks(CDN);
        const landmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MODEL, delegate: "GPU" },
          runningMode: "IMAGE",
          numFaces: 1,
        });
        const img = await loadImage("/portrait.png");
        const result = landmarker.detect(img);
        landmarker.close();
        const lm = result.faceLandmarks?.[0];
        if (!lm) throw new Error("no face detected");
        const data: MeshData = {
          points: lm.map((p) => ({ x: p.x, y: p.y, z: p.z })),
          w: img.naturalWidth,
          h: img.naturalHeight,
        };
        if (cancelled) return;
        setMesh(data);
        setStatus("ready");
        try {
          localStorage.setItem("amir.facemesh.v1", JSON.stringify(data));
        } catch {
          /* quota — fine */
        }
        if (process.env.NODE_ENV === "development") {
          (window as unknown as { __faceMesh?: MeshData }).__faceMesh = data;
          // eslint-disable-next-line no-console
          console.log(
            "[face-mesh] computed. Run copy(JSON.stringify(window.__faceMesh)) and save to /public/data/face-mesh.json.",
          );
        }
      } catch (e) {
        if (process.env.NODE_ENV === "development") {
          const msg =
            e instanceof Error
              ? e.message
              : e instanceof Event
                ? `${e.type} event from ${(e.target as { src?: string })?.src ?? "unknown source"}`
                : String(e);
          // eslint-disable-next-line no-console
          console.info(
            "[face-mesh] mesh unavailable, using portrait fallback:",
            msg,
          );
        }
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[680px] mx-auto"
      style={{ perspective: "1400px" }}
    >
      {/* Quiet portrait halo while loading + as ambient glow */}
      <div
        aria-hidden
        className="absolute inset-[8%] rounded-full transition-opacity duration-[1800ms]"
        style={{
          opacity: status === "ready" ? 0.22 : 0.42,
          backgroundImage: "url(/portrait.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(28px) brightness(0.55) saturate(0.7)",
          transition: "opacity 1.8s var(--ease-out-soft)",
        }}
      />

      {/* Sodium halo behind the head */}
      <div
        aria-hidden
        className="absolute inset-[18%] rounded-full opacity-[0.18]"
        style={{
          background:
            "radial-gradient(closest-side, var(--color-sodium) 0%, transparent 70%)",
          mixBlendMode: "screen",
        }}
      />

      <div
        ref={tiltRef}
        className="absolute inset-0 will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 60ms linear",
        }}
      >
        {mesh && (
          <div className="absolute inset-0 mesh-breathing">
            <svg
              viewBox={`0 0 ${mesh.w} ${mesh.h}`}
              className="absolute inset-0 w-full h-full"
              style={{
                opacity: status === "ready" ? 1 : 0,
                transition: "opacity 1.6s var(--ease-out-soft)",
              }}
              aria-label="Portrait mesh of Amir, 478 landmark points"
            >
              {/* Static mesh — bone-colored points */}
              {mesh.points.map((p, i) => {
                if (IRIS_INDICES.has(i)) return null;
                const depth = (p.z ?? 0) * mesh.w;
                const opacity = Math.max(
                  0.42,
                  Math.min(0.95, 0.78 - depth * 1.4),
                );
                return (
                  <circle
                    key={i}
                    cx={p.x * mesh.w}
                    cy={p.y * mesh.h}
                    r={1.7}
                    fill="var(--color-bone)"
                    opacity={opacity}
                  />
                );
              })}

              {/* Iris — gaze-tracking sodium group */}
              <g
                ref={irisRef}
                style={{
                  transition: "filter 700ms var(--ease-out-soft)",
                  willChange: "transform",
                }}
              >
                {Array.from(IRIS_INDICES).map((i) => {
                  const p = mesh.points[i];
                  if (!p) return null;
                  const isCenter = IRIS_CENTERS.includes(i);
                  return (
                    <circle
                      key={i}
                      cx={p.x * mesh.w}
                      cy={p.y * mesh.h}
                      r={isCenter ? 5.5 : 2.6}
                      fill="var(--color-sodium)"
                      opacity={isCenter ? 1 : 0.85}
                      className={isCenter ? "glow-sodium" : undefined}
                    />
                  );
                })}
              </g>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

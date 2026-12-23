import { useEffect, useRef } from "react";

/**
 * Hero 工廠 v2 custom background — "Drawn, then built".
 * A line drawing of a real Oviedo building (made from the client's own photo of The Heights). Where the cursor
 * (or a finger) passes, the drawing is built into the photograph; built areas slowly settle back to the drawing.
 * With no pointer, an invisible "site crew" sweeps across the facade so the slide is never still for long.
 * Reduced motion: a still, half-built picture. Phones: smaller brush, lighter frame rate.
 */
export function Drawing({ drawing, photo, alt, paused = false, className = "" }: { drawing: string; photo: string; alt: string; paused?: boolean; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const el = host.current!, canvas = cv.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 767px)").matches;
    const draw = new Image(), pic = new Image();
    draw.src = drawing; pic.src = photo;
    const mask = document.createElement("canvas"), mctx = mask.getContext("2d")!;
    const tmp = document.createElement("canvas"), tctx = tmp.getContext("2d")!;
    let W = 0, H = 0, dpr = 1, raf = 0, alive = true, lastMove = -1e9, frame = 0;
    const ptr = { x: -999, y: -999, on: false };
    const crew = { t: Math.random() * 10 };

    const fit = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(small ? 1.5 : 2, devicePixelRatio || 1);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      for (const c of [canvas, mask, tmp]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      if (reduce) { // still: left half built, soft edge
        const g = mctx.createLinearGradient(0, 0, canvas.width, 0);
        g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.42, "rgba(0,0,0,1)"); g.addColorStop(0.62, "rgba(0,0,0,0)");
        mctx.fillStyle = g; mctx.fillRect(0, 0, mask.width, mask.height);
      }
    };
    // object-fit: cover, anchored bottom-centre so the street line stays in view
    const cover = (img: HTMLImageElement) => {
      const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      return [(canvas.width - w) / 2, canvas.height - h, w, h] as const;
    };
    const stamp = (x: number, y: number, r: number, a: number) => {
      const g = mctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(0.6, `rgba(0,0,0,${a * 0.75})`); g.addColorStop(1, "rgba(0,0,0,0)");
      mctx.fillStyle = g; mctx.beginPath(); mctx.arc(x, y, r, 0, Math.PI * 2); mctx.fill();
    };

    const render = () => {
      if (!draw.complete || !pic.complete || !draw.naturalWidth || !pic.naturalWidth) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // built layer = photo through the mask
      tctx.globalCompositeOperation = "source-over";
      tctx.clearRect(0, 0, tmp.width, tmp.height);
      tctx.drawImage(pic, ...cover(pic));
      tctx.globalCompositeOperation = "destination-in";
      tctx.drawImage(mask, 0, 0);
      ctx.drawImage(tmp, 0, 0);
      // drawing on top, mostly erased where built (a ghost of the line work stays)
      tctx.globalCompositeOperation = "source-over";
      tctx.clearRect(0, 0, tmp.width, tmp.height);
      tctx.drawImage(draw, ...cover(draw));
      tctx.globalCompositeOperation = "destination-out";
      tctx.globalAlpha = 0.85;
      tctx.drawImage(mask, 0, 0);
      tctx.globalAlpha = 1;
      ctx.drawImage(tmp, 0, 0);
      // surveyor's crosshair at the pointer
      if (ptr.on && !small) {
        const x = ptr.x * dpr, y = ptr.y * dpr, r = 58 * dpr;
        ctx.strokeStyle = "rgba(194,65,12,.9)"; ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - r - 14 * dpr, y); ctx.lineTo(x - r + 12 * dpr, y); ctx.moveTo(x + r - 12 * dpr, y); ctx.lineTo(x + r + 14 * dpr, y);
        ctx.moveTo(x, y - r - 14 * dpr); ctx.lineTo(x, y - r + 12 * dpr); ctx.moveTo(x, y + r - 12 * dpr); ctx.lineTo(x, y + r + 14 * dpr); ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (!alive) return;
      raf = requestAnimationFrame(tick);
      frame++;
      if (pausedRef.current || document.hidden) return;
      if (small && frame % 2) return;
      // built areas settle back into the drawing
      mctx.globalCompositeOperation = "destination-out";
      mctx.fillStyle = "rgba(0,0,0,0.012)";
      mctx.fillRect(0, 0, mask.width, mask.height);
      mctx.globalCompositeOperation = "source-over";
      const R = (small ? 70 : 110) * dpr;
      if (ptr.on) stamp(ptr.x * dpr, ptr.y * dpr, R, 0.35);
      if (now - lastMove > 2200) { // the crew works on its own
        crew.t += small ? 0.03 : 0.016;
        const x = (0.5 + 0.42 * Math.sin(crew.t * 1.1)) * canvas.width;
        const y = (0.64 + 0.2 * Math.sin(crew.t * 2.3 + 1)) * canvas.height;
        stamp(x, y, R * 0.9, 0.22);
      }
      render();
    };

    const local = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const move = (e: PointerEvent) => {
      const p = local(e);
      const inside = p.x >= 0 && p.y >= 0 && p.x <= W && p.y <= H;
      ptr.x = p.x; ptr.y = p.y; ptr.on = inside;
      if (inside) lastMove = performance.now();
    };
    const leave = () => { ptr.on = false; };
    const hostEl = el.closest("[data-drawing-host]") ?? el;

    fit();
    const ro = new ResizeObserver(() => { fit(); render(); });
    ro.observe(el);
    const ready = () => render();
    draw.onload = ready; pic.onload = ready;
    if (!reduce) {
      hostEl.addEventListener("pointermove", move as EventListener, { passive: true });
      hostEl.addEventListener("pointerdown", move as EventListener, { passive: true });
      hostEl.addEventListener("pointerleave", leave);
      raf = requestAnimationFrame(tick);
    }
    return () => {
      alive = false; cancelAnimationFrame(raf); ro.disconnect();
      hostEl.removeEventListener("pointermove", move as EventListener);
      hostEl.removeEventListener("pointerdown", move as EventListener);
      hostEl.removeEventListener("pointerleave", leave);
    };
  }, [drawing, photo]);

  return (
    <div ref={host} className={`relative ${className}`}>
      <canvas ref={cv} className="absolute inset-0 block" role="img" aria-label={alt} />
    </div>
  );
}

import { useEffect, type RefObject } from "react";

/** Degrees per second when left alone. */
const CRUISE = 14;
/** Degrees of turn per pixel dragged. */
const DRAG = 0.28;

/**
 * Spins the client logo ring. `spinnerRef` is the 3D ring; each child gets
 * `--facing` (1 facing the viewer, -1 facing away) so CSS can dim the cards
 * turning away. Dragging the stage spins it, and it coasts back to its cruise
 * speed after a fling. It stops while `pausedRef` is true or the pointer is
 * over it, and does nothing with reduced motion (CSS lays the logos flat).
 */
export function useLogoRing(
  stageRef: RefObject<HTMLElement | null>,
  spinnerRef: RefObject<HTMLElement | null>,
  pausedRef: RefObject<boolean>,
) {
  useEffect(() => {
    const stage = stageRef.current;
    const spinner = spinnerRef.current;
    if (!stage || !spinner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(spinner.children) as HTMLElement[];
    const step = 360 / cards.length;

    let angle = 0;
    let velocity = CRUISE;
    let hovering = false;
    let drag: { x: number; t: number } | null = null;

    const apply = () => {
      spinner.style.transform = `rotateX(-9deg) rotateY(${angle.toFixed(2)}deg)`;
      cards.forEach((card, i) => {
        const facing = Math.cos(((i * step + angle) * Math.PI) / 180);
        card.style.setProperty("--facing", facing.toFixed(3));
      });
    };

    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (drag) return;
      const stopped = pausedRef.current || hovering;
      // Ease toward cruise speed (or to a stop), so a fling coasts out smoothly.
      velocity += ((stopped ? 0 : CRUISE) - velocity) * Math.min(1, dt * 1.8);
      angle += velocity * dt;
      apply();
    };

    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, t: performance.now() };
      velocity = 0;
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const now = performance.now();
      const turn = (e.clientX - drag.x) * DRAG;
      angle += turn;
      velocity = (turn / Math.max(now - drag.t, 1)) * 1000;
      drag = { x: e.clientX, t: now };
      apply();
    };
    const onUp = () => {
      drag = null;
      velocity = Math.max(-400, Math.min(400, velocity));
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    apply();
    frame = requestAnimationFrame(loop);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [stageRef, spinnerRef, pausedRef]);
}

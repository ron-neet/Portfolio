"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"], [data-cursor="hover"]';

function isInteractive(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest(INTERACTIVE));
}

export function AnimatedCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [reduced, setReduced] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 320, damping: 26, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 320, damping: 26, mass: 0.4 });
  const echoX = useSpring(x, { stiffness: 130, damping: 22, mass: 0.55 });
  const echoY = useSpring(y, { stiffness: 130, damping: 22, mass: 0.55 });
  const dotX = useSpring(x, { stiffness: 1400, damping: 60, mass: 0.16 });
  const dotY = useSpring(y, { stiffness: 1400, damping: 60, mass: 0.16 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setEnabled(finePointer.matches);
      setReduced(reducedMotion.matches);
      document.documentElement.classList.toggle("has-custom-cursor", finePointer.matches);
    };

    sync();
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const track = (clientX: number, clientY: number, target: EventTarget | null) => {
      x.set(clientX);
      y.set(clientY);
      setVisible(true);
      setHovered(isInteractive(target));
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      track(event.clientX, event.clientY, event.target);
    };
    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setVisible(true);
      setHovered(isInteractive(event.target));
    };
    const onMouseMove = (event: MouseEvent) => track(event.clientX, event.clientY, event.target);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onBlur = () => {
      setVisible(false);
      setPressed(false);
      setHovered(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringSize = hovered ? 64 : 38;
  const echoSize = hovered ? 88 : 56;
  const dotSize = hovered ? 7 : 10;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        className="fixed left-0 top-0 rounded-full"
        style={{
          x: reduced ? x : echoX,
          y: reduced ? y : echoY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: echoSize,
          height: echoSize,
          opacity: visible ? (hovered ? 0.8 : 0.55) : 0,
          borderColor: hovered ? "rgba(101, 217, 232, 0.7)" : "rgba(182, 243, 107, 0.55)",
        }}
        transition={reduced ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <span
          className={`absolute inset-0 rounded-full border border-dashed [border-color:inherit] ${
            reduced ? "" : "cursor-orbit"
          }`}
        />
      </motion.div>

      <motion.div
        className="fixed left-0 top-0 rounded-full border-2"
        style={{
          x: reduced ? x : ringX,
          y: reduced ? y : ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          borderColor: hovered ? "#65d9e8" : "#b6f36b",
          backgroundColor: hovered ? "rgba(101, 217, 232, 0.12)" : "rgba(182, 243, 107, 0.06)",
          boxShadow: hovered
            ? "0 0 0 2px rgba(8,10,12,0.75), 0 0 32px rgba(101, 217, 232, 0.5), inset 0 0 18px rgba(101, 217, 232, 0.16)"
            : "0 0 0 2px rgba(8,10,12,0.7), 0 0 24px rgba(182, 243, 107, 0.42), inset 0 0 12px rgba(182, 243, 107, 0.1)",
          scale: pressed ? 0.84 : 1,
        }}
        transition={reduced ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <span
          className={`absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200 ${
            hovered ? "bg-[var(--accent-cyan)] opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>

      <motion.div
        className="fixed left-0 top-0 rounded-full"
        style={{
          x: reduced ? x : dotX,
          y: reduced ? y : dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: dotSize,
          height: dotSize,
          opacity: visible ? 1 : 0,
          backgroundColor: hovered ? "#65d9e8" : "#b6f36b",
          boxShadow: hovered
            ? "0 0 0 2px rgba(8,10,12,0.9), 0 0 18px rgba(101, 217, 232, 0.95)"
            : "0 0 0 2px rgba(8,10,12,0.9), 0 0 18px rgba(182, 243, 107, 0.95)",
          scale: pressed ? 1.4 : 1,
        }}
        transition={reduced ? { duration: 0 } : { duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

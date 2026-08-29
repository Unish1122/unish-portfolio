"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import styles from "./Experience3D.module.css";
import { PIPELINE_STAGES } from "@/data/pipelineStages";
import { detectRenderTier, type RenderTier } from "@/lib/capabilities";
import ThreeErrorBoundary from "./ThreeErrorBoundary";
import Explore2DFallback from "./Explore2DFallback";

/** Wheel delta to accumulate before advancing one stage (px). */
const WHEEL_THRESHOLD = 100;
/** Minimum horizontal swipe distance (px) to trigger navigation. */
const SWIPE_MIN_DX = 40;

const PipelineScene = dynamic(() => import("./PipelineScene"), {
  ssr: false,
  loading: () => <div className={styles.canvasLoading} aria-hidden="true" />,
});

export default function Experience3D() {
  const [tier, setTier] = useState<RenderTier | "checking">("checking");
  const [activeIndex, setActiveIndex] = useState(0);
  const liveRegionRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  // Phase 1 — scroll accumulator (never causes per-pixel state update)
  const wheelAccum = useRef(0);
  // Phase 3 — swipe tracking
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setTier(detectRenderTier());
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const go = useCallback((next: number) => {
    setActiveIndex((prev) => {
      const clamped = Math.max(0, Math.min(PIPELINE_STAGES.length - 1, next));
      return clamped === prev ? prev : clamped;
    });
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") go(activeIndex + 1);
      if (e.key === "ArrowLeft") go(activeIndex - 1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, go]);

  // Phase 8 — fix aria-live region: push content on every activeIndex change
  useEffect(() => {
    if (liveRegionRef.current) {
      liveRegionRef.current.textContent = `Stage ${activeIndex + 1} of ${PIPELINE_STAGES.length}: ${PIPELINE_STAGES[activeIndex].title}`;
    }
  }, [activeIndex]);

  // Phase 1 — scroll-driven navigation (wheel accumulator, no hijack)
  useEffect(() => {
    if (tier === "fallback-2d" || tier === "checking") return;
    const el = wrapRef.current;
    if (!el) return;

    function onWheel(e: WheelEvent) {
      wheelAccum.current += e.deltaY;
      if (wheelAccum.current >= WHEEL_THRESHOLD) {
        wheelAccum.current = 0;
        setActiveIndex((prev) =>
          Math.min(PIPELINE_STAGES.length - 1, prev + 1)
        );
      } else if (wheelAccum.current <= -WHEEL_THRESHOLD) {
        wheelAccum.current = 0;
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    }

    // passive: true — never blocks scroll, fully safe
    el.addEventListener("wheel", onWheel, { passive: true });
    return () => el.removeEventListener("wheel", onWheel);
  }, [tier]);

  // Phase 3 — mobile swipe navigation (horizontal only)
  useEffect(() => {
    if (tier === "fallback-2d" || tier === "checking") return;
    const el = wrapRef.current;
    if (!el) return;

    function onTouchStart(e: TouchEvent) {
      const t = e.touches[0];
      if (!t) return;
      touchStartX.current = t.clientX;
      touchStartY.current = t.clientY;
    }

    function onTouchEnd(e: TouchEvent) {
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStartX.current;
      const dy = t.clientY - touchStartY.current;
      // Only act when gesture is more horizontal than vertical AND exceeds minimum
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_MIN_DX) {
        if (dx < 0) {
          // swipe left → next stage
          setActiveIndex((prev) =>
            Math.min(PIPELINE_STAGES.length - 1, prev + 1)
          );
        } else {
          // swipe right → previous stage
          setActiveIndex((prev) => Math.max(0, prev - 1));
        }
      }
    }

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [tier]);

  const stage = PIPELINE_STAGES[activeIndex];

  if (tier === "checking") {
    return <div className={styles.checking} aria-hidden="true" />;
  }

  if (tier === "fallback-2d") {
    return (
      <Explore2DFallback reason="Showing the 2D version — your device, browser, or motion settings aren't a fit for the 3D scene." />
    );
  }

  return (
    <div className={styles.wrap} ref={wrapRef}>
      <div className={styles.canvasArea}>
        <ThreeErrorBoundary
          fallback={
            <Explore2DFallback reason="The 3D scene couldn't load, so here's the same journey in 2D." />
          }
        >
          <PipelineScene activeIndex={activeIndex} reduced={tier === "reduced"} onNodeClick={go} />
        </ThreeErrorBoundary>
      </div>

      <div className={styles.overlay}>
        <div className={styles.panel}>
          {/* Phase 5 — journey phase label */}
          {stage.phase && (
            <span className={styles.phaseLabel}>{stage.phase}</span>
          )}
          <span className={styles.stageIndex}>
            {String(activeIndex + 1).padStart(2, "0")} / {String(PIPELINE_STAGES.length).padStart(2, "0")}
          </span>
          <h2 className={styles.stageTitle}>{stage.title}</h2>
          <p className={styles.stageBlurb}>{stage.blurb}</p>
          {stage.chips.length > 0 && (
            <div className={styles.chips}>
              {stage.chips.map((c) => (
                <span className={styles.chip} key={c}>
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => go(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous stage"
          >
            ← Prev
          </button>

          {/* Phase 4 — enhanced progress track */}
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFill}
              style={{
                width: `${(activeIndex / (PIPELINE_STAGES.length - 1)) * 100}%`,
              }}
            />
          </div>
          <div className={styles.dots} role="tablist" aria-label="Pipeline stages">
            {PIPELINE_STAGES.map((s, i) => (
              <button
                key={s.key}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Stage ${i + 1}: ${s.title}`}
                className={[
                  styles.dot,
                  i === activeIndex ? styles.dotActive : "",
                  i < activeIndex ? styles.dotDone : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => go(i)}
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.navBtn}
            onClick={() => go(activeIndex + 1)}
            disabled={activeIndex === PIPELINE_STAGES.length - 1}
            aria-label="Next stage"
          >
            Next →
          </button>
        </div>

        <Link href="/#projects" className={styles.exitLink}>
          Exit 3D — back to site
        </Link>
      </div>

      {/* Phase 8 — live region written via useEffect so SR announces on change */}
      <div
        className={styles.srOnly}
        aria-live="polite"
        aria-atomic="true"
        ref={liveRegionRef}
      />
    </div>
  );
}

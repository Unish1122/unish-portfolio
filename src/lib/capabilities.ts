/**
 * Capability detection for the 3D fallback system (spec Section 11).
 * All checks are client-only — call from useEffect, never during SSR.
 */

export function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return !!gl;
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Rough heuristic, not a hard science: low core count + coarse pointer + a
 * narrow viewport suggests an older/low-power mobile device where a full
 * 3D scene is more likely to struggle. Used to select a "reduced" quality
 * tier (lower pixel ratio, simpler geometry) rather than to block 3D
 * outright — WebGL support and reduced-motion are the hard gates.
 */
export function isLikelyLowPower(): boolean {
  if (typeof window === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 8;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.innerWidth < 480;
  return cores <= 4 && coarsePointer && narrow;
}

export type RenderTier = "full" | "reduced" | "fallback-2d";

export function detectRenderTier(): RenderTier {
  if (!hasWebGL()) return "fallback-2d";
  if (prefersReducedMotion()) return "fallback-2d";
  if (isLikelyLowPower()) return "reduced";
  return "full";
}

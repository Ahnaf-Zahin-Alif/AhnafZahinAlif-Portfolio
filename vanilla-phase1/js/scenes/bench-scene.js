import { mountWebGLStage } from "./gl-placeholder.js";

/** Stage 03 Lazy WebGL Placeholder Scene (Warm Sand & Terracotta sweep). */
export function mountScene(canvas, opts) {
  return mountWebGLStage(canvas, { ...opts, tintRgb: [0.957, 0.941, 0.922] });
}

import { mountWebGLStage } from "./gl-placeholder.js";

/** Stage 01 Lazy WebGL Placeholder Scene (Terracotta sweep). */
export function mountScene(canvas, opts) {
  return mountWebGLStage(canvas, { ...opts, tintRgb: [0.784, 0.353, 0.196] });
}

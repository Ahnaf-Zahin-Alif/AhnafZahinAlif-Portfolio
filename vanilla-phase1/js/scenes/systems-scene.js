import { mountWebGLStage } from "./gl-placeholder.js";

/** Stage 02 Lazy WebGL Placeholder Scene (Sage telemetry sweep). */
export function mountScene(canvas, opts) {
  return mountWebGLStage(canvas, { ...opts, tintRgb: [0.49, 0.608, 0.478] });
}

/**
 * Shared scroll-driven WebGL placeholder runner.
 * Transparently composites subtle scroll-scrubbed shader bands over the fallback SVG.
 * Returns null cleanly when WebGL is unsupported so the fallback image remains visible.
 */
export function mountWebGLStage(canvas, { getProgress, isReducedMotion, tintRgb }) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const vsSrc = "attribute vec2 a_pos; void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }";
  const fsSrc = `
    precision mediump float;
    uniform vec2 u_res;
    uniform float u_p;
    uniform vec3 u_tint;
    void main() {
      vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));
      float band = smoothstep(0.18, 0.0, abs(uv.y - (0.2 + u_p * 0.6)));
      float alpha = band * 0.16;
      gl_FragColor = vec4(u_tint * alpha, alpha);
    }
  `;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  }

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(prog, "a_pos");
  const resLoc = gl.getUniformLocation(prog, "u_res");
  const pLoc = gl.getUniformLocation(prog, "u_p");
  const tintLoc = gl.getUniformLocation(prog, "u_tint");

  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function render() {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(resLoc, canvas.width, canvas.height);
    gl.uniform1f(pLoc, getProgress());
    gl.uniform3f(tintLoc, tintRgb[0], tintRgb[1], tintRgb[2]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!isReducedMotion()) {
      rafId = window.requestAnimationFrame(render);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  render();

  return {
    destroy() {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    },
  };
}

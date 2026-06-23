import { useEffect, useRef } from 'react';

/**
 * WebGL fluid shader background for the Hero section.
 * Isolated canvas component — no business logic.
 */
export function WebGLCanvas() {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);
  const glRef     = useRef(null);
  const progRef   = useRef(null);
  const mouseRef  = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl');
    if (!gl) return;
    glRef.current = gl;

    const VS = `
      attribute vec2 a_pos;
      varying   vec2 v_uv;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
        v_uv = a_pos * 0.5 + 0.5;
      }
    `;

    const FS = `
      precision highp float;
      varying   vec2  v_uv;
      uniform   float u_time;
      uniform   vec2  u_res;
      uniform   vec2  u_mouse;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      void main() {
        vec2 uv = v_uv;
        vec2 m  = u_mouse / u_res;

        float t = u_time * 0.12;

        float n1 = noise(uv * 2.8 + vec2(t,  t * 0.6) + m * 0.6);
        float n2 = noise(uv * 4.2 - vec2(t * 0.9, t * 1.3) + m * 0.4);
        float n3 = noise(uv * 1.6 + vec2(t * 0.4, -t * 0.5));
        float n4 = noise(uv * 6.0 + vec2(-t * 1.1, t * 0.7) + m * 0.8);

        float fluid = (n1 * 0.40 + n2 * 0.28 + n3 * 0.20 + n4 * 0.12);

        /* Naval gradient */
        vec3 deep    = vec3(0.012, 0.030, 0.085);
        vec3 navy    = vec3(0.025, 0.095, 0.230);
        vec3 midTeal = vec3(0.040, 0.130, 0.280);
        vec3 gold    = vec3(0.773, 0.627, 0.349);

        vec3 col = mix(deep, navy,    smoothstep(0.0, 0.5, fluid));
        col      = mix(col,  midTeal, smoothstep(0.4, 0.9, fluid));

        /* Subtle gold shimmer veins */
        float vein = smoothstep(0.70, 0.80, n1) * smoothstep(0.65, 0.75, n2);
        col += gold * vein * 0.18;

        /* Vignette */
        float vig = 1.0 - length(uv - 0.5) * 1.1;
        vig = clamp(vig, 0.0, 1.0);
        col *= vig;

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function mkShader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn(gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = mkShader(gl.VERTEX_SHADER,   VS);
    const fs = mkShader(gl.FRAGMENT_SHADER, FS);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);
    progRef.current = prog;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime  = gl.getUniformLocation(prog, 'u_time');
    const uRes   = gl.getUniformLocation(prog, 'u_res');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    function resize() {
      canvas.width  = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener('resize', resize);

    function onMouseMove(e) {
      mouseRef.current = {
        x: e.clientX,
        y: canvas.clientHeight - e.clientY,
      };
    }
    window.addEventListener('mousemove', onMouseMove);

    function render(t) {
      t *= 0.001;
      gl.uniform1f(uTime,  t);
      gl.uniform2f(uRes,   canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafRef.current = requestAnimationFrame(render);
    }
    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        zIndex: 0,
      }}
    />
  );
}

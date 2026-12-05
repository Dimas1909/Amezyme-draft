import React, { useEffect, useRef } from 'react';

/**
 * LiquidShaderCanvas
 * ------------------
 * Ambient WebGL GPU shader untuk tema Emerald Dewata yang mendukung
 * Mode Gelap (Deep Emerald Caustics) & Mode Terang (Soft Botanical Alabaster).
 */
export default function LiquidShaderCanvas({ colorMode = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_scroll;
      uniform float u_lightMode;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.05 + vec2(0.11 * u_time, -0.07 * u_time);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
        vec2 p = (uv - 0.5) * aspect;

        vec2 mouseOffset = (u_mouse - 0.5) * aspect;
        float distMouse = length(p - mouseOffset);
        float ripple = smoothstep(0.65, 0.0, distMouse) * 0.14;

        vec2 flow = p * 2.0 + vec2(0.0, u_scroll * 0.32);
        float q = fbm(flow + ripple);
        float r = fbm(flow + vec2(q * 1.3 + u_time * 0.05, q * 1.05 - u_time * 0.04));

        // Dark Emerald Dewata palette
        vec3 darkBase = vec3(0.02, 0.052, 0.026);
        vec3 darkMid = vec3(0.045, 0.128, 0.062);
        vec3 darkAccent = vec3(0.40, 0.78, 0.11);
        vec3 darkCol = mix(darkBase, darkMid, clamp(r * 1.35, 0.0, 1.0));
        darkCol += darkAccent * 0.28 * pow(clamp(r, 0.0, 1.0), 3.2);
        darkCol += darkAccent * ripple * 0.22;
        float vig = smoothstep(1.25, 0.25, length(p));
        darkCol *= mix(0.58, 1.04, vig);

        // Light Emerald Dewata Botanical Mist palette
        vec3 lightBase = vec3(0.955, 0.972, 0.950);
        vec3 lightMid = vec3(0.875, 0.938, 0.865);
        vec3 lightGlow = vec3(0.45, 0.82, 0.20);
        vec3 lightCol = mix(lightBase, lightMid, clamp(r * 1.15, 0.0, 1.0));
        lightCol += lightGlow * 0.08 * pow(clamp(q, 0.0, 1.0), 2.2);
        lightCol -= vec3(0.03, 0.01, 0.03) * (1.0 - vig);

        vec3 finalCol = mix(darkCol, lightCol, u_lightMode);
        gl_FragColor = vec4(finalCol, 0.94);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');
    const uLight = gl.getUniformLocation(prog, 'u_lightMode');

    let mouse = [0.5, 0.5];
    let targetMouse = [0.5, 0.5];
    let rafId = null;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * 0.6 * dpr);
      canvas.height = Math.floor(window.innerHeight * 0.6 * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onMove = (e) => {
      targetMouse = [
        e.clientX / window.innerWidth,
        1.0 - e.clientY / window.innerHeight,
      ];
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    const isLight = colorMode === 'light' ? 1.0 : 0.0;

    const render = (now) => {
      mouse[0] += (targetMouse[0] - mouse[0]) * 0.06;
      mouse[1] += (targetMouse[1] - mouse[1]) * 0.06;
      const elapsed = (now - startTime) * 0.001;
      const scrollNorm = window.scrollY / Math.max(window.innerHeight, 1);

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse[0], mouse[1]);
      gl.uniform1f(uScroll, scrollNorm);
      gl.uniform1f(uLight, isLight);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [colorMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

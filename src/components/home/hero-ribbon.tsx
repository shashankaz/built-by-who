"use client";

import { useEffect, useRef } from "react";

const colorCount = 5;
const maxPixelRatio = 1.5;
const stillFrameTime = 6;
const frameInterval = 1000 / 30;

const vertexSource = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentSource = `
precision highp float;

uniform vec2 size;
uniform float ratio;
uniform float time;
uniform vec3 colors[${colorCount}];

float hash(vec2 point) {
  point = fract(point * vec2(123.34, 456.21));
  point += dot(point, point + 45.32);
  return fract(point.x * point.y);
}

float noise(vec2 point) {
  vec2 cell = floor(point);
  vec2 local = fract(point);
  local = local * local * local * (local * (local * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(cell), hash(cell + vec2(1.0, 0.0)), local.x),
    mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), local.x),
    local.y
  );
}

vec3 ramp(float tone) {
  float scaled = clamp(tone, 0.0, 1.0) * 4.0;
  vec3 color = mix(colors[0], colors[1], smoothstep(0.0, 1.0, scaled));
  color = mix(color, colors[2], smoothstep(1.0, 2.0, scaled));
  color = mix(color, colors[3], smoothstep(2.0, 3.0, scaled));
  return mix(color, colors[4], smoothstep(3.0, 4.0, scaled));
}

void main() {
  vec2 pixel = gl_FragCoord.xy / ratio;
  pixel.y = size.y - pixel.y;
  float across = pixel.x / size.x;

  float upperWave = sin(across * 5.0 - time * 0.8) * 0.022;
  float lowerWave = sin(across * 4.2 - time * 0.65 + 1.7) * 0.026;
  float upper = (mix(0.11, 0.47, across) + upperWave) * size.y;
  float lower = (mix(0.42, 0.93, across) + lowerWave) * size.y;

  float inside =
    smoothstep(upper - 0.75, upper + 0.75, pixel.y) *
    (1.0 - smoothstep(lower - 0.75, lower + 0.75, pixel.y));

  if (inside <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float depth = (pixel.y - upper) / (lower - upper);
  vec2 flow = vec2(pixel.x / 420.0 - time * 0.22, depth * 1.2);
  vec2 bend = vec2(
    noise(flow * 1.2 + time * 0.06),
    noise(flow * 1.2 + 7.3 - time * 0.05)
  );
  float silk = noise(vec2(flow.x * 0.8 + bend.x * 1.9, flow.y * 1.9 + bend.y * 1.7));
  float fold = noise(vec2(flow.x * 0.6 + bend.y * 2.2, depth * 4.5 + bend.x * 3.2));

  float tone = 0.12 + across * 0.62 + (silk - 0.5) * 0.85 + (depth - 0.5) * 0.12;
  vec3 color = ramp(tone);
  color += (fold - 0.5) * 0.14;
  color += (hash(gl_FragCoord.xy) - 0.5) * 0.045;

  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * inside, inside);
}
`;

const createProgram = (gl: WebGLRenderingContext) => {
  const program = gl.createProgram();
  const sources = [
    { type: gl.VERTEX_SHADER, source: vertexSource },
    { type: gl.FRAGMENT_SHADER, source: fragmentSource },
  ];

  for (const { type, source } of sources) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }

  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

const readRibbonColors = (element: Element) => {
  const styles = getComputedStyle(element);
  const converter = document.createElement("canvas").getContext("2d");
  if (!converter) return [];

  return Array.from({ length: colorCount }, (_, index) => {
    converter.fillStyle = styles.getPropertyValue(`--ribbon-${index + 1}`);
    const hex = String(converter.fillStyle);
    return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
  }).flat();
};

export const HeroRibbon = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true });
    if (!canvas || !gl) return;

    const program = createProgram(gl);
    if (!program) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.useProgram(program);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(
      gl.getUniformLocation(program, "colors"),
      readRibbonColors(canvas),
    );

    const sizeUniform = gl.getUniformLocation(program, "size");
    const ratioUniform = gl.getUniformLocation(program, "ratio");
    const timeUniform = gl.getUniformLocation(program, "time");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let time = stillFrameTime;
    let lastFrame: number | null = null;
    let onScreen = false;

    const draw = () => {
      gl.uniform1f(timeUniform, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      const elapsed = lastFrame === null ? frameInterval : now - lastFrame;
      if (elapsed < frameInterval - 2) return;
      time += Math.min(elapsed / 1000, 0.1);
      lastFrame = now;
      draw();
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      lastFrame = null;
      if (reducedMotion.matches) draw();
      else if (onScreen) frame = requestAnimationFrame(animate);
    };

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(sizeUniform, canvas.clientWidth, canvas.clientHeight);
      gl.uniform1f(ratioUniform, ratio);
      draw();
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      restart();
    });

    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    reducedMotion.addEventListener("change", restart);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener("change", restart);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
};

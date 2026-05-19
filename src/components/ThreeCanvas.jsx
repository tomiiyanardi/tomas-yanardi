// ThreeCanvas.jsx — campo de flujo (8k partículas) + velo de humo GLSL
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Permutation table para ruido de Perlin 2D
const PERM = (() => {
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return [...p, ...p];
})();
const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (t, a, b) => a + t * (b - a);
const grad = (h, x, y) => ((h & 1) ? -x : x) + ((h & 2) ? -y : y);
const noise = (x, y) => {
  const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
  x -= Math.floor(x); y -= Math.floor(y);
  const u = fade(x), v = fade(y);
  const a = PERM[X] + Y, b = PERM[X + 1] + Y;
  return lerp(v,
    lerp(u, grad(PERM[a], x, y), grad(PERM[b], x - 1, y)),
    lerp(u, grad(PERM[a + 1], x, y - 1), grad(PERM[b + 1], x - 1, y - 1))
  );
};

export default function ThreeCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let W = el.clientWidth, H = el.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -10, 10);

    // ── Partículas de campo de flujo ──────────────────────────
    const N = 8000;
    const pos    = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    const vel    = new Float32Array(N * 2);
    const life   = new Float32Array(N);
    const maxL   = new Float32Array(N);

    const spawn = (i) => {
      pos[i * 3]     = (Math.random() - 0.5) * W * 1.1;
      pos[i * 3 + 1] = (Math.random() - 0.5) * H * 1.1;
      pos[i * 3 + 2] = 0;
      vel[i * 2] = 0; vel[i * 2 + 1] = 0;
      life[i] = 0;
      maxL[i] = 140 + Math.random() * 220;
      // Blanco frío → lila tenue → blanco puro
      const t = Math.random();
      colors[i * 3]     = 0.75 + t * 0.25;
      colors[i * 3 + 1] = 0.80 + t * 0.20;
      colors[i * 3 + 2] = 1.0;
    };
    for (let i = 0; i < N; i++) {
      spawn(i);
      life[i] = Math.random() * maxL[i];
    }

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3);
    const colAttr = new THREE.BufferAttribute(colors, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    colAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('color', colAttr);

    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({
      size: 1.3,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: false,
    })));

    // ── Velo de humo via GLSL ─────────────────────────────────
    const smokeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        vec2 hash(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return -1.0+2.0*fract(sin(p)*43758.5453); }
        float sn(vec2 p){
          const float K1=0.366025404,K2=0.211324865;
          vec2 i=floor(p+(p.x+p.y)*K1), a=p-i+(i.x+i.y)*K2, o=(a.x>a.y)?vec2(1,0):vec2(0,1), b=a-o+K2, c=a-1.0+2.0*K2;
          vec3 h=max(0.5-vec3(dot(a,a),dot(b,b),dot(c,c)),0.0);
          return dot(h*h*h*h*vec3(dot(a,hash(i)),dot(b,hash(i+o)),dot(c,hash(i+vec2(1)))),vec3(70.0));
        }
        void main(){
          vec2 uv=vUv-0.5;
          float t=uTime*0.05;
          float f=0.0; float amp=0.5; vec2 p=uv*3.2;
          for(int k=0;k<5;k++){ f+=amp*sn(p+t); p*=2.1; amp*=0.46; }
          f=f*0.5+0.5;
          float vig=1.0-smoothstep(0.15,0.72,length(uv));
          float alpha=f*vig*0.06;
          gl_FragColor=vec4(vec3(0.78,0.85,1.0)*alpha,alpha);
        }
      `,
    });
    const smokeMesh = new THREE.Mesh(new THREE.PlaneGeometry(W * 3, H * 3), smokeMat);
    smokeMesh.position.z = -1;
    scene.add(smokeMesh);

    // ── Mouse ─────────────────────────────────────────────────
    let mx = 0, my = 0;
    const onMouse = e => { mx = e.clientX - W / 2; my = -(e.clientY - H / 2); };
    window.addEventListener('mousemove', onMouse);

    // ── Resize ────────────────────────────────────────────────
    const onResize = () => {
      W = el.clientWidth; H = el.clientHeight;
      renderer.setSize(W, H);
      Object.assign(camera, { left: -W/2, right: W/2, top: H/2, bottom: -H/2 });
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    // ── Loop ──────────────────────────────────────────────────
    let raf, frame = 0;
    const SCALE = 0.0020, SPEED = 1.3;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      frame++;
      smokeMat.uniforms.uTime.value = frame;

      for (let i = 0; i < N; i++) {
        const px = pos[i * 3] * SCALE, py = pos[i * 3 + 1] * SCALE;
        const angle = noise(px + frame * 0.0035, py + frame * 0.0028) * Math.PI * 3.8;

        const dx = mx - pos[i * 3], dy = my - pos[i * 3 + 1];
        const dist = Math.sqrt(dx * dx + dy * dy) + 1;
        const pull = Math.min(80 / dist, 0.22);

        vel[i * 2]     = vel[i * 2]     * 0.88 + (Math.cos(angle) * SPEED + (dx / dist) * pull) * 0.12;
        vel[i * 2 + 1] = vel[i * 2 + 1] * 0.88 + (Math.sin(angle) * SPEED + (dy / dist) * pull) * 0.12;
        pos[i * 3]     += vel[i * 2];
        pos[i * 3 + 1] += vel[i * 2 + 1];
        life[i]++;

        // Fade alpha por vida
        const t = life[i] / maxL[i];
        const a = t < 0.12 ? t / 0.12 : t > 0.78 ? (1 - t) / 0.22 : 1.0;
        colors[i * 3 + 2] = 0.5 + a * 0.5;

        const hw = W / 2 + 50, hh = H / 2 + 50;
        if (life[i] >= maxL[i] || Math.abs(pos[i * 3]) > hw || Math.abs(pos[i * 3 + 1]) > hh) spawn(i);
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouse);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="absolute inset-0 z-0" style={{ pointerEvents: 'none' }} />;
}
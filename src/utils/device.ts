import { useEffect, useState } from 'react';

export interface PerformanceProfile {
  isSoftwareGl: boolean;
  isTouch: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  lowPower: boolean;
  dpr: number;
  particleMultiplier: number;
  enableBloom: boolean;
}

let cachedSoftwareGl: boolean | null = null;

export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function usePerformanceProfile(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(() => {
    const isSoftwareGl = detectSoftwareWebGL();
    const isTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
    const lowPower = isSoftwareGl || isMobile || cores <= 4;

    return {
      isSoftwareGl,
      isTouch,
      isMobile,
      reducedMotion,
      lowPower,
      dpr: isSoftwareGl || lowPower ? 1 : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.75),
      particleMultiplier: reducedMotion ? 0.2 : lowPower ? 0.4 : 1,
      enableBloom: !isSoftwareGl && !lowPower && !reducedMotion,
    };
  });

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const isSoftwareGl = detectSoftwareWebGL();
      const isTouch =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches;
      const isMobile = window.innerWidth < 768;
      const reducedMotion = mqMotion.matches;
      const cores = navigator.hardwareConcurrency || 4;
      const lowPower = isSoftwareGl || isMobile || cores <= 4;

      setProfile({
        isSoftwareGl,
        isTouch,
        isMobile,
        reducedMotion,
        lowPower,
        dpr: isSoftwareGl || lowPower ? 1 : Math.min(window.devicePixelRatio || 1, 1.75),
        particleMultiplier: reducedMotion ? 0.2 : lowPower ? 0.4 : 1,
        enableBloom: !isSoftwareGl && !lowPower && !reducedMotion,
      });
    };

    update();
    window.addEventListener('resize', update);
    mqMotion.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      mqMotion.removeEventListener('change', update);
    };
  }, []);

  return profile;
}

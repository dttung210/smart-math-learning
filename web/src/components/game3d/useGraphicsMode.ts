import { useCallback, useState } from 'react';

export type GraphicsMode = '3d' | '2d';

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    if (!window.WebGLRenderingContext) return false;
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

export function useGraphicsMode() {
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());
  const [mode, setMode] = useState<GraphicsMode>(() => {
    if (typeof window === 'undefined') return '2d';
    return window.innerWidth >= 768 && detectWebGLSupport() ? '3d' : '2d';
  });

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      if (prev === '3d') return '2d';
      return webglSupported ? '3d' : '2d';
    });
  }, [webglSupported]);

  return {
    mode,
    setMode,
    toggleMode,
    webglSupported,
  };
}

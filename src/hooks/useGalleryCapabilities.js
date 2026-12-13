import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
let cachedWebGL;
function canRenderWebGL() {
  if (cachedWebGL !== undefined) return cachedWebGL;
  if (!window.WebGL2RenderingContext) return false;
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    cachedWebGL = !!context;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}
export function useGalleryCapabilities({ gpu = false } = {}) {
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 767px)").matches,
  );
  const [webgl, setWebgl] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (gpu && !compact && !reduced) setWebgl(canRenderWebGL());
  }, [compact, reduced, gpu]);
  return { compact, reduced: !!reduced, webgl: webgl && !compact && !reduced };
}

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function PortfolioCursor() {
  const { pathname } = useLocation();
  const cursorRef = useRef(null);
  const isAdmin = pathname.startsWith("/admin");
  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (isAdmin) return;
    let cleanup;
    const setup = () => {
      cleanup?.();
      const element = cursorRef.current;
      if (!element || !pointer.matches || motion.matches) return;
      let frame = 0;
      let x = 0;
      let y = 0;
      const draw = () => {
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        frame = 0;
      };
      const move = (event) => {
        if (event.pointerType !== "mouse") {
          element.dataset.visible = "false";
          return;
        }
        x = event.clientX;
        y = event.clientY;
        const target = event.target.closest?.(
          '[data-cursor], a, button, [role="button"], input, textarea, select',
        );
        element.dataset.mode =
          target?.dataset.cursor || (target ? "link" : "default");
        element.dataset.visible = "true";
        if (!frame) frame = requestAnimationFrame(draw);
      };
      const hide = () => {
        element.dataset.visible = "false";
      };
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
      document.addEventListener("scroll", hide, { passive: true });
      cleanup = () => {
        cancelAnimationFrame(frame);
        hide();
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", hide);
        window.removeEventListener("blur", hide);
        document.removeEventListener("scroll", hide);
      };
    };
    setup();
    pointer.addEventListener("change", setup);
    motion.addEventListener("change", setup);
    return () => {
      cleanup?.();
      pointer.removeEventListener("change", setup);
      motion.removeEventListener("change", setup);
    };
  }, [isAdmin, pathname]);
  if (isAdmin) return null;
  return (
    <div
      className="portfolio-cursor"
      ref={cursorRef}
      aria-hidden="true"
      data-visible="false"
    >
      <span />
      <b className="cursor-drag-label">DRAG</b>
      <b className="cursor-view-label">VIEW</b>
    </div>
  );
}

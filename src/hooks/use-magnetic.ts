import { useEffect } from "react";

export const useMagnetic = () => {
  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointer.matches || motion.matches) return;

    let activeElement: HTMLElement | null = null;

    const reset = () => {
      if (!activeElement) return;
      activeElement.style.removeProperty("--magnetic-x");
      activeElement.style.removeProperty("--magnetic-y");
      activeElement.style.removeProperty("--magnetic-rotate-x");
      activeElement.style.removeProperty("--magnetic-rotate-y");
      activeElement = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-magnetic], [data-card]")
        : null;

      if (target !== activeElement) {
        reset();
        activeElement = target;
      }

      if (!target) return;

      const bounds = target.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      const offsetY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
      const offsetLength = Math.hypot(offsetX, offsetY);
      const pullScale = offsetLength > 1 ? 1 / offsetLength : 1;
      const pullX = offsetX * pullScale * 8;
      const pullY = offsetY * pullScale * 8;
      const maxTilt = target.hasAttribute("data-card") ? 3 : 2;
      const rotateX = Math.max(-maxTilt, Math.min(maxTilt, -offsetY * maxTilt));
      const rotateY = Math.max(-maxTilt, Math.min(maxTilt, offsetX * maxTilt));

      target.style.setProperty("--magnetic-x", `${pullX}px`);
      target.style.setProperty("--magnetic-y", `${pullY}px`);
      target.style.setProperty("--magnetic-rotate-x", `${rotateX}deg`);
      target.style.setProperty("--magnetic-rotate-y", `${rotateY}deg`);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) reset();
    };

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("blur", reset);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, []);
};

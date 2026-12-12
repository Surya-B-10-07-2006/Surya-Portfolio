import { useEffect, useRef } from "react";

type GraphNode = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
};

const createNodes = (count: number): GraphNode[] => Array.from({ length: count }, () => ({
  x: Math.random() * 2 - 1,
  y: Math.random() * 2 - 1,
  z: Math.random() * 2 - 1,
  vx: (Math.random() - 0.5) * 0.025,
  vy: (Math.random() - 0.5) * 0.025,
  vz: (Math.random() - 0.5) * 0.018,
}));

export const NetworkCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let nodes: GraphNode[] = [];
    let frame = 0;
    let previousTime = 0;
    let pointerX = 0;
    let pointerY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let darkTheme = document.documentElement.classList.contains("dark");

    const colors = () => darkTheme
      ? ["#42d7e8", "#a78bfa"]
      : ["#2563eb", "#059669"];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      nodes = createNodes(width < 768 ? 28 : 76);
      draw(0, false);
    };

    const draw = (elapsed: number, animate: boolean) => {
      context.clearRect(0, 0, width, height);

      if (animate) {
        const seconds = Math.min(elapsed / 1000, 0.04);
        for (const node of nodes) {
          node.x += node.vx * seconds;
          node.y += node.vy * seconds;
          node.z += node.vz * seconds;
          if (Math.abs(node.x) > 1.08) node.vx *= -1;
          if (Math.abs(node.y) > 1.08) node.vy *= -1;
          if (Math.abs(node.z) > 1.08) node.vz *= -1;
        }
      }

      const targetTiltX = pointerY * 0.12;
      const targetTiltY = -pointerX * 0.12;
      tiltX += (targetTiltX - tiltX) * 0.025;
      tiltY += (targetTiltY - tiltY) * 0.025;

      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosY = Math.cos(tiltY);
      const sinY = Math.sin(tiltY);
      const projected = nodes.map((node) => {
        const rotatedX = node.x * cosY - node.z * sinY;
        const rotatedZ = node.x * sinY + node.z * cosY;
        const depth = node.y * sinX + rotatedZ * cosX;
        const rotatedY = node.y * cosX - rotatedZ * sinX;
        const perspective = 1 / (1 + depth * 0.28);
        return {
          x: width / 2 + rotatedX * width * 0.49 * perspective,
          y: height / 2 + rotatedY * height * 0.49 * perspective,
          depth,
        };
      });

      const [primary, secondary] = colors();
      for (let first = 0; first < nodes.length; first += 1) {
        for (let second = first + 1; second < nodes.length; second += 1) {
          const dx = nodes[first].x - nodes[second].x;
          const dy = nodes[first].y - nodes[second].y;
          const dz = nodes[first].z - nodes[second].z;
          if (dx * dx + dy * dy + dz * dz > 0.17) continue;

          const from = projected[first];
          const to = projected[second];
          const centerX = (from.x + to.x) / 2;
          const centerY = (from.y + to.y) / 2;
          const distance = Math.hypot(centerX - (width / 2 + pointerX * width / 2), centerY - (height / 2 + pointerY * height / 2));
          const glow = Math.max(0, 1 - distance / 260);

          context.beginPath();
          context.moveTo(from.x, from.y);
          context.lineTo(to.x, to.y);
          context.strokeStyle = (first + second) % 2 ? primary : secondary;
          context.globalAlpha = 0.1 + glow * 0.38;
          context.lineWidth = 0.6 + glow * 0.8;
          context.stroke();
        }
      }

      projected.forEach((point, index) => {
        const distance = Math.hypot(point.x - (width / 2 + pointerX * width / 2), point.y - (height / 2 + pointerY * height / 2));
        const glow = Math.max(0, 1 - distance / 240);
        context.beginPath();
        context.arc(point.x, point.y, 1.2 + glow + Math.max(0, point.depth) * 0.6, 0, Math.PI * 2);
        context.fillStyle = index % 2 ? primary : secondary;
        context.globalAlpha = 0.32 + glow * 0.55;
        context.fill();
      });
      context.globalAlpha = 1;
    };

    const animate = (time: number) => {
      if (document.visibilityState === "hidden" || motionPreference.matches) return;
      draw(time - previousTime, true);
      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      if (document.visibilityState === "hidden") return;
      if (motionPreference.matches) {
        draw(0, false);
        return;
      }
      previousTime = performance.now();
      frame = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / width) * 2 - 1;
      pointerY = (event.clientY / height) * 2 - 1;
    };
    const handleVisibility = () => start();
    const observer = new MutationObserver(() => {
      darkTheme = document.documentElement.classList.contains("dark");
      draw(0, false);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionPreference.addEventListener("change", start);
    resize();
    start();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionPreference.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="network-canvas" />;
};

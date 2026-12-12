import { useEffect, useRef, useState, type CSSProperties } from "react";

export type DomainVisualKind = "analytics" | "science" | "machine-learning" | "business-intelligence";

const networkLayers = [2, 3, 3, 2];
const networkLinks = networkLayers.slice(0, -1).flatMap((sourceCount, layer) =>
  Array.from({ length: sourceCount }, (_, source) =>
    Array.from({ length: networkLayers[layer + 1] }, (_, target) => ({ layer, source, target })),
  ).flat(),
);

export const DomainVisual = ({ kind }: { kind: DomainVisualKind }) => {
  const visualRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = visualRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "80px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={visualRef} aria-hidden="true" className={`domain-visual domain-visual-${kind}`} data-active={active}>
      {kind === "analytics" && (
        <div className="domain-bars">
          {[0, 1, 2, 3, 4].map((bar, index) => <span className="domain-bar" key={bar} style={{ "--bar-height": `${30 + ((index * 19) % 55)}%`, "--bar-index": index } as CSSProperties}><i /><i /><i /></span>)}
        </div>
      )}
      {kind === "science" && (
        <div className="domain-scatter">
          {Array.from({ length: 18 }, (_, index) => <span key={index} style={{ "--point-x": `${8 + ((index * 37) % 82)}%`, "--point-y": `${8 + ((index * 53) % 78)}%`, "--point-z": `${(index % 5) * 9}px`, "--point-index": index } as CSSProperties} />)}
        </div>
      )}
      {kind === "machine-learning" && (
        <div className="domain-network">
          <svg viewBox="0 0 240 130" className="domain-network-lines">
            {networkLinks.map(({ layer, source, target }, index) => {
              const layerX = [22, 86, 154, 218];
              const sourceY = (source + 1) * 130 / (networkLayers[layer] + 1);
              const targetY = (target + 1) * 130 / (networkLayers[layer + 1] + 1);
              return <line key={index} x1={layerX[layer]} y1={sourceY} x2={layerX[layer + 1]} y2={targetY} />;
            })}
          </svg>
          {[2, 3, 3, 2].map((nodes, layer) => <div className="domain-network-layer" key={layer} style={{ "--layer-index": layer } as CSSProperties}>{Array.from({ length: nodes }, (_, node) => <i key={node} />)}</div>)}
        </div>
      )}
      {kind === "business-intelligence" && (
        <div className="domain-dashboard">
          <div className="domain-dashboard-back"><i /><i /><i /></div>
          <div className="domain-dashboard-front">
            <div className="domain-kpi-tiles"><i /><i /><i /></div>
            <div className="domain-dashboard-chart"><i /><i /><i /><i /><i /></div>
          </div>
        </div>
      )}
    </div>
  );
};

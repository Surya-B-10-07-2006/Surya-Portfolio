import { useEffect } from "react";

export const useCardEntrance = () => {
  useEffect(() => {
    const root = document.querySelector("main");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preparedCards = new WeakSet<HTMLElement>();
    let intersectionObserver: IntersectionObserver | null = null;

    if ("IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("card-pending");
          entry.target.classList.add("card-visible");
          intersectionObserver?.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
    }

    const prepareCard = (card: HTMLElement) => {
      if (preparedCards.has(card)) return;
      preparedCards.add(card);

      const siblings = Array.from(card.parentElement?.children ?? [])
        .filter((element): element is HTMLElement => element instanceof HTMLElement && element.matches("[data-card]"));
      card.style.setProperty("--card-delay", `${Math.max(0, siblings.indexOf(card)) * 80}ms`);

      if (!intersectionObserver || reducedMotion.matches) {
        card.classList.add("card-visible");
        return;
      }

      card.classList.add("card-pending");
      intersectionObserver.observe(card);
    };

    const prepareTree = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches("[data-card]")) prepareCard(node);
      node.querySelectorAll<HTMLElement>("[data-card]").forEach(prepareCard);
    };

    prepareTree(root);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(prepareTree));
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);
};

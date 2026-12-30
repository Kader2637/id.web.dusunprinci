type VisibilityCallback = (isVisible: boolean) => void;

const callbacks = new Map<Element, VisibilityCallback>();
let observer: IntersectionObserver | undefined;

function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        callbacks.get(entry.target)?.(entry.isIntersecting);
      }
    },
    { rootMargin: "0px 0px -48px 0px", threshold: 0 }
  );

  return observer;
}

export function observeInViewport(target: Element, callback: VisibilityCallback) {
  const sharedObserver = getObserver();
  if (!sharedObserver) {
    callback(true);
    return () => {};
  }

  callbacks.set(target, callback);
  sharedObserver.observe(target);

  return () => {
    if (callbacks.get(target) !== callback) return;
    callbacks.delete(target);
    sharedObserver.unobserve(target);

    if (callbacks.size === 0) {
      sharedObserver.disconnect();
      observer = undefined;
    }
  };
}

export function observeScrollReveal(target: HTMLElement) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    target.dataset.scrollVisible = "true";
    return () => {
      delete target.dataset.scrollVisible;
    };
  }

  target.dataset.scrollReveal = "true";
  target.dataset.scrollVisible = "false";

  const stopObserving = observeInViewport(target, (isVisible) => {
    target.dataset.scrollVisible = String(isVisible);
  });

  return () => {
    stopObserving();
    delete target.dataset.scrollVisible;
    delete target.dataset.scrollReveal;
  };
}

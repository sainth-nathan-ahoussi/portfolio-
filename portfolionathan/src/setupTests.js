import '@testing-library/jest-dom';

// Doubles minimaux pour les API navigateur absentes de jsdom.
window.matchMedia = window.matchMedia || ((query) => ({
  matches: false,
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
}));
window.scrollTo = window.scrollTo || (() => {});
HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {
  get: (target, prop) => (prop in target ? target[prop] : () => {}),
  set: () => true,
});
window.ResizeObserver = window.ResizeObserver || class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.IntersectionObserver = window.IntersectionObserver || class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

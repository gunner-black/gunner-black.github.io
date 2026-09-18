import './grid.js';
import './scroll.js';
import './animation.js';

const initPage = async (container = document) => {
  const pageModule = container.querySelector('[data-barba-namespace="home"]');
  if (!pageModule) return;

  const { initHome } = await import('./page-home.js');
  pageModule.__cleanup = initHome(pageModule);
};

const destroyPage = (container = document) => {
  const pageModule = container.querySelector('[data-barba-namespace="home"]');
  pageModule?.__cleanup?.();
};

const start = () => {
  if (!window.barba) {
    initPage();
    return;
  }

  barba.hooks.beforeLeave(({ current }) => {
    destroyPage(current.container);
  });

  barba.hooks.afterEnter(({ next }) => {
    initPage(next.container);
  });

  initPage();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
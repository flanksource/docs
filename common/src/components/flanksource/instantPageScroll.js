// The site scrolls smoothly to #sections. Without this, opening another page would also slide to its top.
export function onRouteUpdate({ location, previousLocation }) {
  if (!previousLocation || previousLocation.pathname === location.pathname) return;
  const page = document.documentElement;
  page.style.scrollBehavior = 'auto';
  // Reading the style applies it now. Otherwise Chrome can still scroll with the old value.
  getComputedStyle(page).getPropertyValue('scroll-behavior');
}

export function onRouteDidUpdate() {
  document.documentElement.style.scrollBehavior = '';
}

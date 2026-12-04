// v-reveal: fades and lifts an element into place the first time it scrolls
// into view. Pass a number to delay it in ms, e.g. v-reveal="120".
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null;
  const watch = () =>
    (observer ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-revealed');
          observer?.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    ));

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    mounted(el, binding) {
      el.classList.add('reveal');
      if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`);
      watch().observe(el);
    },
    unmounted(el) {
      observer?.unobserve(el);
    },
  });
});

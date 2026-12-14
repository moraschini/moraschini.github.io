/* The pages, the CV and all resource links work without JavaScript. */
(() => {
  const button = document.querySelector('.menu');
  const nav = document.getElementById('navigation');
  if (button && nav) {
    document.documentElement.classList.add('js');
    const toggle = open => {
      nav.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    };
    button.addEventListener('click', () => {
      toggle(!nav.classList.contains('open'));
      if (nav.classList.contains('open')) nav.querySelector('a').focus();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        toggle(false);
        button.focus();
      }
    });
    document.addEventListener('click', e => {
      if (!button.contains(e.target)) toggle(false);
    });
    document.addEventListener('focusin', e => {
      if (!nav.contains(e.target) && !button.contains(e.target)) toggle(false);
    });
  }
})();

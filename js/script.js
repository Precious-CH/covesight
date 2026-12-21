// floating bar (every page)
const bar = document.getElementById('siteBar');
if (bar) {
  const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// pre-select the service from a link (Contact page only)
const service = document.getElementById('service');
const wanted = new URLSearchParams(location.search).get('service');
if (service && wanted) service.value = wanted;

// enquiry forms (Contact page and Education page)
document.querySelectorAll('.contact-form, .ev-form').forEach((form) => {
  const ok  = form.querySelector('.form-confirm');
  const bad = form.querySelector('.form-error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    ok.hidden = bad.hidden = true;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) { form.reset(); ok.hidden = false; } else { bad.hidden = false; }
    } catch (err) {
      bad.hidden = false;
    }
  });
});

// Process tabs (homepage)
const procTabs = document.querySelectorAll('.proc-tab');
procTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    procTabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on);
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  });
});

// Course search: show or hide the embedded search (it loads only when clicked)
const csOpen = document.getElementById('csOpen');
if (csOpen) {
  csOpen.addEventListener('click', () => {
    const wrap = document.getElementById('csFrame');
    const frame = document.getElementById('csIframe');
    const show = wrap.hidden;
    if (show && !frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.src);
    wrap.hidden = !show;
    csOpen.textContent = show ? 'Hide the search' : 'Search courses here';
    csOpen.setAttribute('aria-expanded', show);
  });
}
(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#site-menu');
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  };
  toggle.addEventListener('click', () => {
    const opening = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opening));
    menu.hidden = !opening;
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      closeMenu();
      toggle.focus();
    }
  });
  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 90);
  };
  window.addEventListener('scroll', updateHeader, {passive:true});
  updateHeader();
  document.querySelectorAll('.service-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      document.querySelectorAll('.service-item').forEach(item => {
        const button = item.querySelector('.service-trigger');
        const active = button === trigger;
        item.classList.toggle('active', active);
        button.setAttribute('aria-expanded', String(active));
        item.querySelector('.service-body').hidden = !active;
      });
      const selected = trigger.closest('.service-item');
      const image = document.querySelector('#service-image');
      image.src = selected.dataset.image;
      image.alt = selected.dataset.image.includes('indoor') ? 'Wall-mounted indoor heat pump' : selected.dataset.image.includes('technician') ? 'Technician inspecting an outdoor HVAC unit' : 'Outdoor heat pump installed beside a building';
      const equipment = document.querySelector('.equipment');
      equipment.dataset.photo = selected.dataset.image.includes('technician') ? 'technician' : 'equipment';
    });
  });
  document.querySelectorAll('.step').forEach(step => {
    step.addEventListener('click', () => {
      document.querySelectorAll('.step').forEach(item => {
        const active = item === step;
        item.classList.toggle('selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
  });
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.querySelector('#quote-form');
  if (form) {
    const email = (window.SITE_CONFIG?.contactEmail || '').trim();
    const ready = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const status = document.querySelector('#form-status');
    if (ready) {
      status.textContent = 'Your email application will open with the request. Review it before sending.';
      form.querySelector('button[type="submit"]').textContent = 'Open email draft ↗';
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const body = [
        'Denver heat pump inquiry',
        'Service: ' + data.get('service'),
        'Name: ' + data.get('name'),
        'Email: ' + data.get('email'),
        'ZIP: ' + data.get('zip'),
        'Details: ' + (data.get('details') || 'Not provided'),
        'Consent to share with a participating contractor: yes'
      ].join('\n');
      const summary = document.querySelector('#request-summary');
      summary.textContent = body;
      summary.hidden = false;
      if (ready) {
        window.location.href = 'mailto:' + encodeURIComponent(email) + '?subject=' + encodeURIComponent('Denver heat pump inquiry') + '&body=' + encodeURIComponent(body);
      } else {
        status.textContent = 'Preview only. Your request was not sent. The site operator must configure a contact email first.';
        summary.scrollIntoView({behavior:'smooth',block:'nearest'});
      }
    });
  }
})();

// A short airflow preview is available on hover, keyboard focus and touch.
document.querySelectorAll('.air-trigger').forEach(element => {
  let timer;
  const preview = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearTimeout(timer);
    element.classList.remove('air-active');
    void element.offsetWidth;
    element.classList.add('air-active');
    timer = setTimeout(() => element.classList.remove('air-active'), 2150);
  };
  element.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') preview();
  });
  element.addEventListener('focusin', preview);
  if (element.classList.contains('equipment')) {
    element.addEventListener('click', preview);
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        preview();
      }
    });
  } else {
    element.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch') preview();
    });
  }
});

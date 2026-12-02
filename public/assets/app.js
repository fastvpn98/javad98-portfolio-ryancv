(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'javad98-theme';

  /* ---------- theme ---------- */
  function apply(mode, accent) {
    root.setAttribute('data-theme', mode);
    root.setAttribute('data-accent', accent);
    document.querySelectorAll('.seg button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.mode === mode);
    });
    document.querySelectorAll('.swatches button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.accent === accent);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#0f1115' : '#f5f7fb');
  }

  function load() {
    var mode = 'dark', accent = 'blue';
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved && saved.mode) mode = saved.mode;
      if (saved && saved.accent) accent = saved.accent;
    } catch (e) { /* ignore */ }
    apply(mode, accent);
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        mode: root.getAttribute('data-theme'),
        accent: root.getAttribute('data-accent')
      }));
    } catch (e) { /* ignore */ }
  }

  load();

  var panel = document.getElementById('themePanel');
  var gear = document.getElementById('gear');
  var close = document.getElementById('panelClose');

  function togglePanel(open) {
    if (!panel || !gear) return;
    if (open === undefined) open = panel.hidden;
    panel.hidden = !open;
    gear.setAttribute('aria-expanded', String(open));
  }

  gear && gear.addEventListener('click', function () { togglePanel(); });
  close && close.addEventListener('click', function () { togglePanel(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') togglePanel(false);
  });
  document.addEventListener('click', function (e) {
    if (!panel || panel.hidden) return;
    if (panel.contains(e.target) || (gear && gear.contains(e.target))) return;
    togglePanel(false);
  });

  document.querySelectorAll('.seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      root.setAttribute('data-theme', b.dataset.mode);
      apply(b.dataset.mode, root.getAttribute('data-accent'));
      save();
    });
  });

  document.querySelectorAll('.swatches button').forEach(function (b) {
    b.addEventListener('click', function () {
      apply(root.getAttribute('data-theme'), b.dataset.accent);
      save();
    });
  });

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var sidebar = document.getElementById('sidebar');
  burger && burger.addEventListener('click', function () {
    var open = sidebar.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.menu a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.matchMedia('(max-width:900px)').matches) {
        sidebar.classList.remove('open');
        burger && burger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- scroll spy ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
  var sections = links.map(function (l) { return document.getElementById(l.dataset.nav); }).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle('active', l.dataset.nav === entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- role typing ---------- */
  var roles = ['Full-stack Developer', 'Cloudflare Workers', 'UI & Motion', 'Tehran, Iran'];
  var roleEl = document.getElementById('role');
  if (roleEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var i = 0;
    setInterval(function () {
      i = (i + 1) % roles.length;
      roleEl.textContent = roles[i];
    }, 3200);
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  form && form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var name = (data.get('name') || '').toString().trim();
    var email = (data.get('email') || '').toString().trim();
    var msg = (data.get('message') || '').toString().trim();

    if (!name || !email || !msg) {
      note.textContent = 'Please fill in name, email and message.';
      note.className = 'form-note err';
      return;
    }
    var body = 'From: ' + name + ' <' + email + '>\n\n' + msg;
    window.location.href = 'mailto:javad98pn@gmail.com?subject=' +
      encodeURIComponent('Portfolio enquiry from ' + name) +
      '&body=' + encodeURIComponent(body);
    note.textContent = 'Opening your mail app — press send there to finish.';
    note.className = 'form-note ok';
  });

  /* ---------- year ---------- */
  var y = String(new Date().getFullYear());
  document.getElementById('year') && (document.getElementById('year').textContent = y);
  document.querySelectorAll('.yr').forEach(function (el) { el.textContent = y; });
})();

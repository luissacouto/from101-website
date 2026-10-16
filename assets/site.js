// From101 — menu toggle and Formspree form handling (no dependencies).
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Forms post to Formspree with fetch so visitors stay on the page.
  // Without JavaScript they still submit normally to Formspree.
  document.querySelectorAll('form[data-formspree]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      var submit = form.querySelector('button[type="submit"]');
      var label = submit ? submit.textContent : '';
      if (status) { status.textContent = ''; status.classList.remove('error'); }
      if (submit) { submit.disabled = true; submit.textContent = 'Sending…'; }

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('bad status');
        var target = document.getElementById(form.getAttribute('data-success'));
        form.hidden = true;
        if (target) { target.hidden = false; target.focus(); }
      }).catch(function () {
        if (status) {
          status.textContent = 'That didn’t go through. Check your connection and try again.';
          status.classList.add('error');
        }
        if (submit) { submit.disabled = false; submit.textContent = label; }
      });
    });
  });
})();

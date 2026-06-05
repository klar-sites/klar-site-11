(function () {
  var root = document.documentElement;
  var themeButtons = document.querySelectorAll('[aria-label="Toggle theme"]');
  var menuButtons = document.querySelectorAll('[aria-label="Toggle navigation"]');
  var headers = document.querySelectorAll('.site-header');

  function setTheme(isDark) {
    root.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('field-journal-theme', isDark ? 'dark' : 'light');
    } catch (error) {
      /* Storage may be unavailable; the visual toggle still works for this session. */
    }
  }

  try {
    var savedTheme = window.localStorage.getItem('field-journal-theme');
    if (savedTheme === 'dark') {
      root.classList.add('dark');
    }
  } catch (error) {
    /* Ignore storage errors. */
  }

  themeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setTheme(!root.classList.contains('dark'));
    });
  });

  menuButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var header = button.closest('.site-header') || headers[0];
      var isOpen = header.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.addEventListener('click', function (event) {
    headers.forEach(function (header) {
      if (!header.classList.contains('is-open')) {
        return;
      }

      if (!header.contains(event.target)) {
        header.classList.remove('is-open');
        var button = header.querySelector('[aria-label="Toggle navigation"]');
        if (button) {
          button.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') {
      return;
    }

    headers.forEach(function (header) {
      header.classList.remove('is-open');
      var button = header.querySelector('[aria-label="Toggle navigation"]');
      if (button) {
        button.setAttribute('aria-expanded', 'false');
      }
    });
  });

  var revealItems = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px'
      }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  var forms = document.querySelectorAll('.field-form');

  forms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        return;
      }

      if (form.getAttribute('action') === '#') {
        event.preventDefault();
      }

      var submit = form.querySelector('[type="submit"]');
      if (submit) {
        submit.dataset.originalText = submit.dataset.originalText || submit.textContent;
        submit.textContent = 'Pinned in the log';
        submit.disabled = true;

        window.setTimeout(function () {
          submit.textContent = submit.dataset.originalText;
          submit.disabled = false;
        }, 2600);
      }
    });
  });
})();

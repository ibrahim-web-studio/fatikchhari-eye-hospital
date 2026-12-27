// Fatikchhari Eye Hospital — V2.0 main script
(function () {
  'use strict';

  /* Mobile menu */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var closeMenu = function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'মেনু খুলুন');
    };
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন');
      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeMenu();
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
    var desktopQuery = window.matchMedia('(min-width: 1081px)');
    var onBreakpoint = function (event) { if (event.matches) closeMenu(); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onBreakpoint);
    else if (desktopQuery.addListener) desktopQuery.addListener(onBreakpoint);
  }

  /* Header shadow on scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Active nav link */
  var links = document.querySelectorAll('.site-nav > a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (link) { byId[link.getAttribute('href').slice(1)] = link; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        });
        var link = byId[entry.target.id];
        if (link) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (section) {
      observer.observe(section);
    });
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-question').forEach(function (button) {
    button.addEventListener('click', function () {
      var panel = document.getElementById(button.getAttribute('aria-controls'));
      var expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* Appointment request -> WhatsApp (no data is stored on this website) */
  var form = document.getElementById('appointment-form');
  if (form) {
    var nameInput = document.getElementById('patient-name');
    var phoneInput = document.getElementById('patient-phone');
    var doctorSelect = document.getElementById('doctor-select');
    var dateInput = document.getElementById('preferred-date');
    var messageInput = document.getElementById('patient-message');
    if (!nameInput || !phoneInput) return;
    form.dataset.ready = '1';

    /* Doctor dropdown populated from the verified doctor directory cards */
    if (doctorSelect) {
      var names = [];
      document.querySelectorAll('.doctor-card h3').forEach(function (h) {
        var n = h.textContent.trim();
        if (n && names.indexOf(n) === -1) names.push(n);
      });
      if (names.length) {
        while (doctorSelect.firstChild) doctorSelect.removeChild(doctorSelect.firstChild);
        var placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = 'নির্দিষ্ট নয় / জানি না';
        doctorSelect.appendChild(placeholder);
        names.forEach(function (n) {
          var o = document.createElement('option');
          o.value = n;
          o.textContent = n;
          doctorSelect.appendChild(o);
        });
      }
    }

    if (dateInput) {
      var today = new Date();
      var iso = today.getFullYear() + '-' +
        String(today.getMonth() + 1).padStart(2, '0') + '-' +
        String(today.getDate()).padStart(2, '0');
      dateInput.min = iso;
    }

    var setError = function (input, errorId, invalid) {
      var error = document.getElementById(errorId);
      if (error) error.hidden = !invalid;
      input.setAttribute('aria-invalid', String(invalid));
      var described = errorId === 'phone-error' ? 'phone-hint phone-error' : errorId;
      input.setAttribute('aria-describedby', described);
      return !invalid;
    };

    [nameInput, phoneInput].forEach(function (input) {
      input.addEventListener('input', function () {
        setError(input, input === nameInput ? 'name-error' : 'phone-error', false);
      });
    });
    if (dateInput) {
      dateInput.addEventListener('input', function () {
        setError(dateInput, 'date-error', false);
      });
    }

    var bnDigits = '০১২৩৪৫৬৭৮৯';
    var toEnDigits = function (s) {
      return s.replace(/[০-৯]/g, function (d) { return String(bnDigits.indexOf(d)); });
    };
    var clean = function (s) {
      return s.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var submitButton = form.querySelector('button[type="submit"]');
      if (submitButton && submitButton.disabled) return;
      var name = clean(nameInput.value);
      var phoneDigits = toEnDigits(phoneInput.value).replace(/[\s\-()]/g, '');
      var phoneOk = /^(\+?880|0)1[3-9]\d{8}$/.test(phoneDigits);
      var phoneDisplay = phoneOk ? '0' + phoneDigits.replace(/^\+?880/, '').replace(/^0/, '') : phoneInput.value.trim();

      var nameValid = setError(nameInput, 'name-error', name.length < 2);
      var phoneValid = setError(phoneInput, 'phone-error', !phoneOk);
      var todayIso = dateInput && dateInput.min ? dateInput.min : '';
      var dateValid = true;
      if (dateInput && dateInput.value && todayIso && dateInput.value < todayIso) {
        dateValid = setError(dateInput, 'date-error', true);
      } else if (dateInput) {
        setError(dateInput, 'date-error', false);
      }
      if (!nameValid) { nameInput.focus(); return; }
      if (!phoneValid) { phoneInput.focus(); return; }
      if (!dateValid) { dateInput.focus(); return; }

      var lines = [
        'আসসালামু আলাইকুম, আমি সিরিয়ালের জন্য অনুরোধ করছি।',
        'নাম: ' + name,
        'মোবাইল: ' + phoneDisplay
      ];
      if (doctorSelect && doctorSelect.value) lines.push('চিকিৎসক: ' + doctorSelect.value);
      if (dateInput && dateInput.value) {
        var d = new Date(dateInput.value + 'T00:00:00');
        var dateText = isNaN(d) ? dateInput.value
          : d.toLocaleDateString('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        lines.push('পছন্দের তারিখ: ' + dateText);
      }
      if (messageInput && clean(messageInput.value)) lines.push('বার্তা: ' + clean(messageInput.value));
      lines.push('অনুগ্রহ করে সিরিয়ালটি নিশ্চিত করুন। ধন্যবাদ।');

      var url = 'https://wa.me/8801857031302?text=' + encodeURIComponent(lines.join('\n'));
      var status = document.getElementById('appointment-status');
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'WhatsApp খোলা হচ্ছে…';
        window.setTimeout(function () {
          submitButton.disabled = false;
          submitButton.textContent = 'WhatsApp-এ অনুরোধ পাঠান';
        }, 3000);
      }
      window.open(url, '_blank', 'noopener');
      if (status) {
        status.hidden = false;
        status.textContent = 'WhatsApp খোলা হয়েছে। বার্তাটি দেখে নিজে Send বাটনে চাপ দিন — বার্তা নিজে নিজে পাঠানো হয়নি। সিরিয়াল নিশ্চিত হবে হাসপাতাল থেকে ফোন বা WhatsApp-এ জানানোর পর। WhatsApp না খুললে সরাসরি কল করুন: 01857-031302।';
      }
    });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

/* Doctor directory: day filter, detail dialog, appointment preselect (Phase 04) */
(function () {
  'use strict';
  var chips = document.querySelectorAll('.day-chip');
  var cards = document.querySelectorAll('.doctor-card[data-days]');
  var result = document.getElementById('day-filter-result');
  var dayNames = { sun:'রবিবার', mon:'সোমবার', tue:'মঙ্গলবার', wed:'বুধবার', thu:'বৃহস্পতিবার', fri:'শুক্রবার', sat:'শনিবার' };
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var day = chip.getAttribute('data-day');
      chips.forEach(function (c) {
        c.classList.toggle('active', c === chip);
        c.setAttribute('aria-pressed', String(c === chip));
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = day === 'all' || (card.getAttribute('data-days') || '').split(' ').indexOf(day) !== -1;
        card.hidden = !match;
        if (match) shown++;
      });
      var emptyState = document.getElementById('doctor-empty');
      if (emptyState) emptyState.hidden = shown !== 0;
      if (result) {
        result.textContent = day === 'all'
          ? 'সব ' + shown + ' জন চিকিৎসক দেখানো হচ্ছে। যাঁদের সময় প্রকাশিত নেই, তাঁদের ক্ষেত্রে ফোনে নিশ্চিত করুন।'
          : dayNames[day] + ' প্রকাশিত সময় অনুযায়ী ' + shown + ' জন চিকিৎসক পাওয়া গেছে। সময় ফোনে নিশ্চিত করে নিন।';
      }
    });
  });

  document.querySelectorAll('[data-dialog]').forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.getAttribute('data-dialog'));
      if (!dialog) return;
      dialog._trigger = button;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });
  document.querySelectorAll('.doctor-dialog').forEach(function (dialog) {
    var close = dialog.querySelector('.dialog-close');
    if (close) close.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      if (dialog._trigger) dialog._trigger.focus();
    });
  });

  var doctorSelect = document.getElementById('doctor-select');
  document.querySelectorAll('[data-doctor]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (doctorSelect) doctorSelect.value = link.getAttribute('data-doctor');
      var openDialog = link.closest ? link.closest('dialog[open]') : null;
      if (openDialog) openDialog.close();
    });
  });
})();

/* Gallery lightbox + single-open FAQ (Phase 07) */
(function () {
  'use strict';
  var openers = Array.prototype.slice.call(document.querySelectorAll('.gallery-open'));
  var box = document.getElementById('gallery-lightbox');
  if (box && openers.length) {
    var img = document.getElementById('lightbox-img');
    var caption = document.getElementById('lightbox-caption');
    var counter = document.getElementById('lightbox-counter');
    var current = 0;
    var show = function (i) {
      current = (i + openers.length) % openers.length;
      var btn = openers[current];
      var thumb = btn.querySelector('img');
      img.src = btn.getAttribute('data-full');
      img.alt = thumb ? thumb.alt : '';
      var fig = btn.closest ? btn.closest('figure') : null;
      var cap = fig ? fig.querySelector('figcaption') : null;
      caption.textContent = cap ? cap.textContent : img.alt;
      counter.textContent = (current + 1) + ' / ' + openers.length;
    };
    openers.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        box._trigger = btn;
        show(i);
        if (typeof box.showModal === 'function') box.showModal();
        else box.setAttribute('open', '');
      });
    });
    document.getElementById('lightbox-prev').addEventListener('click', function () { show(current - 1); });
    document.getElementById('lightbox-next').addEventListener('click', function () { show(current + 1); });
    box.querySelector('.lightbox-close').addEventListener('click', function () { box.close(); });
    box.addEventListener('close', function () { if (box._trigger) box._trigger.focus(); });
    box.addEventListener('click', function (event) { if (event.target === box) box.close(); });
    box.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });
    var touchX = null;
    box.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) show(current + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  /* FAQ: opening one answer closes the others */
  var questions = document.querySelectorAll('.faq-question');
  questions.forEach(function (button) {
    button.addEventListener('click', function () {
      /* Runs after the accordion toggle above: only close others when this one just opened */
      if (button.getAttribute('aria-expanded') !== 'true') return;
      questions.forEach(function (other) {
        if (other === button) return;
        other.setAttribute('aria-expanded', 'false');
        var panel = document.getElementById(other.getAttribute('aria-controls'));
        if (panel) panel.hidden = true;
      });
    });
  });
})();

/* Back to top (Phase 08) */
(function () {
  'use strict';
  var btn = document.getElementById('back-to-top');
  if (!btn) return;
  var onScroll = function () { btn.hidden = window.scrollY < 600; };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* Premium Edition: reveal-on-scroll + message counter */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll(
    '.quick-card, .info-card, .doctor-card, .service-card, .gallery-item, .faq-item, .cta-card, .profile-grid'
  );
  if (!reduceMotion && 'IntersectionObserver' in window && targets.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  var message = document.getElementById('patient-message');
  var counter = document.getElementById('message-count');
  if (message && counter) {
    var updateCounter = function () {
      counter.textContent = 'সর্বোচ্চ ৩০০ অক্ষর। লেখা হয়েছে: ' +
        message.value.length.toLocaleString('bn-BD') + ' অক্ষর।';
    };
    message.addEventListener('input', updateCounter);
    updateCounter();
  }
})();

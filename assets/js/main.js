/* EduPath Academy - shared behaviour for every page */
(function () {
  'use strict';

  var ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 5.5V20.5"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor" stroke="none"/>',
    users: '<path d="M16 20v-1.5a4 4 0 00-4-4H7a4 4 0 00-4 4V20"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M17 4.2a3.5 3.5 0 010 6.6M21 20v-1.5a4 4 0 00-3-3.8"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.2 13.6L7 21l5-2.6L17 21l-1.2-7.4"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z" fill="currentColor" stroke="none"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18-2.5-2.6-2.5-15.4 0-18z"/>',
    code: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
    pen: '<path d="M12 19l7-7a2.5 2.5 0 00-3.5-3.5l-7 7L7 21z"/><path d="M4 4h5M4 8h3"/>',
    briefcase: '<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 012-2h2a2 2 0 012 2v1.5M3 12.5h18"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 005 5l1.5-2 4 1.5v3a2 2 0 01-2.2 2A16.5 16.5 0 014.5 5.7 2 2 0 016.5 3.5z"/>',
    pin: '<path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };

  function icon(name, cls) {
    var path = ICONS[name] || '';
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }

  var courses = window.EDUPATH_COURSES || [];

  function money(value) { return '$' + value; }
  function levelClass(level) { return 'level--' + String(level).toLowerCase(); }

  function courseCard(course) {
    var href = 'course.html?course=' + encodeURIComponent(course.id);
    return '' +
      '<article class="course-card reveal">' +
        '<div class="course-card__media">' +
          '<img src="' + course.image + '" alt="" width="1200" height="800" loading="lazy" decoding="async">' +
          '<span class="tag">' + course.subject + '</span>' +
          '<span class="level ' + levelClass(course.level) + '">' + course.level + '</span>' +
        '</div>' +
        '<div class="course-card__body">' +
          '<h3 class="course-card__title"><a href="' + href + '">' + course.title + '</a></h3>' +
          '<p class="course-card__desc">' + course.tagline + '</p>' +
          '<div class="course-card__meta">' +
            '<span>' + icon('clock') + course.duration + '</span>' +
            '<span>' + icon('book') + course.lessons + ' lessons</span>' +
          '</div>' +
          '<div class="course-card__foot">' +
            '<div class="price">' + money(course.price) + '<small>one-time</small></div>' +
            '<a class="btn btn--ghost btn--sm" href="' + href + '">View Details</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function getCourse(id) {
    for (var i = 0; i < courses.length; i++) {
      if (courses[i].id === id) return courses[i];
    }
    return null;
  }

  function initHeader() {
    var header = document.querySelector('.site-header');
    var toggle = document.querySelector('.nav-toggle');
    var mobileNav = document.querySelector('.mobile-nav');

    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-stuck', window.scrollY > 8);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!toggle || !mobileNav) return;

    var close = function () {
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
    };

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      mobileNav.classList.toggle('is-open', !open);
    });

    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) close();
    });
  }

  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });

    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  function renderFeatured() {
    var mount = document.querySelector('[data-featured]');
    if (!mount) return;
    var featured = courses.filter(function (c) { return c.featured; }).slice(0, 3);
    mount.innerHTML = featured.map(courseCard).join('');
  }

  function renderCoursesPage() {
    var mount = document.querySelector('[data-course-grid]');
    if (!mount) return;

    var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
    var counter = document.querySelector('[data-result-count]');
    var empty = document.querySelector('[data-empty-state]');
    var params = new URLSearchParams(window.location.search);
    var initial = params.get('subject') || 'all';

    function apply(filter) {
      var list = filter === 'all' ? courses : courses.filter(function (c) { return c.subjectSlug === filter; });
      mount.innerHTML = list.map(courseCard).join('');
      if (counter) {
        counter.textContent = list.length === 1
          ? 'Showing 1 of ' + courses.length + ' courses'
          : 'Showing ' + list.length + ' of ' + courses.length + ' courses';
      }
      if (empty) empty.hidden = list.length !== 0;
      chips.forEach(function (chip) {
        chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));
      });
      var fresh = mount.querySelectorAll('.reveal');
      for (var i = 0; i < fresh.length; i++) fresh[i].classList.add('is-visible');
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        apply(chip.dataset.filter);
        var url = new URL(window.location.href);
        if (chip.dataset.filter === 'all') url.searchParams.delete('subject');
        else url.searchParams.set('subject', chip.dataset.filter);
        window.history.replaceState({}, '', url);
      });
    });

    var valid = ['all'].concat(window.EDUPATH_SUBJECTS.map(function (s) { return s.slug; }));
    apply(valid.indexOf(initial) > -1 ? initial : 'all');
  }

  function renderCourseDetail() {
    var root = document.querySelector('[data-course-detail]');
    if (!root) return;

    var id = new URLSearchParams(window.location.search).get('course');
    var course = getCourse(id) || courses[0];

    document.title = course.title + ' | EduPath Academy';
    var crumb = document.querySelector('[data-course-crumb]');
    if (crumb) crumb.textContent = course.title;

    var related = courses.filter(function (c) { return c.id !== course.id; }).slice(0, 3);

    root.innerHTML = '' +
      '<div class="detail-main">' +
        '<h1>' + course.title + '</h1>' +
        '<div class="detail-meta">' +
          '<span>' + icon('award') + course.level + '</span>' +
          '<span>' + icon('clock') + course.duration + '</span>' +
          '<span>' + icon('book') + course.lessons + ' lessons</span>' +
          '<span>' + icon('star') + course.rating.toFixed(1) + ' (' + course.students.toLocaleString('en-US') + ' students)</span>' +
        '</div>' +
        '<div class="detail-hero"><img src="' + course.image + '" alt="' + course.title + ' course" width="1200" height="800"></div>' +
        '<div class="block">' +
          '<h2>About this course</h2>' +
          course.description.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
        '</div>' +
        '<div class="block">' +
          '<h2>What you will learn</h2>' +
          '<ul class="check-list">' + course.outcomes.map(function (o) {
            return '<li>' + icon('check') + '<span>' + o + '</span></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div class="block">' +
          '<h2>Course content</h2>' +
          '<ul class="curriculum">' + course.curriculum.map(function (m, i) {
            return '<li>' +
              '<span class="curriculum__num">' + (i + 1) + '</span>' +
              '<span class="curriculum__name">' + m.name + '</span>' +
              '<span class="curriculum__time">' + m.lessons + ' lessons &middot; ' + m.time + '</span>' +
            '</li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div class="block">' +
          '<h2>Your instructor</h2>' +
          '<div class="instructor-box">' +
            '<div class="avatar avatar--sm" aria-hidden="true">' + course.instructor.name.split(" ").map(function (w) { return w.charAt(0); }).join("") + '</div>' +
            '<div><strong>' + course.instructor.name + '</strong><em>' + course.instructor.role + '</em><p>' + course.instructor.bio + '</p></div>' +
          '</div>' +
        '</div>' +
        '<div class="block">' +
          '<h2>Requirements</h2>' +
          '<ul class="check-list">' + course.requirements.map(function (r) {
            return '<li>' + icon('check') + '<span>' + r + '</span></li>';
          }).join('') + '</ul>' +
        '</div>' +
      '</div>' +
      '<aside class="detail-aside">' +
        '<div class="enroll-card">' +
          '<div class="enroll-card__price"><strong>' + money(course.price) + '</strong>' + (course.oldPrice ? '<s>' + money(course.oldPrice) + '</s>' : '') + '</div>' +
          '<p class="enroll-card__note">One-time payment. Full access, no subscription.</p>' +
          '<button class="btn btn--primary btn--block" type="button" data-enroll>Enroll Now</button>' +
          '<div class="includes">' +
            '<h3>This course includes</h3>' +
            '<ul>' + course.includes.map(function (item) {
              return '<li>' + icon('check') + '<span>' + item + '</span></li>';
            }).join('') + '</ul>' +
          '</div>' +
          '<p class="enroll-help">Questions first? <a href="contact.html">Talk to an advisor</a></p>' +
        '</div>' +
      '</aside>';

    initEnrollModal(course);

    var relatedMount = document.querySelector('[data-related]');
    if (relatedMount) relatedMount.innerHTML = related.map(courseCard).join('');
  }

  function initEnrollModal(course) {
    var trigger = document.querySelector('[data-enroll]');
    var modal = document.querySelector('[data-modal]');
    if (!trigger || !modal) return;

    var panel = modal.querySelector('.modal__panel');
    var closeBtn = modal.querySelector('.modal__close');
    var lastFocus = null;

    var summary = modal.querySelector('[data-modal-course]');
    if (summary) {
      summary.innerHTML = '<img src="' + course.image + '" alt="" width="1200" height="800">' +
        '<div><strong>' + course.title + '</strong><span>' + course.level + ' &middot; ' + course.duration + ' &middot; ' + money(course.price) + '<span class="chip-inline">sample data</span></span></div>';
    }

    function open() {
      lastFocus = document.activeElement;
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');
      var first = panel.querySelector('input');
      if (first) window.setTimeout(function () { first.focus(); }, 60);
    }

    function close() {
      modal.classList.remove('is-open');
      document.body.classList.remove('modal-open');
      if (lastFocus) lastFocus.focus();
    }

    trigger.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });

    var form = modal.querySelector('form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(form)) return;
      var name = form.querySelector('[name="name"]').value.trim().split(' ')[0];
      var success = modal.querySelector('.form-success');
      form.hidden = true;
      var title = success.querySelector('[data-success-title]');
      if (title) title.textContent = 'This is a demo, ' + name + ' — nothing was sent.';
      success.classList.add('is-visible');
      var heading = success.querySelector('h3');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
    });
  }

  function setError(field, message) {
    var holder = field.closest('.field');
    if (!holder) return;
    var box = holder.querySelector('.field__error');
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (box) { box.textContent = message; box.classList.add('is-visible'); }
    } else {
      field.removeAttribute('aria-invalid');
      if (box) { box.textContent = ''; box.classList.remove('is-visible'); }
    }
  }

  function validateForm(form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('[data-validate]'));
    var firstInvalid = null;

    fields.forEach(function (field) {
      var value = field.value.trim();
      var message = '';

      if (field.hasAttribute('required') && !value) {
        message = 'This field is required.';
      } else if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        message = 'Enter a valid email address, for example name@example.com.';
      } else if (field.dataset.minlength && value.length < Number(field.dataset.minlength)) {
        message = 'Please write at least ' + field.dataset.minlength + ' characters.';
      }

      setError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function initForms() {
    var forms = document.querySelectorAll('form[data-form]');
    Array.prototype.forEach.call(forms, function (form) {
      var fields = form.querySelectorAll('[data-validate]');
      Array.prototype.forEach.call(fields, function (field) {
        field.addEventListener('input', function () {
          if (field.getAttribute('aria-invalid') === 'true') setError(field, '');
        });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm(form)) return;
        var success = form.parentNode.querySelector('.form-success');
        if (success) {
          form.hidden = true;
          success.classList.add('is-visible');
          var heading = success.querySelector('h3');
          if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
        }
      });
    });
  }

  function initYear() {
    var nodes = document.querySelectorAll('[data-year]');
    var year = new Date().getFullYear();
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = year;
  }

  function boot() {
    initHeader();
    renderFeatured();
    renderCoursesPage();
    renderCourseDetail();
    initForms();
    initReveal();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ---------------------------------------------------------------
   شريط التنبيه يبقى مثبتًا أثناء التمرير: نقيس ارتفاعه ليجلس
   الترويسة تحته مباشرة بدل أن تختفي أو تتغطى.
   --------------------------------------------------------------- */
(function () {
  function sync() {
    var b = document.querySelector('.demo-bar, .demo-ribbon');
    if (!b) return;
    document.documentElement.style.setProperty('--demo-h', b.offsetHeight + 'px');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync);
  else sync();
  window.addEventListener('load', sync);
  window.addEventListener('resize', sync);
})();

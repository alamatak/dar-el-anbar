/* دار العنبر — demo behaviour
   الموقع نموذج عرض: كل زرار تواصل أو شراء بيطلّع رسالة في وسط الشاشة،
   والزرار الوحيد اللي بيقفلها هو زرار "تمام". */

(function () {
  var modal = document.getElementById('demoModal');
  var closeBtn = document.getElementById('demoClose');

  function openModal() {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest ? e.target.closest('[data-demo]') : null;
    if (trigger) {
      e.preventDefault();
      openModal();
      return;
    }
    if (closeBtn && (e.target === closeBtn || closeBtn.contains(e.target))) {
      e.preventDefault();
      closeModal();
    }
  });

  /* مفيش قفل بالخلفية ولا بمفتاح Esc — الزرار بس */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      e.preventDefault();
    }
  });

  /* فورم التواصل ميبعتش أي حاجة */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      openModal();
    });
  }

  /* فلتر المتجر */
  var chips = document.querySelectorAll('[data-filter]');
  if (chips.length) {
    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener('click', function () {
        Array.prototype.forEach.call(chips, function (c) { c.classList.remove('is-active'); });
        chip.classList.add('is-active');
        var f = chip.getAttribute('data-filter');
        Array.prototype.forEach.call(document.querySelectorAll('[data-cat]'), function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(/\s+/);
          var show = f === 'all' || cats.indexOf(f) !== -1;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }
})();

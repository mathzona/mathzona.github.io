// Падащите менюта в навигацията: отворено е само едно; затварят се при щракване извън тях и с Esc.
(function () {
  var dd = document.querySelectorAll('.lnav details, .nav-dd');
  if (!dd.length) return;
  dd.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) dd.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
  document.addEventListener('click', function (e) {
    dd.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') dd.forEach(function (d) {
      if (d.open) { d.open = false; d.querySelector('summary').focus(); }
    });
  });
})();

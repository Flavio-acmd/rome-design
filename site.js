(function () {
  var WA = '51924032686';

  // Menú móvil
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav-links');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Formulario de contacto -> WhatsApp
  var cf = document.getElementById('contact-form');
  if (cf) {
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return (cf.elements[n].value || '').trim(); };
      var msg = 'Hola Rome Design, soy ' + v('nombre') + '.\n' +
        'Me interesa: ' + v('servicio') + '.\n' +
        (v('detalle') ? 'Detalle: ' + v('detalle') + '\n' : '') +
        '(Mensaje enviado desde la web)';
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }

  // Filtros de anuncios
  var filters = document.querySelectorAll('.filters button');
  if (filters.length) {
    var items = document.querySelectorAll('.ann[data-tipo]');
    filters.forEach(function (b) {
      b.addEventListener('click', function () {
        filters.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        var t = b.dataset.filtro;
        items.forEach(function (it) { it.hidden = !(t === 'todos' || it.dataset.tipo === t); });
      });
    });
  }

  // Libro de reclamaciones -> WhatsApp / imprimir
  var cl = document.getElementById('claim-form');
  if (cl) {
    var build = function () {
      var f = cl.elements, g = function (n) { return (f[n].value || '').trim(); };
      var tipo = cl.querySelector('input[name="tipo"]:checked');
      var bien = cl.querySelector('input[name="bien"]:checked');
      var d = new Date();
      return 'HOJA DE RECLAMACIÓN - Mueblería Rome Design\n' +
        'Fecha: ' + d.toLocaleDateString('es-PE') + '\n\n' +
        '1. CONSUMIDOR\nNombre: ' + g('nombre') + '\nDNI/CE: ' + g('doc') + '\nTeléfono: ' + g('tel') + '\nCorreo: ' + g('correo') + '\nDomicilio: ' + g('dir') + '\n\n' +
        '2. BIEN O SERVICIO\nTipo: ' + (bien ? bien.value : '') + '\nDescripción: ' + g('desc') + '\nMonto reclamado (S/): ' + g('monto') + '\n\n' +
        '3. DETALLE\nTipo: ' + (tipo ? tipo.value : '') + '\nDetalle: ' + g('detalle') + '\nPedido del consumidor: ' + g('pedido');
    };
    cl.addEventListener('submit', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(build()), '_blank', 'noopener');
    });
    var pr = document.getElementById('claim-print');
    if (pr) pr.addEventListener('click', function () { window.print(); });
  }
})();

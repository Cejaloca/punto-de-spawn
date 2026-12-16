// ═══════════════════════════════════════════════════════════════════
// OFERTAS — Render de ofertas de afiliados + tracking de clicks (GA4)
// Usa las clases .game-deals-grid / .game-deal-card ya existentes en style.css
// ═══════════════════════════════════════════════════════════════════

(function () {
  'use strict';

  var STORE_LABELS = {
    mercadolibre: 'Mercado Libre',
    amazon: 'Amazon',
    steam: 'Steam',
    epic: 'Epic Games'
  };

  var CAT_LABELS = {
    perifericos: 'Periféricos',
    componentes: 'Componentes',
    consolas: 'Joysticks y consolas',
    monitores: 'Monitores',
    sillas: 'Sillas',
    otros: 'Otros'
  };

  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s == null ? '' : String(s);
    return d.innerHTML;
  }

  // Tracking: cada click en una oferta dispara un evento GA4.
  // Después lo ves en GA4 → Informes → Eventos → affiliate_click
  // (y se puede sumar como tab al admin dashboard).
  window.trackDealClick = function (id, titulo, tienda) {
    if (typeof gtag === 'function') {
      gtag('event', 'affiliate_click', {
        deal_id: id,
        deal_title: titulo,
        store: tienda,
        page: window.location.pathname
      });
    }
  };

  var PERFIL_CLASS = {
    'Precio/calidad': 'perfil-valor',
    'Para arrancar': 'perfil-arranque',
    'Oferta': 'perfil-oferta',
    'Upgrade': 'perfil-upgrade',
    'Joya escondida': 'perfil-joya'
  };

  function renderDealCard(o) {
    var storeLabel = STORE_LABELS[o.tienda] || o.tienda;
    var catLabel = CAT_LABELS[o.categoria] || '';

    var price = '';
    if (o.precio) {
      price += '<span class="shop-price">' + esc(o.precio) + '</span>';
      if (o.precioAnterior) price += '<span class="shop-price-old">' + esc(o.precioAnterior) + '</span>';
      if (o.descuento) price += '<span class="shop-off">' + esc(o.descuento) + '</span>';
    } else {
      price += '<span class="shop-price-note">Precio y cuotas en la tienda</span>';
    }

    var specs = (o.specs || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var rating = o.rating
      ? '<span class="shop-rating" title="Opiniones en ' + esc(storeLabel) + '">★ ' + esc(o.rating) +
        (o.opiniones ? ' <small>(' + esc(o.opiniones) + ')</small>' : '') + '</span>'
      : '';
    var perfil = o.perfil
      ? '<span class="shop-perfil ' + (PERFIL_CLASS[o.perfil] || '') + '">' + esc(o.perfil) + '</span>'
      : '';

    return (
      '<a class="shop-card' + (o.destacada ? ' shop-card--top' : '') + '" data-cat="' + esc(o.categoria) + '"' +
        ' href="' + esc(o.url) + '" target="_blank" rel="noopener sponsored"' +
        ' onclick="trackDealClick(\'' + esc(o.id) + '\',\'' + esc(o.titulo).replace(/'/g, "\\'") + '\',\'' + esc(o.tienda) + '\')">' +
        '<div class="shop-img">' + perfil +
          '<img src="' + esc(o.imagen) + '" alt="' + esc(o.titulo) + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">' +
        '</div>' +
        '<div class="shop-body">' +
          '<div class="shop-meta"><span class="shop-cat">' + esc(catLabel) + '</span>' + rating + '</div>' +
          '<h3 class="shop-title">' + esc(o.titulo) + '</h3>' +
          (specs ? '<ul class="shop-specs">' + specs + '</ul>' : '') +
          '<p class="shop-why"><strong>Por qué:</strong> ' + esc(o.descripcion) + '</p>' +
          '<div class="shop-pricing">' + price + '</div>' +
          '<span class="btn-affiliate shop-btn">Ver en ' + esc(storeLabel) + ' →</span>' +
        '</div>' +
      '</a>'
    );
  }

  function initDealsSection() {
    var container = document.getElementById('deals-container');
    if (!container) return;

    if (typeof OFERTAS === 'undefined') {
      container.innerHTML = '';
      return;
    }

    var activas = OFERTAS.filter(function (o) { return o.activa; });

    // Destacadas primero, después por fecha (más nuevas arriba)
    activas.sort(function (a, b) {
      if (a.destacada !== b.destacada) return a.destacada ? -1 : 1;
      return (b.fechaAgregada || '').localeCompare(a.fechaAgregada || '');
    });

    var section = document.getElementById('deals-section');

    if (activas.length === 0) {
      // Sin ofertas activas: se oculta la sección entera, sin placeholder feo
      if (section) section.style.display = 'none';
      return;
    }

    if (section) section.style.display = '';
    container.innerHTML = activas.map(renderDealCard).join('');
    initShopFilters(container);

    // Contador y fecha de actualización
    var count = document.getElementById('deals-count');
    if (count) {
      var fechas = activas.map(function (o) { return o.fechaAgregada || ''; }).sort();
      var ultima = (typeof PRECIOS_REVISADOS !== 'undefined' && PRECIOS_REVISADOS) || fechas[fechas.length - 1];
      count.textContent = activas.length + (activas.length === 1 ? ' producto recomendado' : ' productos recomendados') +
        (ultima ? ' · precios revisados el ' + formatFecha(ultima) : '');
    }
  }

  // Filtros por categoría del Setup Spawn (botones con data-shop-cat)
  function initShopFilters(container) {
    var bar = document.getElementById('shop-filters');
    if (!bar) return;
    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-shop-cat]');
      if (!btn) return;
      var cat = btn.getAttribute('data-shop-cat');
      Array.prototype.forEach.call(bar.querySelectorAll('[data-shop-cat]'), function (b) {
        b.classList.toggle('active', b === btn);
      });
      Array.prototype.forEach.call(container.querySelectorAll('.shop-card'), function (c) {
        c.style.display = (!cat || c.getAttribute('data-cat') === cat) ? '' : 'none';
      });
    });
  }

  function formatFecha(iso) {
    var meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    var p = iso.split('-');
    if (p.length !== 3) return iso;
    return parseInt(p[2], 10) + ' de ' + (meses[parseInt(p[1], 10) - 1] || p[1]);
  }

  // Bloques dentro de notas y guías: <div class="deals-inline game-deals-grid" data-ofertas="id1,id2"></div>
  // Muestra esas ofertas (aunque estén con activa: false en la página de Ofertas).
  function initInlineDeals() {
    if (typeof OFERTAS === 'undefined') return;
    var blocks = document.querySelectorAll('.deals-inline[data-ofertas]');
    Array.prototype.forEach.call(blocks, function (el) {
      var ids = el.getAttribute('data-ofertas').split(',').map(function (x) { return x.trim(); });
      var items = ids.map(function (id) {
        return OFERTAS.filter(function (o) { return o.id === id; })[0];
      }).filter(Boolean);
      if (items.length === 0) { el.style.display = 'none'; return; }
      el.innerHTML = items.map(renderDealCard).join('');
    });
  }

  function init() {
    initDealsSection();
    initInlineDeals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

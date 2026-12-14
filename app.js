/* Sorbo — language toggle, pinned menu, booking form and scroll motion. */
(function () {
  'use strict';

  var html = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motion = !reduce && !!window.gsap && !!window.ScrollTrigger;
  if (!motion) html.classList.add('no-motion', 'no-intro');
  if (motion) gsap.registerPlugin(ScrollTrigger);

  /* ───────── Spanish ───────── */
  var ES = {
    'skip': 'Ir al contenido',
    'nav.pop': 'Pop-ups', 'nav.menu': 'Menú', 'nav.private': 'Eventos privados', 'nav.book': 'Resérvanos', 'nav.open': 'Abrir menú',
    'hero.h': 'Matcha batido al momento, en un patio distinto de San Antonio <em>casi todos los sábados.</em>',
    'hero.p': 'Sorbo es un pop-up: una mesa, un tazón, un batidor. Nos instalamos una mañana, servimos hasta que se acaba y nos vamos a otro lado.',
    'hero.cta': 'Ver las fechas', 'hero.cta2': 'Llévanos a tu evento',
    'next.l': 'Próximo pop-up',
    'pop.h': 'Dónde estaremos.',
    'pop.p': 'Casi todos los sábados, de 9 a 1, hasta que se acabe el matcha. Llegas y pides, sin reservar. Si el clima cambia, avisamos esa misma mañana.',
    'pop.more': '¿Quieres que vayamos a tu evento? <a class="text-link" href="#book">Pide un pop-up privado</a>',
    'strip.h': 'Síguenos en Instagram',
    'menu.h': 'Lo que servimos', 'menu.p': 'Tres bebidas y una cosa para ponerles encima. Leche de avena, almendra o entera.',
    'f0': 'Vainilla', 'f1': 'Fresa', 'f2': 'Clásico', 'f3': '+ Crema rosa',
    'menu.note': 'Tarjeta, Apple Pay o efectivo. Con hielo, o caliente si lo pides.',
    'pv.h': 'O llevamos la mesa <em>hasta donde estés.</em>',
    'pv.p': 'Baby showers, cumpleaños, inauguraciones, oficinas. Llevamos la mesa, el mantel de lino, las flores y a alguien a quien de verdad le gusta batir matcha, y dejamos tu cocina como la encontramos.',
    'pv.inc': 'Siempre incluido',
    'inc1': 'Matcha ceremonial de Uji', 'inc2': 'Dos jarabes hechos esa semana', 'inc3': 'La crema rosa', 'inc4': 'Tres tipos de leche y hielo', 'inc5': 'Vasos, popotes y servilletas', 'inc6': 'Montaje y limpieza',
    'p1.n': 'La mesa chica', 'p1.sub': 'Un vaso a la vez', 'p1.p': 'Cada vaso se bate frente a quien se lo va a tomar. Son como tres minutos, y la gente suele quedarse a platicar.', 'p1.guests': 'Hasta 15',
    'p2.n': 'La mesa larga', 'p2.sub': 'Tandas pequeñas, fila constante', 'p2.p': 'Batimos en tandas pequeñas y la fila avanza, como un minuto por vaso. Para inauguraciones, oficinas y cumpleaños grandes.', 'p2.guests': 'Hasta 30',
    'plan.guests': 'Invitados', 'plan.time': 'Tiempo', 'plan.hours': '2 horas', 'plan.from': 'Desde',
    'add.h': 'Si quieres más', 'add1': 'Una hora extra', 'add2': 'Diez invitados más', 'add3': 'Tu nombre o la fecha en los vasos',
    'bar.travel': 'Llegamos hasta unas 30 millas del centro de San Antonio. Más lejos también, con un cargo por traslado.',
    'quote.def': '<b>sorbo</b> &nbsp;Lo que se bebe de una sola vez.',
    'quote': 'Cada vaso tarda como tres minutos. Quédate a platicar mientras lo batimos.',
    'ab.h': 'Hola, soy Inés.',
    'ab.p1': 'Mi primera barra de matcha fue el baby shower de mi hermana: una mesa plegable, un tazón de segunda mano y un batidor que no sabía agarrar. Me tardaba cuatro minutos por vaso. Nadie se salió de la fila.',
    'ab.p2': 'Doscientos pop-ups después tengo una mesa mejor, tres tazones a los que les agarré cariño y un banquito plegable que ha ido a todos.',
    'ab.p3': 'Sigue siendo la misma idea: una mesa, un batidor y unos minutos en los que nadie tiene prisa.',
    'faq.h': 'Preguntas',
    'q1': '¿Hay que reservar en un pop-up público?', 'a1': 'No. Llegas y pides. Cada vaso tarda como tres minutos y la fila avanza más rápido de lo que parece.',
    'q2': '¿Cómo se paga?', 'a2': 'Con tarjeta, Apple Pay o efectivo. Los vasos cuestan de $6 a $8, y la crema rosa son $1.50 más.',
    'q3': '¿Hasta dónde llega un pop-up privado?', 'a3': 'A cualquier lugar a unas 30 millas del centro de San Antonio. Más lejos casi siempre se puede, con un cargo por traslado.',
    'q4': '¿A cuántas personas pueden atender?', 'a4': 'La mesa chica va mejor con 15 o menos. La larga alcanza para 30, y podemos sumar de diez en diez hasta unas 60.',
    'q5': '¿Qué necesitan de nosotros?', 'a5': 'Un espacio plano de unos dos metros y un enchufe cerca. Sombra, si es afuera. Nosotras llevamos lo demás.',
    'q6': '¿Cuándo me contestan?', 'a6': 'En máximo dos días. Casi siempre esa misma tarde.',
    'bk.h': 'Pide un pop-up.', 'bk.p': 'Cuéntanos de tu evento. Te contestamos en máximo dos días.',
    'fm.name': 'Tu nombre', 'fm.contact': 'Correo o teléfono', 'fm.date': 'La fecha que tienes en mente', 'fm.guests': 'Como cuántas personas', 'fm.place': 'Dónde es', 'fm.notes': 'Algo más',
    'send': 'Enviar', 'err': 'Escribe tu nombre y cómo contactarte.',
    'done.p': 'Este es un sitio de muestra, así que no se envió nada. En uno real, esto es lo que le llegaría a Inés:', 'again': 'Empezar de nuevo',
    'ft.line': 'El último sorbo.', 'ft.say': 'Escríbenos', 'ft.when': 'Cuándo', 'ft.pop': 'Pop-ups: casi todos los sábados, de 9 a 1', 'ft.priv': 'Eventos privados: de viernes a domingo',
    'ft.legal': 'Sitio de muestra creado por GottsDesigns. Sorbo, Inés Marín y todos los lugares que aparecen aquí son inventados. Las fotos son solo de presentación.',
    'alt.barpour': 'Matcha cayendo de un tazón blanco a una fila de vasos con hielo',
    'alt.strawberry': 'Leche cayendo sobre puré de fresa en un vaso',
    'alt.table': 'Amigas brindando con matcha sobre una mesa larga de brunch',
    'alt.whisking': 'Un batidor de bambú trabajando el matcha en un tazón',
    'alt.setting': 'Una mesa con tazones rosas y batidores de bambú',
    'alt.cheers': 'Manos brindando con vasos de matcha y popotes de papel',
    'alt.pinkribbed': 'Crema rosa cayendo en un vaso acanalado',
    'alt.ribbed': 'Una mano con anillos dorados sosteniendo un vaso alto de matcha',
    'alt.pour': 'Matcha cayendo en un vaso de leche fría y formando remolinos',
    'alt.pourtall': 'Matcha cayendo de un tazón a un vaso',
    'alt.dv': 'Un vaso alto de latte de matcha con hielo sobre leche de vainilla, con luz fuerte de sol',
    'alt.df': 'Matcha cayendo de un tazón verde a un vaso de leche con fresas',
    'alt.dc': 'Matcha cayendo de un tazón sobre hielo en un vaso alto de leche',
    'alt.dp': 'Un vaso alto con crema rosa arriba, una capa de matcha y leche, y una fresa liofilizada encima',
    'alt.ines': 'Una mujer tomando matcha con hielo con un popote de vidrio en un vaso acanalado'
  };

  var UI = {
    en: {
      title: 'Sorbo — matcha pop-ups in San Antonio',
      desc: 'A matcha pop-up that moves around San Antonio, Texas. Walk-up Saturdays and private events.',
      venues: [['Casa Olmo courtyard', 'Southtown'], ['Patio Limonada', 'Alamo Heights'], ['Estudio Loma, front steps', 'Dignowity Hill'], ['The Fig Street lot', 'Tobin Hill']],
      time: '9 am to 1 pm', next: 'Next up', thanks: 'Thanks, '
    },
    es: {
      title: 'Sorbo — pop-ups de matcha en San Antonio',
      desc: 'Un pop-up de matcha que anda por San Antonio, Texas. Los sábados sin reservar y eventos privados.',
      venues: [['Patio de Casa Olmo', 'Southtown'], ['Patio Limonada', 'Alamo Heights'], ['Estudio Loma, en la entrada', 'Dignowity Hill'], ['El lote de Fig Street', 'Tobin Hill']],
      time: '9 a 1', next: 'Sigue', thanks: 'Gracias, '
    }
  };

  var FLAVORS = [
    { bg: '#f2e5c4', fg: '#26331c',
      en: { desc: 'Vanilla bean syrup we cook ourselves, cold milk, and matcha poured over the top. The one people order twice.', at: [27, 48, 74], calls: ['Whisked foam', 'Matcha, whisked to order', 'Milk and vanilla bean syrup'] },
      es: { desc: 'Jarabe de vaina de vainilla hecho en casa, leche fría y el matcha encima. La que la gente pide dos veces.', calls: ['Espuma batida', 'Matcha recién batido', 'Leche con jarabe de vainilla'] } },
    { bg: '#efc6bf', fg: '#26331c',
      en: { desc: 'Strawberries cooked down until they’re nearly jam, then milk, then the matcha, poured slowly so the layers hold.', at: [20, 58, 82], calls: ['Matcha, whisked to order', 'Poured over cold milk', 'Cooked strawberries'] },
      es: { desc: 'Fresas cocidas hasta que casi son mermelada, luego leche y al final el matcha, despacito para que no se mezclen.', calls: ['Matcha recién batido', 'Sobre leche fría', 'Fresas cocidas'] } },
    { bg: '#bac884', fg: '#222d18',
      en: { desc: 'Matcha and milk, no syrup. If you like the taste of the tea, start here.', at: [14, 50, 78], calls: ['Matcha, whisked to order', 'Swirling into the milk', 'Cold milk. That’s it.'] },
      es: { desc: 'Matcha y leche, sin jarabe. Si te gusta el sabor del té, empieza por aquí.', calls: ['Matcha recién batido', 'Girando en la leche', 'Leche fría y ya'] } },
    { bg: '#2c3a20', fg: '#f4f0e4',
      en: { desc: 'A cold, lightly salted strawberry cream spooned over any of the three. It comes with both bars.', at: [22, 58, 88], calls: ['Pink cream', 'Matcha, whisked to order', 'Cold milk underneath'] },
      es: { desc: 'Una crema de fresa fría, con una pizca de sal, encima de cualquiera de las tres. Viene incluida en las dos barras.', calls: ['Crema rosa', 'Matcha recién batido', 'Leche fría abajo'] } }
  ];

  /* capture the English that is already in the page */
  var EN = {};
  var ATTRS = [['data-t-alt', 'alt'], ['data-t-aria', 'aria-label'], ['data-t-ph', 'placeholder']];
  $$('[data-t]').forEach(function (el) { EN[el.getAttribute('data-t')] = el.innerHTML; });
  ATTRS.forEach(function (a) { $$('[' + a[0] + ']').forEach(function (el) { EN[el.getAttribute(a[0])] = el.getAttribute(a[1]); }); });

  var lang = 'en';
  try { if (localStorage.getItem('sorbo-lang') === 'es') lang = 'es'; } catch (e) {}

  /* ───────── pop-up dates: the next Saturdays, so the list never goes stale ───────── */
  function upcoming(n) {
    var d = new Date(), out = [];
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
    while (out.length < n) {
      var wk = Math.floor(d.getTime() / 604800000);
      out.push({ date: new Date(d), venue: wk % 4 });
      d.setDate(d.getDate() + 7);
    }
    return out;
  }
  var POPS = upcoming(4);
  function fmt(date, opts) { return new Intl.DateTimeFormat(lang === 'es' ? 'es-US' : 'en-US', opts).format(date); }

  function renderDates() {
    var u = UI[lang];
    $('#dates').innerHTML = POPS.map(function (c, i) {
      var v = u.venues[c.venue];
      return '<li><div class="date-num">' + c.date.getDate() + '<small>' + esc(fmt(c.date, { month: 'short' })) + '</small></div>' +
        '<div class="date-place">' + (i === 0 ? '<p class="nxt">' + esc(u.next) + '</p>' : '') + '<b>' + esc(v[0]) + '</b><span>' + esc(v[1]) + '</span></div>' +
        '<p class="date-time">' + esc(u.time) + '</p></li>';
    }).join('');
    var n = POPS[0], nv = u.venues[n.venue];
    $('#nextDate').textContent = fmt(n.date, { weekday: 'long', month: 'long', day: 'numeric' });
    $('#nextPlace').textContent = nv[0] + ', ' + nv[1];
  }

  /* ───────── menu ───────── */
  var menu = $('.menu'), stage = $('.menu-stage'), nav = $('.nav'), flavor = 0;
  var wide = window.matchMedia('(min-width: 701px)');
  /* on wide screens the menu is a tall section whose stage stays put (CSS sticky); scrolling picks the flavour */
  function held() { return motion && wide.matches; }
  function menuScroll() {
    if (!held()) return;
    var r = menu.getBoundingClientRect(), range = menu.offsetHeight - stage.offsetHeight;
    if (range <= 0 || r.top > window.innerHeight || r.bottom < 0) return;
    var i = Math.min(3, Math.floor(Math.max(0, Math.min(1, -r.top / range)) * 4));
    if (i !== flavor) setFlavor(i);
  }
  function setFlavor(i) {
    flavor = i;
    var f = FLAVORS[i], t = f[lang];
    menu.style.setProperty('--bg', f.bg);
    menu.style.setProperty('--fg', f.fg);
    $$('.glass img').forEach(function (img, k) { img.classList.toggle('is-on', k === i); });
    $$('.flavors button').forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    $('.flavor-desc').textContent = t.desc;
    $$('.calls li').forEach(function (li, k) { li.style.setProperty('--at', f.en.at[k] + '%'); $('span', li).textContent = t.calls[k]; });
    paintNav();
  }
  $$('.flavors button').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = +b.getAttribute('data-flavor');
      if (held()) window.scrollTo({ top: menu.getBoundingClientRect().top + window.scrollY + (i + .5) / 4 * (menu.offsetHeight - stage.offsetHeight), behavior: 'smooth' });
      else setFlavor(i);
    });
  });

  /* ───────── nav ───────── */
  function paintNav() {
    var r = menu.getBoundingClientRect();
    var over = r.top <= 20 && r.bottom >= 76 && !document.body.classList.contains('nav-open');
    nav.classList.toggle('on-menu', over);
    if (over) { nav.style.setProperty('--nav-bg', FLAVORS[flavor].bg); nav.style.setProperty('--nav-fg', FLAVORS[flavor].fg); }
    nav.classList.toggle('is-solid', window.scrollY > 8);
  }
  function onScroll() { menuScroll(); paintNav(); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  var burger = $('.burger');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    html.style.overflow = open ? 'hidden' : '';
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    paintNav();
  }
  burger.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
  window.matchMedia('(min-width: 1021px)').addEventListener('change', function (m) { if (m.matches) setNav(false); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1), el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setNav(false);
    var y = 0;
    if (id !== 'top') {
      y = el.getBoundingClientRect().top + window.scrollY;
      if (id === 'private' || id === 'about') y += parseFloat(getComputedStyle(el).paddingTop) - 100;
      if (id === 'main') y -= 80;
    }
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    if (id === 'main' || id === 'book') { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  });

  /* ───────── booking form ───────── */
  var form = $('#form'), done = $('#done');
  function update() {}
  form.addEventListener('input', function (e) {
    if (e.target.classList.contains('invalid') && e.target.value.trim()) e.target.classList.remove('invalid');
    if (!$('.invalid', form)) $('.form-error').hidden = true;
  });
  form.addEventListener('change', update);

  /* the confirmation repeats what was typed, always as plain text */
  function note() {
    var lines = [];
    $$('.fields label', form).forEach(function (l) {
      var input = $('input, textarea', l), v = input.value.trim();
      if (l.hidden || !v) return;
      if (input.type === 'date') v = fmt(new Date(v + 'T12:00'), { month: 'long', day: 'numeric' });
      lines.push($('span', l).textContent + ': ' + v);
    });
    return lines.join('\n');
  }
  function renderDone() {
    $('#doneHi').textContent = UI[lang].thanks + form.elements.name.value.trim() + '.';
    $('#doneNote').textContent = note();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [form.elements.name, form.elements.contact].filter(function (el) {
      var empty = !el.value.trim();
      el.classList.toggle('invalid', empty);
      el.setAttribute('aria-invalid', empty ? 'true' : 'false');
      return empty;
    });
    $('.form-error').hidden = !bad.length;
    if (bad.length) { bad[0].focus(); return; }
    renderDone();
    form.hidden = true; done.hidden = false;
    done.focus({ preventScroll: true });
    window.scrollTo({ top: $('#book').getBoundingClientRect().top + window.scrollY, behavior: reduce ? 'auto' : 'smooth' });
    if (motion) ScrollTrigger.refresh();
  });
  $('#again').addEventListener('click', function () {
    form.reset(); done.hidden = true; form.hidden = false; update();
    if (motion) ScrollTrigger.refresh();
  });
  var iso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $$('input[type="date"]', form).forEach(function (d) { d.min = iso; });
  $$('details').forEach(function (d) { d.addEventListener('toggle', function () { if (motion) ScrollTrigger.refresh(); }); });

  /* ───────── the one-sip line, word by word ───────── */
  var words = $('[data-words]'), wordTween = null;
  function splitWords() {
    if (!motion) return;
    if (wordTween) { wordTween.scrollTrigger.kill(); wordTween.kill(); }
    words.innerHTML = words.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + esc(w) + '</span>'; }).join(' ');
    wordTween = gsap.fromTo($$('.w', words), { opacity: .13 }, { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: words, start: 'top 85%', end: 'bottom 55%', scrub: true } });
  }

  /* ───────── language ───────── */
  function apply(next) {
    lang = next;
    var dict = lang === 'es' ? ES : EN;
    html.lang = lang;
    $$('[data-t]').forEach(function (el) { var v = dict[el.getAttribute('data-t')]; if (v != null) el.innerHTML = v; });
    ATTRS.forEach(function (a) { $$('[' + a[0] + ']').forEach(function (el) { var v = dict[el.getAttribute(a[0])]; if (v != null) el.setAttribute(a[1], v); }); });
    document.title = UI[lang].title;
    $('meta[name="description"]').content = UI[lang].desc;
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
    renderDates();
    setFlavor(flavor);
    update();
    splitWords();
    if (!done.hidden) renderDone();
    try { localStorage.setItem('sorbo-lang', lang); } catch (e) {}
    if (motion) ScrollTrigger.refresh();
  }
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); }); });
  window.SORBO = { missing: function () { return Object.keys(EN).filter(function (k) { return ES[k] == null; }); } };

  /* ───────── motion ───────── */
  if (motion) {
    var mm = gsap.matchMedia();
    mm.add('(min-width: 701px)', function () {
      var track = $('.strip-track');
      gsap.fromTo(track, { x: 0 }, {
        x: function () { return -Math.max(0, track.scrollWidth - html.clientWidth); }, ease: 'none',
        scrollTrigger: { trigger: '.strip', start: 'top 80%', end: 'bottom 20%', scrub: .8, invalidateOnRefresh: true }
      });
      $$('.reel img').forEach(function (img) {
        var k = parseFloat(img.getAttribute('data-drift')) || 0;
        gsap.fromTo(img, { yPercent: -k, scale: 1.12 }, { yPercent: k, scale: 1.12, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      $$('.bar-photo img, .about-photo img').forEach(function (img) {
        gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });

    /* fade sections in as they appear; an observer still works after a jump from a menu link */
    /* only headings and large photos, so it stays calm */
    var reveal = $$('h2.rv, figure.rv');
    gsap.set(reveal, { autoAlpha: 0, y: 16 });
    var seen = new IntersectionObserver(function (entries) {
      var els = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { seen.unobserve(e.target); return e.target; });
      if (els.length) gsap.to(els, { autoAlpha: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .09, overwrite: true });
    }, { rootMargin: '0px 0px -6% 0px' });
    reveal.forEach(function (el) { seen.observe(el); });
  }

  /* ───────── opener: the cup fills, then the wordmark ───────── */
  function intro() {
    var opener = $('.opener');
    if (!opener) return;
    if (!motion || html.classList.contains('no-intro') || window.scrollY > 20) { opener.remove(); return; }
    var cup = $('.opener-cup'), foam = $('.foam', cup);
    var tl = gsap.timeline({ onComplete: function () { opener.remove(); ScrollTrigger.refresh(); } });
    tl.from(cup, { scale: .85, autoAlpha: 0, duration: .4, ease: 'power2.out' })
      .fromTo(foam, { scale: 0, rotation: -260 }, { scale: 1, rotation: 0, duration: 1.1, ease: 'power2.inOut' }, .12)
      .to(cup, { scale: 1.08, autoAlpha: 0, duration: .35, ease: 'power2.in' }, '+=.1')
      .fromTo('.opener-word', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out' })
      .to(opener, { yPercent: -100, duration: .7, ease: 'power3.inOut' }, '+=.25');
    opener.addEventListener('click', function () { tl.progress(1); });
  }

  apply(lang);
  onScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (motion) ScrollTrigger.refresh(); });

  var imgs = $$('.opener img');
  var ready = Promise.all(imgs.map(function (i) { return i.decode ? i.decode().catch(function () {}) : null; }));
  Promise.race([ready, new Promise(function (r) { setTimeout(r, 1400); })]).then(intro);
  window.addEventListener('load', function () { if (motion) ScrollTrigger.refresh(); });
})();

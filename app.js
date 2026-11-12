/* Contadores Asociados — comportamiento de la landing (sin librerías). */
(function () {
  'use strict';

  // ====== DATOS DE CONTACTO: cambiá acá y se actualiza en toda la página ======
  var CONTACTO = {
    whatsapp: '595985486348',
    mail: 'consultas@contadoresasociados.com.py' // PENDIENTE de confirmar con el cliente
  };
  // ============================================================================

  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var enlaceWa = function (texto) { return 'https://wa.me/' + CONTACTO.whatsapp + '?text=' + encodeURIComponent(texto); };

  // ---------- Mail en un solo lugar ----------
  $$('[data-mail]').forEach(function (a) {
    a.textContent = CONTACTO.mail;
    a.href = 'mailto:' + CONTACTO.mail;
  });
  var ld = $('#datos-estudio');
  if (ld) {
    try {
      var datos = JSON.parse(ld.textContent);
      datos.email = CONTACTO.mail;
      ld.textContent = JSON.stringify(datos);
    } catch (e) { /* si falla, queda el JSON-LD sin mail */ }
  }

  // ---------- Servicios: link a WhatsApp y opciones del formulario ----------
  var campoServicio = $('#campo-servicio');
  $$('.servicio').forEach(function (tarjeta) {
    var nombre = $('h3', tarjeta).textContent.trim();
    tarjeta.href = enlaceWa('Hola, quisiera consultar por: ' + nombre);
    tarjeta.target = '_blank';
    tarjeta.rel = 'noopener';
    if (campoServicio) campoServicio.add(new Option(nombre, nombre));
  });
  if (campoServicio) campoServicio.add(new Option('Todavía no sé', 'Todavía no sé'));

  // ---------- Ver todos los servicios ----------
  var verTodos = $('#ver-todos');
  var extra = $('#servicios-extra');
  if (verTodos && extra) {
    verTodos.addEventListener('click', function () {
      var abierto = extra.classList.toggle('abierto');
      verTodos.setAttribute('aria-expanded', abierto);
      $('span', verTodos).textContent = abierto ? 'Ver menos servicios' : 'Ver todos los servicios';
      if (abierto) {
        setTimeout(function () {
          extra.scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'center' });
        }, 250);
      }
    });
  }

  // ---------- Menú hamburguesa ----------
  var hamburguesa = $('#hamburguesa');
  var panel = $('#panel');
  var cerrarMenu = function () {
    panel.hidden = true;
    hamburguesa.setAttribute('aria-expanded', 'false');
    hamburguesa.setAttribute('aria-label', 'Abrir menú');
  };
  if (hamburguesa && panel) {
    hamburguesa.addEventListener('click', function () {
      if (panel.hidden) {
        panel.hidden = false;
        hamburguesa.setAttribute('aria-expanded', 'true');
        hamburguesa.setAttribute('aria-label', 'Cerrar menú');
      } else { cerrarMenu(); }
    });
    $$('a', panel).forEach(function (a) { a.addEventListener('click', cerrarMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1200) cerrarMenu(); });
  }

  // ---------- Acordeón de preguntas ----------
  $$('.pregunta').forEach(function (item) {
    var boton = $('button', item);
    boton.addEventListener('click', function () {
      var abrir = !item.classList.contains('abierta');
      $$('.pregunta.abierta').forEach(function (otro) {
        otro.classList.remove('abierta');
        $('button', otro).setAttribute('aria-expanded', 'false');
      });
      if (abrir) {
        item.classList.add('abierta');
        boton.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ---------- Formulario: arma el mensaje y abre WhatsApp ----------
  var formulario = $('#formulario');
  if (formulario) {
    formulario.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = formulario.elements;
      var nombre = f.nombre.value.trim();
      var mensaje = f.mensaje.value.trim();
      var aviso = $('#aviso');
      if (!nombre || !mensaje) {
        aviso.hidden = false;
        (nombre ? f.mensaje : f.nombre).focus();
        return;
      }
      aviso.hidden = true;
      var lineas = ['Hola, soy ' + nombre + '.'];
      if (f.servicio.value) lineas.push('Servicio: ' + f.servicio.value);
      if (f.telefono.value.trim()) lineas.push('Teléfono: ' + f.telefono.value.trim());
      lineas.push('', mensaje);
      window.open(enlaceWa(lineas.join('\n')), '_blank', 'noopener');
    });
  }

  // ---------- Cintas: duplicar el contenido para que el loop no corte ----------
  $$('.cinta__pista, .lema__pista').forEach(function (pista) {
    pista.innerHTML += pista.innerHTML;
  });

  // ---------- Títulos palabra por palabra ----------
  $$('[data-palabras]').forEach(function (titulo) {
    var palabras = titulo.textContent.trim().split(/\s+/);
    titulo.setAttribute('aria-label', palabras.join(' '));
    titulo.innerHTML = palabras.map(function (p, n) {
      return '<span class="pal" aria-hidden="true" style="--n:' + n + '">' + p + '</span>';
    }).join(' ');
  });

  // ---------- Contadores que suben ----------
  var contar = function (el) {
    var fin = parseInt(el.getAttribute('data-contar'), 10);
    if (sinMovimiento) { el.textContent = fin; return; }
    var inicio = null;
    var dura = 1500;
    var paso = function (t) {
      if (inicio === null) inicio = t;
      var p = Math.min((t - inicio) / dura, 1);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(paso);
    };
    el.textContent = '0';
    requestAnimationFrame(paso);
  };

  // ---------- Aparición al hacer scroll ----------
  var pasos = $('#pasos');
  if ('IntersectionObserver' in window) {
    var verAparecer = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        verAparecer.unobserve(el);
        el.classList.add('visto');
        // cuando termina de entrar, se libera el retraso para que el hover responda al toque
        setTimeout(function () { el.classList.add('listo'); }, 1500);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.rev, [data-palabras]').forEach(function (el) { verAparecer.observe(el); });

    var verContar = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        verContar.unobserve(en.target);
        contar(en.target);
      });
    }, { threshold: 0.6 });
    $$('[data-contar]').forEach(function (el) { verContar.observe(el); });

    if (pasos) {
      var verPasos = new IntersectionObserver(function (entradas) {
        if (!entradas[0].isIntersecting) return;
        verPasos.disconnect();
        $$('.paso', pasos).forEach(function (paso, n) {
          setTimeout(function () { paso.classList.add('encendido'); }, sinMovimiento ? 0 : 500 + n * 450);
        });
      }, { threshold: 0.35 });
      verPasos.observe(pasos);
    }

    // Menú: marca la sección que se está viendo
    var enlaces = $$('.menu a');
    var verSeccion = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        enlaces.forEach(function (a) {
          a.classList.toggle('activo', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    enlaces.forEach(function (a) {
      var destino = $(a.getAttribute('href'));
      if (destino) verSeccion.observe(destino);
    });
  } else {
    $$('.rev, [data-palabras]').forEach(function (el) { el.classList.add('visto', 'listo'); });
    $$('.paso').forEach(function (p) { p.classList.add('encendido'); });
  }

  // ---------- Parallax suave ----------
  var capas = $$('[data-parallax]');
  if (capas.length && !sinMovimiento) {
    var pendiente = false;
    var mover = function () {
      pendiente = false;
      var alto = window.innerHeight;
      capas.forEach(function (capa) {
        var marco = capa.parentElement.getBoundingClientRect();
        if (marco.bottom < -100 || marco.top > alto + 100) return;
        var centro = marco.top + marco.height / 2 - alto / 2;
        var y = Math.max(-28, Math.min(28, centro * parseFloat(capa.getAttribute('data-parallax'))));
        capa.style.setProperty('--py', y.toFixed(1) + 'px');
      });
    };
    window.addEventListener('scroll', function () {
      if (!pendiente) { pendiente = true; requestAnimationFrame(mover); }
    }, { passive: true });
    mover();
  }

  // ---------- Wordmark gigante del pie: cada línea ocupa todo el ancho ----------
  var gigante = $('.pie__gigante');
  var ajustarGigante = function () {
    if (!gigante) return;
    var ancho = gigante.clientWidth;
    $$('span', gigante).forEach(function (linea) {
      linea.style.fontSize = '100px';
      linea.style.fontSize = (100 * ancho / linea.getBoundingClientRect().width) + 'px';
    });
  };
  ajustarGigante();
  window.addEventListener('resize', ajustarGigante);
  window.addEventListener('load', ajustarGigante);
  if (document.fonts && document.fonts.load) {
    // la letra de los títulos puede llegar tarde: se vuelve a medir cuando está lista
    document.fonts.load('600 100px "General Sans"').then(ajustarGigante);
    document.fonts.ready.then(ajustarGigante);
  }
})();

// pokos — interacción de la página (v5)

// Número de WhatsApp que recibe los mensajes del formulario.
// Formato: 52 + 10 dígitos, sin espacios ni signos.
const WHATSAPP = '526695059646'; // 669 505 9646

// Sistema de pokos que recibe los pedidos. En la computadora se usa el servidor de prueba.
const SISTEMA = ['localhost', '127.0.0.1'].includes(location.hostname)
  ? 'http://127.0.0.1:8765' : 'https://popsandcompanies.chickenkiller.com';

const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const conRaton = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (!sinMovimiento) document.documentElement.classList.add('js-mov');

document.getElementById('anio').textContent = new Date().getFullYear();

/* ---------- Encabezado: oscuro sobre la portada, claro después ---------- */
const encabezado = document.getElementById('encabezado');
const portada = document.getElementById('inicio');
const revisarEncabezado = () => {
  const limite = portada.offsetTop + portada.offsetHeight - 70;
  encabezado.classList.toggle('claro', window.scrollY > limite);
};
window.addEventListener('scroll', revisarEncabezado, { passive: true });
revisarEncabezado();

/* ---------- Menú en celular ---------- */
const menuBoton = document.getElementById('menu-boton');
const menu = document.getElementById('menu');
const cerrarMenu = () => {
  menu.classList.remove('abierto');
  menuBoton.setAttribute('aria-expanded', 'false');
  menuBoton.setAttribute('aria-label', 'Abrir menú');
};
menuBoton.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  menuBoton.setAttribute('aria-expanded', String(abierto));
  menuBoton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrarMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenu(); });

// Marcar en el menú la sección visible
if ('IntersectionObserver' in window) {
  const enlaces = [...menu.querySelectorAll('a:not(.boton)')];
  const vigia = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      enlaces.forEach((a) => a.classList.toggle('activo', a.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['inicio', 'sabores', 'negocios', 'distribuidores', 'nosotros']
    .forEach((id) => vigia.observe(document.getElementById(id)));
}

/* ---------- Portada ---------- */
requestAnimationFrame(() => portada.classList.add('lista'));

/* ---------- Sabores ---------- */
const seccionSabores = document.getElementById('sabores');
const bolsa = document.getElementById('vitrina-bolsa');
const giro = document.getElementById('giro');
const escenario = document.getElementById('escenario');
const detalle = document.getElementById('detalle');
const nombreGigante = document.getElementById('nombre-gigante');
const ingrediente = document.getElementById('vitrina-ingrediente');
const picante = document.getElementById('picante');
const picanteTexto = document.getElementById('picante-texto');
const NIVELES = ['Sin picante', 'Picante suave', 'Picante medio', 'Muy picante'];
const cuenta = document.getElementById('cuenta');
const tabs = [...document.querySelectorAll('.sabor-tab')];
let actual = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
let cambiando = false;

tabs.forEach((t) => { [`bolsas/${t.dataset.sabor}`].forEach((f) => { const img = new Image(); img.src = `assets/img/${f}.webp`; }); });

async function elegir(i) {
  if (i === actual || cambiando) return;
  cambiando = true;
  const tab = tabs[i];
  tabs.forEach((t, n) => { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
  seccionSabores.style.setProperty('--color', tab.dataset.color);
  seccionSabores.style.setProperty('--tinta-sabor', tab.dataset.tinta);
  seccionSabores.style.setProperty('--acento', tab.dataset.acento);
  cuenta.textContent = `${i + 1} de ${tabs.length}`;

  const dir = i > actual ? 1 : -1;
  let salida = null;
  if (!sinMovimiento) {
    salida = bolsa.animate(
      [{ transform: 'none', opacity: 1 }, { transform: `translateX(${-90 * dir}px) rotate(${-14 * dir}deg) scale(.85)`, opacity: 0 }],
      { duration: 240, easing: 'ease-in', fill: 'forwards' });
    nombreGigante.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-12 * dir}%)`, opacity: 0 }],
      { duration: 240, easing: 'ease-in', fill: 'forwards' });
    ingrediente.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-60 * dir}px) scale(.6) rotate(${-30 * dir}deg)`, opacity: 0 }],
      { duration: 240, easing: 'ease-in', fill: 'forwards' });
    await salida.finished;
  }
  bolsa.src = `assets/img/bolsas/${tab.dataset.sabor}.webp`;
  bolsa.alt = `Bolsa de palomitas pokos sabor ${tab.dataset.nombre}, 150 g`;
  ingrediente.src = tab.querySelector('img').src;
  picante.dataset.nivel = tab.dataset.picante;
  picanteTexto.textContent = NIVELES[+tab.dataset.picante];
  nombreGigante.textContent = tab.dataset.nombre;
  document.getElementById('detalle-nombre').textContent = tab.dataset.nombre;
  document.getElementById('detalle-desc').textContent = tab.dataset.desc;
  detalle.classList.remove('cambia'); void detalle.offsetWidth; detalle.classList.add('cambia');

  if (!sinMovimiento) {
    salida.cancel();
    nombreGigante.getAnimations().forEach((a) => a.cancel());
    ingrediente.getAnimations().forEach((a) => a.cancel());
    ingrediente.animate([{ transform: `translateX(${60 * dir}px) scale(.5) rotate(${30 * dir}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 800, delay: 120, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'backwards' });
    nombreGigante.animate([{ transform: `translateX(${14 * dir}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 700, easing: 'cubic-bezier(.2,.9,.3,1)' });
    bolsa.animate(
      [{ transform: `translateX(${90 * dir}px) translateY(-40px) rotate(${14 * dir}deg) scale(.85)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 700, easing: 'cubic-bezier(.2,1.5,.4,1)' });
  }
  actual = i;
  cambiando = false;
}

const mover = (n) => elegir((actual + n + tabs.length) % tabs.length);
tabs.forEach((t, i) => {
  t.tabIndex = i === actual ? 0 : -1;
  t.addEventListener('click', () => elegir(i));
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (actual + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    elegir(n);
    tabs[n].focus();
  });
});
document.getElementById('anterior').addEventListener('click', (e) => { e.stopPropagation(); mover(-1); });
document.getElementById('siguiente').addEventListener('click', (e) => { e.stopPropagation(); mover(1); });

// Deslizar el dedo sobre la bolsa cambia de sabor
let inicioX = null;
escenario.addEventListener('touchstart', (e) => { inicioX = e.touches[0].clientX; }, { passive: true });
escenario.addEventListener('touchend', (e) => {
  if (inicioX === null) return;
  const d = e.changedTouches[0].clientX - inicioX;
  if (Math.abs(d) > 50) mover(d < 0 ? 1 : -1);
  inicioX = null;
});

if (conRaton && !sinMovimiento) {
  escenario.addEventListener('pointermove', (e) => {
    const r = escenario.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    giro.style.transform = `rotateY(${x * 24}deg) rotateX(${y * -12}deg)`;
  });
  escenario.addEventListener('pointerleave', () => { giro.style.transform = ''; });
}

/* ---------- Para tu negocio: la camioneta avanza al bajar ---------- */
const ruta = document.getElementById('ruta');
const camioneta = document.getElementById('camioneta');
const ruedas = camioneta.querySelectorAll('.rueda');
const pasos = [...document.querySelectorAll('.paso')];
let ultimoX = 0, paradaRuta = null;

function moverCamioneta() {
  const r = ruta.getBoundingClientRect();
  const vh = window.innerHeight;
  const k = sinMovimiento ? 1 : Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.15), 0), 1);
  const w = camioneta.getBoundingClientRect().width;
  const x = -w + k * (ruta.clientWidth + w * 0.2 - w * 0.15);
  camioneta.style.transform = `translateX(${x}px)`;
  const ang = x / 0.9;
  ruedas.forEach((g) => { g.style.transform = `rotate(${ang}deg)`; });
  if (Math.abs(x - ultimoX) > 0.5) {
    ruta.classList.add('andando');
    clearTimeout(paradaRuta);
    paradaRuta = setTimeout(() => ruta.classList.remove('andando'), 160);
  }
  ultimoX = x;
  const frente = x + w;
  const enColumna = pasos.length > 1 && pasos[0].offsetLeft === pasos[1].offsetLeft;
  pasos.forEach((p) => {
    const pr = p.getBoundingClientRect();
    const llego = enColumna
      ? pr.top < vh * 0.72
      : frente > pr.left - r.left + pr.width * 0.35;
    p.classList.toggle('llego', sinMovimiento || llego);
  });
}
let pendienteRuta = false;
window.addEventListener('scroll', () => {
  if (pendienteRuta) return;
  pendienteRuta = true;
  requestAnimationFrame(() => { moverCamioneta(); pendienteRuta = false; });
}, { passive: true });
window.addEventListener('resize', moverCamioneta);
moverCamioneta();

/* ---------- Nosotros: números que cuentan ---------- */
document.querySelectorAll('.datos strong').forEach((el) => {
  const nodo = el.firstChild;
  if (!nodo || nodo.nodeType !== 3 || sinMovimiento || !('IntersectionObserver' in window)) return;
  const final = parseInt(nodo.textContent, 10);
  if (Number.isNaN(final)) return;
  const desde = final > 1000 ? final - 25 : 0;
  nodo.textContent = String(desde);
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    const inicio = performance.now();
    const avanzar = (t) => {
      const k = Math.min((t - inicio) / 1300, 1);
      nodo.textContent = String(Math.round(desde + (final - desde) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(avanzar);
    };
    requestAnimationFrame(avanzar);
  }, { threshold: 0.6 }).observe(el);
});

/* ---------- Formulario → WhatsApp ---------- */
const formulario = document.getElementById('formulario');
const aviso = document.getElementById('formulario-aviso');

const textosInteres = {
  tienda: { negocio: 'Nombre de tu negocio', direccion: 'Colonia o dirección',
    saludo: '¡Hola, pokos! Me interesa vender sus palomitas en mi negocio.' },
  distribuidor: { negocio: 'Nombre de tu negocio o empresa', direccion: 'Zona donde vendes',
    saludo: '¡Hola, pokos! Me interesa ser distribuidor y conocer sus precios de mayoreo y pedido mínimo.' },
};
const interesActual = () => formulario.elements.interes.value || 'tienda';
const actualizarInteres = () => {
  const t = textosInteres[interesActual()];
  document.getElementById('etiqueta-negocio').textContent = t.negocio;
  document.getElementById('etiqueta-direccion').textContent = t.direccion;
};
formulario.querySelectorAll('input[name="interes"]').forEach((r) => r.addEventListener('change', actualizarInteres));
/* ---------- «Quiero hacer pedido»: abre el apartado y sus tres opciones ---------- */
const apartado = document.getElementById('pedido');
const opciones = [...apartado.querySelectorAll('[data-opcion]')];
const elegirOpcion = (cual) => {
  opciones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.opcion === cual)));
  document.getElementById('pedir-form').hidden = cual !== 'paquetes';
  formulario.hidden = cual === 'paquetes';
  if (cual !== 'paquetes') {
    formulario.querySelector(`input[name="interes"][value="${cual}"]`).checked = true;
    actualizarInteres();
  }
};
opciones.forEach((b) => b.addEventListener('click', () => elegirOpcion(b.dataset.opcion)));
elegirOpcion('paquetes');
apartado.hidden = location.hash !== '#pedido';
if (!apartado.hidden) apartado.scrollIntoView();
document.querySelectorAll('a[href="#pedido"]').forEach((a) => a.addEventListener('click', () => { apartado.hidden = false; }));
window.addEventListener('hashchange', () => { if (location.hash === '#pedido') apartado.hidden = false; });

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  aviso.classList.remove('error');

  const datos = new FormData(formulario);
  const nombre = (datos.get('nombre') || '').trim();
  const negocio = (datos.get('negocio') || '').trim();
  const direccion = (datos.get('direccion') || '').trim();
  const mensaje = (datos.get('mensaje') || '').trim();

  let valido = true;
  for (const campo of ['nombre', 'negocio']) {
    const input = formulario.elements[campo];
    const vacio = !input.value.trim();
    input.classList.toggle('invalido', vacio);
    if (vacio) valido = false;
  }
  if (!valido) {
    aviso.textContent = 'Escribe tu nombre y el de tu negocio para enviar la nota.';
    aviso.classList.add('error');
    return;
  }

  const t = textosInteres[interesActual()];
  const lineas = [t.saludo, `Nombre: ${nombre}`, `Negocio: ${negocio}`];
  if (direccion) lineas.push(`${t.direccion}: ${direccion}`);
  if (mensaje) lineas.push(`Mensaje: ${mensaje}`);

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
  aviso.textContent = '¡Listo! Se abrió WhatsApp con tu mensaje.';
});

/* ---------- Hacer pedido: al sistema y, si quiere, también por WhatsApp ---------- */
const pedir = document.getElementById('pedir-form');
const cantidades = [...pedir.querySelectorAll('input[data-sabor]')];
const leer = (i) => Math.min(500, Math.max(0, Math.floor(Number(i.value) || 0)));
const totalPaquetes = () => cantidades.reduce((a, i) => a + leer(i), 0);
const pintarTotal = () => {
  const t = totalPaquetes();
  document.getElementById('pedir-total').textContent = `${t} paquete${t === 1 ? '' : 's'}`;
  cantidades.forEach((i) => i.closest('.pedir__sabor').classList.toggle('elegido', leer(i) > 0));
};
pedir.addEventListener('click', (e) => {
  const b = e.target.closest('[data-paso]');
  if (!b) return;
  const i = b.parentElement.querySelector('input');
  i.value = Math.min(500, Math.max(0, leer(i) + Number(b.dataset.paso)));
  pintarTotal();
});
pedir.addEventListener('input', pintarTotal);

pedir.addEventListener('submit', async (e) => {
  e.preventDefault();
  const avisoP = document.getElementById('pedir-aviso');
  const wa = document.getElementById('pedir-wa');
  const boton = pedir.querySelector('button[type="submit"]');
  const d = new FormData(pedir);
  const val = (k) => (d.get(k) || '').trim();
  const fallo = (t) => { avisoP.textContent = t; avisoP.classList.add('error'); };
  avisoP.classList.remove('error');
  wa.hidden = true;

  const tel = val('telefono').replace(/\D/g, '').slice(-10);
  if (!totalPaquetes()) return fallo('Elige al menos un paquete.');
  if (val('nombre').length < 2) return fallo('Escribe tu nombre.');
  if (tel.length !== 10) return fallo('Escribe tu teléfono con 10 dígitos.');
  if (val('direccion').length < 5) return fallo('Escribe la dirección de entrega.');

  const pedido = { nombre: val('nombre'), telefono: tel, direccion: val('direccion'), nota: val('nota'), sitio: val('sitio'), cantidades: {} };
  cantidades.forEach((i) => { if (leer(i)) pedido.cantidades[i.dataset.sabor] = leer(i); });
  const lineas = ['¡Hola, pokos! Quiero hacer un pedido.',
    ...Object.entries(pedido.cantidades).map(([s, q]) => `• ${s}: ${q}`),
    `Nombre: ${pedido.nombre}`, `Teléfono: ${tel}`, `Dirección: ${pedido.direccion}`];
  if (pedido.nota) lineas.push(`Nota: ${pedido.nota}`);
  wa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join('\n'))}`;

  boton.disabled = true;
  avisoP.textContent = 'Enviando…';
  const corta = new AbortController();
  const reloj = setTimeout(() => corta.abort(), 10000);
  try {
    // text/plain: petición sencilla, sin consulta previa del navegador
    const r = await fetch(`${SISTEMA}/api/web/pedido`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(pedido), signal: corta.signal });
    const res = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(res.error || '');
    avisoP.textContent = '¡Recibimos tu pedido! Te llamamos para confirmarlo.';
    pedir.reset();
    pintarTotal();
  } catch (err) {
    fallo(`${err.message && err.name === 'Error' ? err.message : 'No pudimos recibirlo aquí.'} Mándalo por WhatsApp con el botón.`);
  } finally {
    clearTimeout(reloj);
    boton.disabled = false;
    wa.hidden = false;
  }
});

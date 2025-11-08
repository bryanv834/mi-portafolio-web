// --- Utilidades de UI ---
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Menú móvil
const btnMenu = document.getElementById('btn-menu');
const menuMobile = document.getElementById('menu-mobile');
if (btnMenu && menuMobile) {
  btnMenu.addEventListener('click', () => {
    menuMobile.classList.toggle('hidden');
  });
}

// Scroll suave para enlaces internos (por si no usas CSS scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (menuMobile && !menuMobile.classList.contains('hidden')) {
        menuMobile.classList.add('hidden');
      }
    }
  });
});

// --- Formulario con EmailJS ---
// 1) Crear cuenta en https://www.emailjs.com
// 2) Obtener: serviceID, templateID y publicKey
// 3) Rellenar los placeholders abajo y listo.
const EMAILJS_PUBLIC_KEY = "gWYFssGZoN-iFjI_L";
const EMAILJS_SERVICE_ID = "service_8gnu945";
const EMAILJS_TEMPLATE_ID = "template_j9yd8lu";

function initEmailJS() {
  if (!EMAILJS_PUBLIC_KEY || EMAILJS_PUBLIC_KEY.startsWith("[")) return;
  // Carga EmailJS SDK si existe (opcional: puedes agregar el script en index.html)
  const script = document.createElement('script');
  script.src = "https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js";
  script.onload = () => {
    // eslint-disable-next-line no-undef
    emailjs.init(EMAILJS_PUBLIC_KEY);
  };
  document.head.appendChild(script);
}
initEmailJS();

const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!EMAILJS_PUBLIC_KEY || EMAILJS_PUBLIC_KEY.startsWith("[")) {
      statusEl.textContent = "Configura tus IDs de EmailJS en js/main.js";
      statusEl.className = "text-sm text-red-600";
      return;
    }
    statusEl.textContent = "Enviando...";
    statusEl.className = "text-sm text-slate-500";

    const data = {
      from_name: form.name.value,
      reply_to: form.email.value,
      message: form.message.value,
    };

    try {
      // eslint-disable-next-line no-undef
      const res = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, data);
      statusEl.textContent = "¡Mensaje enviado correctamente!";
      statusEl.className = "text-sm text-green-600";
      form.reset();
    } catch (err) {
      console.error(err);
      statusEl.textContent = "Ocurrió un error. Inténtalo de nuevo.";
      statusEl.className = "text-sm text-red-600";
    }
  });
}

const locales = {};
const defaultLang = 'es';

['es', 'en', 'fr', 'de', 'ru'].forEach(lang => {
  fetch(`/locales/${lang}.json`)
    .then(res => res.json())
    .then(data => {
      locales[lang] = data;
      if (lang === defaultLang) applyLocale(lang);
    });
});

document.getElementById('lang-select').addEventListener('change', (e) => {
  applyLocale(e.target.value);
});

function applyLocale(lang) {
  const dict = locales[lang];
  if (!dict) return;

  // Traducción de textos normales
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      if (['INPUT', 'TEXTAREA'].includes(el.tagName)) {
        el.placeholder = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // Traducción de placeholders personalizados
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  document.documentElement.lang = lang;
  updateLastModified(lang);
}

function updateLastModified(lang = 'es') {
  const dict = locales[lang] || {};
  const today = new Date();
  function formatDateToLocale(date, locale) {
    return date.toLocaleDateString(locale, { day: '2-digit', month: 'long', year: 'numeric' });
  }
  // "last_update": "Última actualización: {DATE}"
  const text = (dict.last_update || "Última actualización: {DATE}").replace('{DATE}', formatDateToLocale(today, lang));
  const lastUpdate = document.getElementById('last-update');
  if(lastUpdate) lastUpdate.textContent = text;
}

// Ejemplo de inicialización (ajusta según tu app):
document.addEventListener('DOMContentLoaded', function() {
  // Inicializa con español por defecto
  applyLocale('es');
  // Si tienes selector de idioma:
  document.getElementById('lang-select').addEventListener('change', function(e) {
    applyLocale(e.target.value);
  });
});
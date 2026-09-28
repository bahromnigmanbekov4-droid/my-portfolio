// Translation content is maintained locally; no API or network requests are needed.
// "lead" updates only the leading text node, preserving icons and styled children.
const translations = [
 ['.hero-portrait img', 'Bahrom — frontend dasturchi', 'Бахром — фронтенд-разработчик', 'alt'],
 ['nav a[href="#about"]', 'Men haqimda', 'Обо мне'],
 ['nav a[href="#work"]', 'Ishlar ↗', 'Работы ↗'],
 ['nav a[href="#contact"]', 'Bog‘lanish ↗', 'Связаться ↗'],
 ['.header .availability', ' Hamkorlikka tayyorman', ' Открыт к сотрудничеству', 'lead'],
 ['.hero-note', 'ozgina kod,', 'немного кода,', 'lead'],
 ['.role', '< FRONTEND DASTURCHI />', '< ФРОНТЕНД-РАЗРАБОТЧИК />', 'text'],
 ['.scroll-note>span:first-child', 'PASTGA AYLANG', 'ЛИСТАЙТЕ ВНИЗ'],
 ['.hero-index', 'DIZAYNGA E’TIBOR. PUXTA KOD.', 'ВНИМАНИЕ К ДИЗАЙНУ. ТОЧНОСТЬ В КОДЕ.'],
 ['#about .section-eyebrow>span:first-child', '01 / KOD ORTIDAGI INSON', '01 / ЧЕЛОВЕК ЗА КОДОМ'],
 ['#about-title', 'TANISHGANIMDAN XURSANDMAN!', 'ПРИЯТНО ПОЗНАКОМИТЬСЯ!'],
 ['.education>span', '“Yondashuvim”', '«Мой подход»'],
 ['.education p', 'Puxta dizayn.<br>Tushunarli kod.<br>Doimiy izlanish.', 'Продуманный дизайн.<br>Понятный код.<br>Постоянное развитие.'],
 ['.photo-one figcaption', 'g‘oyalar shu yerda jonlanadi.', 'здесь идеи оживают.'],
 ['.photo-number', 'salom, dunyo!', 'привет, мир!'],
 ['.hello>span', 'Salom, men Bahromman.', 'Привет, я Бахром.'],
 ['.hello p', 'Tanishganimdan xursandman!', 'Рад знакомству!'],
 ['.location>span', 'Meni shu yerdan topasiz:', 'Я на связи:'],
 ['.experience>span:first-child', '“Nima qilaman”', '«Чем я занимаюсь»'],
 ['.experience p', 'G‘oyalardan qulay<br>interfeyslar yarataman.', 'Превращаю идеи<br>в удобные интерфейсы.'],
 ['.about-bottom p', 'Men <strong>Bahrom — frontend dasturchiman.</strong> Dizaynga alohida e’tibor beraman.<br>Turli ekranlarga mos, chiroyli va foydalanish qulay bo‘lgan saytlar yarataman.', 'Я <strong>Бахром, фронтенд-разработчик</strong> с вниманием к дизайну.<br>Создаю адаптивные сайты, которые радуют глаз и удобны в использовании.'],
 ['.text-link', 'GitHub profilim ', 'Мой GitHub ', 'lead'],
 ['#work .section-eyebrow>span:first-child', '02 / G‘OYADAN INTERFEYSGACHA', '02 / ОТ ИДЕИ К ИНТЕРФЕЙСУ'],
 ['#work-title', 'tanlangan <span class="hand">ishlar.</span>', 'избранные <span class="hand">работы.</span>'],
 ['.work-note', 'kichik detallar.<br>katta farq. ✳', 'маленькие детали.<br>большая разница. ✳'],
 ['.studio-nav>span', 'Mustaqil dizayn va dasturlash ↗', 'Независимый дизайн и разработка ↗'],
 ['.studio-title', 'Kamroq,<br><em>lekin yaxshiroq.</em>', 'Меньше,<br><em>но лучше.</em>'],
 ['.studio-footer', 'MAQSADLI RAQAMLI YECHIMLAR. ', 'ЦИФРОВЫЕ РЕШЕНИЯ СО СМЫСЛОМ. ', 'lead'],
 ['[data-project="studio"] .project-info strong', '01 — Studiya sayti', '01 — Лендинг студии'],
 ['[data-project="studio"] .project-info small', 'Interfeys konsepti · HTML va CSS', 'Концепт интерфейса · HTML и CSS'],
 ['.dash-top', 'Umumiy ko‘rinish ', 'Обзор ', 'lead'],
 ['.dash-top>span', 'Oxirgi 7 kun ⌄', 'За 7 дней ⌄'],
 ['.dash-subtitle', 'Har kuni kichik bir yutuq.', 'Небольшой прогресс каждый день.'],
 ['.metric-row>span:first-child small', 'Jami daromad', 'Общий доход'],
 ['.metric-row>span:last-child small', 'Faol foydalanuvchilar', 'Активные пользователи'],
 ['.chart-title', 'Faollik ', 'Активность ', 'lead'],
 ['.chart-title small', 'Shu hafta', 'Эта неделя'],
 ['.chart-days', 'Du　 Se　 Ch　 Pa　 Ju　 Sh　 Ya', 'Пн　 Вт　 Ср　 Чт　 Пт　 Сб　 Вс'],
 ['[data-project="dashboard"] .project-info strong', '02 — Tahlil paneli', '02 — Панель аналитики'],
 ['[data-project="dashboard"] .project-info small', 'UI konsepti · Moslashuvchan dizayn', 'UI-концепт · Адаптивный дизайн'],
 ['.sample-note', 'Ijodiy tajribalarim — interfeys konseptlari va izlanishlar.', 'Моя творческая площадка — концепты интерфейсов и эксперименты.'],
 ['.toolbox .section-eyebrow', '04 / KUNDALIK VOSITALARIM', '04 / ПОВСЕДНЕВНЫЕ ИНСТРУМЕНТЫ'],
 ['#toolbox-title', 'Mening <span class="hand">vositalarim.</span>', 'Мои <span class="hand">инструменты.</span>'],
 ['#contact .section-eyebrow>span:first-child', '05 / KEYINGI QADAM?', '05 / СЛЕДУЮЩИЙ ШАГ?'],
 ['#contact .availability', ' BIRGA YARATAMIZ', ' СОЗДАДИМ ВМЕСТЕ', 'lead'],
 ['.contact-note', 'Yaxshi g‘oyangiz bormi? Sizni tinglayman.', 'Есть идея? С удовольствием послушаю.'],
 ['#contact-title', 'birga yarataylik<br><span class="hand">ajoyib narsalar.</span><svg class="contact-arrow"><use href="#arrow"/></svg>', 'давайте<br><span class="hand">создавать.</span><svg class="contact-arrow"><use href="#arrow"/></svg>'],
 ['.contact-button', 'Telegram orqali yozing ', 'Написать в Telegram ', 'lead'],
 ['.contact-hint', 'Yaxshi suhbatdan ajoyib loyihalar boshlanadi.', 'От хорошего разговора — к отличному проекту.'],
 ['footer>span:nth-child(2)', 'BAHROM — MEHR VA BIR FINJON QAHVA BILAN.', 'БАХРОМ — С ЗАБОТОЙ И ЧАШЕЧКОЙ КОФЕ.'],
 ['footer>a:nth-child(3)', 'YUQORIGA ↑', 'НАВЕРХ ↑'],
 ['.dialog-done', 'GitHub profilim ↗', 'Мой GitHub ↗'],
 ['#language-label', 'Til', 'Язык'],
 ['nav', 'Asosiy navigatsiya', 'Основная навигация', 'aria-label'],
 ['.header .wordmark', 'Portfolio bosh sahifasi', 'Главная страница портфолио', 'aria-label'],
 ['.tool-stack', 'Vositalarim: React, GitHub, VS Code, JavaScript, ChatGPT, Claude, Canva va Figma', 'Мои инструменты: React, GitHub, VS Code, JavaScript, ChatGPT, Claude, Canva и Figma', 'aria-label'],
 ['.tool.github', 'Bahromning GitHub profili', 'Бахром на GitHub', 'aria-label'],
 ['.dialog-close', 'Oynani yopish', 'Закрыть окно', 'aria-label'],
 ['.photo-one img', 'Dasturchi stolida noutbuk va daftar', 'Ноутбук и блокнот на столе разработчика', 'alt'],
 ['.photo-two img', 'Ekrandagi dastur kodi', 'Программный код на экране', 'alt'],
 ['.photo-three img', 'Birgalikda ishlayotgan ijodiy jamoa', 'Творческая команда за совместной работой', 'alt']
];
const bindings = translations.map(([selector, uz, ru, mode = 'html']) => {
 const element = document.querySelector(selector);
 if (!element) throw new Error(`Translation target missing: ${selector}`);
 const node = mode === 'lead' ? [...element.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()) : null;
 const read = () => mode === 'lead' ? node.textContent : mode === 'text' ? element.textContent : mode === 'html' ? element.innerHTML : element.getAttribute(mode);
 return { element, node, mode, values: { en: read(), uz, ru } };
});
// The second line of the handwritten hero note is a separate text node.
const noteTail = [...document.querySelector('.hero-note').childNodes].filter(n => n.nodeType === 3 && n.textContent.trim())[1];
const noteLines = { en: noteTail.textContent, uz: 'juda katta ishtiyoq.', ru: 'много вдохновения.' };
const projectCopy = {
 en: {
  studio: ['01 / Interface concept', 'Studio landing page', 'A minimal creative studio concept exploring expressive typography, warm colors, and a clear visual hierarchy. This is a sample interface study. Visit my GitHub to explore my actual repositories.'],
  dashboard: ['02 / Interface concept', 'Analytics dashboard', 'An analytics interface study with a quiet color palette and clear metrics. This preview uses sample data. Visit my GitHub for my actual repositories.']
 },
 uz: {
  studio: ['01 / Interfeys konsepti', 'Studiya sayti', 'Ifodali shriftlar, iliq ranglar va aniq tuzilishga ega ijodiy studiya konsepti. Bu namunaviy interfeys. Haqiqiy loyihalarimni GitHub profilimda ko‘rishingiz mumkin.'],
  dashboard: ['02 / Interfeys konsepti', 'Tahlil paneli', 'Sokin ranglar va tushunarli ko‘rsatkichlarga ega tahlil interfeysi. Bu namunada shartli ma’lumotlar ishlatilgan. Haqiqiy loyihalarim GitHub profilimda.']
 },
 ru: {
  studio: ['01 / Концепт интерфейса', 'Лендинг студии', 'Концепт творческой студии с выразительной типографикой, тёплыми цветами и понятной структурой. Это пример интерфейса. Мои реальные проекты доступны на GitHub.'],
  dashboard: ['02 / Концепт интерфейса', 'Панель аналитики', 'Концепт аналитического интерфейса со спокойной палитрой и понятными показателями. Здесь использованы демонстрационные данные. Мои реальные проекты доступны на GitHub.']
 }
};
const metadata = {
 en: ['Bahrom — Frontend Developer', 'Bahrom — frontend developer. Thoughtful interfaces, clean code, and a little personality.'],
 uz: ['Bahrom — Frontend dasturchi', 'Bahrom — frontend dasturchi. Puxta interfeyslar, tushunarli kod va o‘ziga xos uslub.'],
 ru: ['Бахром — Фронтенд-разработчик', 'Бахром — фронтенд-разработчик. Продуманные интерфейсы, понятный код и индивидуальный стиль.']
};
const dialog = document.querySelector('#detail-dialog');
const languageSelect = document.querySelector('#language-select');
let language = 'en';
let lastTrigger;
let activeProject;
function updateDialog() {
 if (!activeProject) return;
 const [eyebrow, title, description] = projectCopy[language][activeProject];
 document.querySelector('#dialog-eyebrow').textContent = eyebrow;
 document.querySelector('#dialog-title').textContent = title;
 document.querySelector('#dialog-description').textContent = description;
}
function setLanguage(value) {
 language = Object.hasOwn(metadata, value) ? value : 'en';
 for (const { element, node, mode, values } of bindings) {
  if (mode === 'lead') node.textContent = values[language];
  else if (mode === 'text') element.textContent = values[language];
  else if (mode === 'html') element.innerHTML = values[language];
  else element.setAttribute(mode, values[language]);
 }
 noteTail.textContent = noteLines[language];
 document.documentElement.lang = language;
 document.title = metadata[language][0];
 document.querySelector('meta[name="description"]').content = metadata[language][1];
 languageSelect.value = language;
 updateDialog();
 window.syncLanguageMenu?.();
 window.refreshWriting?.();
 document.dispatchEvent(new CustomEvent('portfolio:language', { detail: language }));
 try { localStorage.setItem('portfolio-language', language); } catch { /* Storage may be disabled. */ }
}
let initialLanguage = 'en';
try { initialLanguage = localStorage.getItem('portfolio-language') || 'en'; } catch { /* English remains available. */ }
setLanguage(initialLanguage);
languageSelect.addEventListener('change', event => setLanguage(event.target.value));
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
 lastTrigger = button;
 activeProject = button.dataset.project;
 updateDialog();
 dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => lastTrigger?.focus());
dialog.addEventListener('click', event => {
 if (event.target !== dialog) return;
 const rect = dialog.getBoundingClientRect();
 if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
document.querySelectorAll('.photo img').forEach(img => {
 const fallback = () => img.parentElement.classList.add('image-missing');
 img.addEventListener('error', fallback);
 if (img.complete && img.naturalWidth === 0) fallback();
});

// Styled language list, with native select as the no-JavaScript fallback.
const picker = document.querySelector('.language-picker');
const languageNames = { en: 'English', ru: 'Русский', uz: 'O‘zbekcha' };
const menuTrigger = document.createElement('button');
menuTrigger.type = 'button';
menuTrigger.className = 'language-trigger';
menuTrigger.id = 'language-trigger';
menuTrigger.setAttribute('aria-haspopup', 'listbox');
menuTrigger.setAttribute('aria-expanded', 'false');
menuTrigger.setAttribute('aria-controls', 'language-options');
menuTrigger.setAttribute('aria-labelledby', 'language-label language-current');
menuTrigger.innerHTML = '<span class="language-globe" aria-hidden="true">◎</span><span id="language-current">EN</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
const languageMenu = document.createElement('div');
languageMenu.id = 'language-options';
languageMenu.className = 'language-options';
languageMenu.setAttribute('role', 'listbox');
languageMenu.setAttribute('aria-labelledby', 'language-label');
languageMenu.hidden = true;
for (const [code, name] of Object.entries(languageNames)) {
 const option = document.createElement('button');
 option.type = 'button';
 option.className = 'language-option';
 option.setAttribute('role', 'option');
 option.tabIndex = -1;
 option.dataset.language = code;
 option.lang = code;
 option.innerHTML = `<span class="language-code">${code.toUpperCase()}</span><span>${name}</span><span class="language-check" aria-hidden="true">✓</span>`;
 option.addEventListener('click', () => {
  languageSelect.value = code;
  languageSelect.dispatchEvent(new Event('change', { bubbles: true }));
  closeLanguageMenu(true);
 });
 languageMenu.append(option);
}
picker.append(menuTrigger, languageMenu);
languageSelect.hidden = true;
const languageOptions = [...languageMenu.children];
window.syncLanguageMenu = () => {
 document.querySelector('#language-current').textContent = language.toUpperCase();
 languageOptions.forEach(option => option.setAttribute('aria-selected', String(option.dataset.language === language)));
};
function closeLanguageMenu(returnFocus = false) {
 languageMenu.hidden = true;
 menuTrigger.setAttribute('aria-expanded', 'false');
 if (returnFocus) menuTrigger.focus();
}
function openLanguageMenu(index = languageOptions.findIndex(option => option.dataset.language === language)) {
 languageMenu.hidden = false;
 menuTrigger.setAttribute('aria-expanded', 'true');
 languageOptions[Math.max(0, index)].focus();
}
menuTrigger.addEventListener('click', () => languageMenu.hidden ? openLanguageMenu() : closeLanguageMenu());
menuTrigger.addEventListener('keydown', event => {
 if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
  event.preventDefault();
  openLanguageMenu(event.key === 'End' || event.key === 'ArrowUp' ? languageOptions.length - 1 : 0);
 }
});
languageMenu.addEventListener('keydown', event => {
 const index = languageOptions.indexOf(document.activeElement);
 if (event.key === 'Escape') { event.preventDefault(); closeLanguageMenu(true); }
 else if (['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
  event.preventDefault();
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? languageOptions.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + languageOptions.length) % languageOptions.length;
  languageOptions[next].focus();
 } else if (event.key.length === 1) {
  const option = languageOptions.find(option => option.dataset.language.startsWith(event.key.toLowerCase()));
  option?.focus();
 }
});
document.addEventListener('pointerdown', event => { if (!picker.contains(event.target)) closeLanguageMenu(); });
picker.addEventListener('focusout', event => {
 // relatedTarget is reliable even before the browser completes its focus transition.
 if (event.relatedTarget && picker.contains(event.relatedTarget)) return;
 setTimeout(() => { if (!picker.contains(document.activeElement)) closeLanguageMenu(); }, 0);
});
window.syncLanguageMenu();

// Reveal letters in reading order without changing text or shifting the layout.
const writingTargets = [...document.querySelectorAll('#about-title, .education p, .hello p, .experience p, .about-bottom p, #work-title, .work-note, .sample-note, #toolbox-title, .contact-note, #contact-title')];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let writingObserver;
window.refreshWriting = () => {
 writingObserver?.disconnect();
 for (const element of writingTargets) {
  element.classList.remove('writing-ready', 'writing-visible');
  element.querySelectorAll('.write-char').forEach(span => span.replaceWith(document.createTextNode(span.textContent)));
  element.normalize();
 }
 if (motionPreference.matches || !('IntersectionObserver' in window)) return;
 writingObserver = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
   entry.target.classList.add('writing-visible');
   writingObserver.unobserve(entry.target);
  }
 }, { threshold: 0.15, rootMargin: '0px 0px -25px 0px' });
 for (const element of writingTargets) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
   acceptNode: node => node.parentElement.closest('svg') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const total = nodes.reduce((sum, node) => sum + Array.from(node.textContent).length, 0);
  const interval = Math.min(27, 1400 / Math.max(total, 1));
  let index = 0;
  for (const node of nodes) {
   const fragment = document.createDocumentFragment();
   for (const character of Array.from(node.textContent)) {
    const span = document.createElement('span');
    span.className = 'write-char';
    span.textContent = character;
    span.style.setProperty('--write-delay', `${Math.round(index++ * interval)}ms`);
    fragment.append(span);
   }
   node.replaceWith(fragment);
  }
  element.classList.add('writing-ready');
  writingObserver.observe(element);
 }
};
motionPreference.addEventListener('change', window.refreshWriting);
window.refreshWriting();

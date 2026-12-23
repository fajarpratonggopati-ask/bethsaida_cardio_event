'use strict';

const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
let lang = 'en';
const local = pair => pair[lang === 'id' ? 1 : 0];

// Times in WIB, durations in minutes. Session numbers link to speakers.js.
const schedule = [
  ['08:00',60,'general',['Registration & coffee break','Registrasi dan rehat kopi'],'Docquity'],
  ['09:00',5,'general',['Opening remarks','Pembukaan'],'MC · Ori'],
  ['09:05',15,'general',['Welcome address & hospital introduction','Sambutan dan profil rumah sakit'],'dr. Margareth Aryani Santoso, MARS'],
  ['09:20',5,'general',['Heart & Vascular Center video','Video Heart & Vascular Center'],'FOH'],
  ['09:25',45,'speakers',1,['Cardiology','Kardiologi']],
  ['10:10',45,'speakers',2,['Cardiology','Kardiologi']],
  ['10:55',45,'speakers',3,['Cardiology','Kardiologi']],
  ['11:40',30,'qa',['Q&A session 1','Tanya jawab 1'],'Moderator'],
  ['12:10',60,'general',['Lunch & prayer break','Istirahat, salat, dan makan siang'],['Organizing team','Panitia']],
  ['13:10',5,'general',['Door prize 1','Undian hadiah 1'],'MC · Ori'],
  ['13:15',45,'speakers',4,['Thoracic, cardiac and vascular surgery','Bedah toraks, kardiak, dan vaskular']],
  ['14:00',45,'speakers',5,['Cardiology','Kardiologi']],
  ['14:45',45,'speakers',6,['Sports medicine','Kedokteran olahraga']],
  ['15:30',30,'qa',['Q&A session 2','Tanya jawab 2'],['Q&A host','Pemandu diskusi']],
  ['16:00',15,'general',['Door prize 2 & coffee break','Undian hadiah 2 dan rehat kopi'],'MC · Ori'],
  ['16:15',45,'speakers',7,['Clinical nutrition','Gizi klinik']],
  ['17:00',45,'speakers',8,['Interventional neurology','Neurologi intervensi']],
  ['17:45',45,'speakers',9,['Nephrology and hypertension','Ginjal dan hipertensi']],
  ['18:30',30,'qa',['Q&A session 3','Tanya jawab 3'],'Moderator'],
  ['19:00',5,'general',['Grand prize','Hadiah utama'],'MC · Ori'],
  ['19:05',5,'general',['Group photo','Foto bersama'],'Leonardo'],
  ['19:10',5,'general',['Closing remarks','Penutupan'],'MC · Ori'],
  ['19:15',30,'general',['Hospital tour · Centers of Excellence & facilities','Tur rumah sakit · Pusat unggulan dan fasilitas'],['Sales & nursing teams','Tim penjualan dan keperawatan']]
];

function timeRange(start,minutes) {
  const [hour,minute] = start.split(':').map(Number);
  const end = hour * 60 + minute + minutes;
  const two = n => String(n).padStart(2,'0');
  return start+' – '+two(Math.floor(end/60))+':'+two(end%60);
}

const menu = one('#menu');
const language = one('#lang');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',open);
  one('nav').classList.toggle('open',open);
}
function toggleLanguage(open) {
  language.setAttribute('aria-expanded',open);
  one('#languages').hidden = !open;
}
document.addEventListener('click', e => {
  toggleMenu(menu.contains(e.target) && menu.getAttribute('aria-expanded') === 'false');
  if (!e.target.closest('.languages')) toggleLanguage(false);
});
language.onclick = () => toggleLanguage(one('#languages').hidden);
document.addEventListener('keydown',e => {
  if (e.key !== 'Escape') return;
  if (!one('#languages').hidden) language.focus();
  if (one('nav').classList.contains('open')) menu.focus();
  toggleLanguage(false);
  toggleMenu(false);
});

function initLanguage(render) {
  const localized = all('[data-id]').map(el=>[el,el.textContent]);
  function translate(value) {
    lang = value === 'id' ? 'id' : 'en';
    document.documentElement.lang = lang;
    for (const [el,en] of localized) el.textContent = local([en,el.dataset.id]);
    one('#lang span').textContent = lang.toUpperCase();
    all('#languages button').forEach(btn => btn.setAttribute('aria-pressed',btn.lang === lang));
    render();
  }
  all('#languages button').forEach(btn => btn.onclick = () => {
    translate(btn.lang);
    try { localStorage.setItem('bcc-language',lang); } catch {}
    toggleLanguage(false);
    language.focus();
  });
  let saved = 'en';
  try { saved = localStorage.getItem('bcc-language'); } catch {}
  translate(saved);
}

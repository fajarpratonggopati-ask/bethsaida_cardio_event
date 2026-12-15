'use strict';

const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const form = one('#form');
let lang = 'en';
let filter = 'all';
const local = pair => pair[lang === 'id' ? 1 : 0];
// Clock times in WIB, duration in minutes. A null start means the time is pending.
const schedule = [
  ['09:00',60,'general',['Registration & networking','Registrasi & Mingle'],['Sales team & doctors','Sales & Dokter']],
  ['10:00',5,'general',['Opening','Pembukaan'],'MC'],
  ['10:05',10,'general',['Welcoming speech','Sambutan'],['Hospital director / medical team','Hosdir / Medis']],
  ['10:15',5,'general',['HVC video','Video HVC'],'FOH'],
  ['10:20',5,'general',['Moderator & speaker introductions','Moderator & perkenalan narasumber'],['Medical team (dr. Ryan Ranitya, Sp.PD, KKV)','Medis (dr. Ryan Ranitya, Sp.PD, KKV)']],
  ['10:25',30,'speakers',1,'dr. Friens, Sp.JP'],
  ['10:55',30,'speakers',2,'Prof. Dasaad Mulijono, Sp.JP'],
  ['11:25',30,'speakers',3,'dr. Kiki, Sp.JP'],
  ['11:55',25,'qa',['Q&A session 1','Q&A sesi 1'],'Moderator'],
  ['12:20',10,'general',['Door prize 1','Doorprize 1'],'FOH'],
  ['12:30',60,'general',['Lunch & networking','Lunch & Mingle'],['Sales & medical teams','Sales & Medis']],
  ['13:30',30,'speakers',4,'dr. Vera, Sp. BTKV'],
  ['14:00',30,'speakers',5,'dr. Fani, Sp.JP'],
  ['14:30',30,'speakers',6,'dr. Arie Sutopo, Sp. KO / dr. Yudistira, Sp.JP'],
  ['15:00',25,'qa',['Q&A session 1','Q&A sesi 1'],'FOH'],
  ['15:25',10,'general',['Door prize 2 & coffee break','Doorprize 2 & Coffee Break'],['Sales & medical teams','Sales & Medis']],
  ['15:35',30,'speakers',7,'dr. Maria Ingrid, Sp.GK'],
  ['16:05',30,'speakers',8,'dr. Rochcis, Sp.PD, KEMD'],
  ['16:35',30,'speakers',9,'dr. Muthalib, Sp.PD, KGH'],
  [null,25,'qa',['Q&A','Q&A'],'FOH'],
  [null,10,'general',['Grand prize','Grandprize'],'MC'],
  [null,10,'general',['Group photo','Foto bersama'],['Photography team','Dokumentasi']],
  [null,5,'general',['Closing','Penutupan'],'MC'],
  [null,60,'general',['Hospital tour','Tur rumah sakit'],['Sales & medical teams','Sales & Medis']]
];

function timeRange(start,minutes) {
  if (start === null) return local(['To be confirmed','Menunggu konfirmasi']);
  const [hour,minute] = start.split(':').map(Number);
  const end = hour * 60 + minute + minutes;
  const two = n => String(n).padStart(2,'0');
  return start+' – '+two(Math.floor(end/60))+':'+two(end%60);
}

function renderSchedule() {
  const list = one('.schedule tbody');
  const rows = [];
  for (const [start,minutes,type,entry,team] of schedule) {
    if (filter !== 'all' && type !== filter) continue;
    const row = document.createElement('tr');
    row.className = type;
    if(start === null) row.classList.add('pending');
    const activity = type === 'speakers' ? local(['Speaker ','Narasumber '])+entry : local(entry);
    const host = Array.isArray(team) ? local(team) : team;
    const duration = minutes + local([' min',' menit']);
    for (const text of [timeRange(start,minutes), duration, activity, host]) {
      const cell = document.createElement('td');
      cell.textContent = text;
      row.append(cell);
    }
    rows.push(row);
  }
  list.replaceChildren(...rows);
  one('.schedule').setAttribute('aria-label',local(['Summit schedule in WIB','Susunan acara dalam WIB']));
  one('.filters').setAttribute('aria-label',local(['Filter program','Filter acara']));
}
all('[data-filter]').forEach(button => button.onclick = () => {
  filter = button.dataset.filter;
  all('[data-filter]').forEach(item => item.setAttribute('aria-pressed',item === button));
  renderSchedule();
});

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
function activeSection() {
  const sections = all('main > section[id]');
  const onBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight-2;
  const current = onBottom ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= innerHeight*0.34).at(-1) || sections[0];
  const link = one('nav [href="#'+current.id+'"]');
  if (link.hasAttribute('aria-current')) return;
  one('nav [aria-current]')?.removeAttribute('aria-current');
  link.setAttribute('aria-current','location');
}
window.addEventListener('scroll',activeSection,{passive:true});
window.addEventListener('resize',()=>{toggleMenu(false);activeSection()});

const start = Date.parse('2027-01-28T09:00:00+07:00');
const end = Date.parse('2027-01-29T00:00:00+07:00');
const timerDigits = all('.digits b');
function tick(){
  const seconds = Math.max(0,Math.ceil((start-Date.now())/1000));
  if (!seconds) {
    one('.digits').hidden = true;
    one('#time-label').textContent = Date.now() < end ? local(['Summit day','Hari acara']) : local(['Summit ended','Acara telah selesai']);
    return;
  }
  [Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].forEach((v,i)=>{
    const text=String(v).padStart(2,'0');
    if (text !== timerDigits[i].textContent) timerDigits[i].textContent = text;
  });
}
setInterval(tick,1000);

for (const key of Object.keys(specialties)) form.elements.specialty.add(new Option('',key));
const localized = all('[data-id]').map(el=>[el,el.textContent]);
function translate(value) {
  lang = value === 'id' ? 'id' : 'en';
  document.documentElement.lang = lang;
  for (const [el,en] of localized) el.textContent = local([en,el.dataset.id]);
  one('#lang span').textContent = lang.toUpperCase();
  all('#languages button').forEach(btn => btn.setAttribute('aria-pressed',btn.lang === lang));
  for (const option of form.elements.specialty.options) {
    if(option.value) option.textContent = local(specialties[option.value]);
  }
  const names = Object.values(specialties).map(local);
  one('#eligible').textContent = local(['Specialists and residents in the following fields can register. ','Pendaftaran terbuka bagi dokter spesialis dan PPDS di bidang berikut. '])+new Intl.ListFormat(lang).format(names)+'.';
  one('#storage-note').textContent = local(['Preview only. Use fictional details. This demo does not send or save your entries.','Khusus pratinjau. Gunakan data fiktif. Isian tidak dikirim atau disimpan.']);
  one('#submit-text').textContent = local(['Try registration','Coba pendaftaran']);
  all('dialog>.dismiss').forEach(btn=>btn.setAttribute('aria-label',local(['Close','Tutup'])));
  renderSchedule();
  tick();
  activeSection();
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
const registration = one('#registration');
const success = one('#success');
all('[data-registration]').forEach(button=>button.onclick = () => {
  registration.showModal();
  registration.scrollTop = 0;
});
one('#poster-open').onclick = () => one('#poster').showModal();
all('dialog').forEach(modal=>{
  modal.querySelectorAll('.dismiss').forEach(btn=>btn.onclick=()=>modal.close());
  modal.onclick = event => {
    if(event.target!==modal) return;
    const r=modal.getBoundingClientRect();
    if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) modal.close();
  };
});
registration.onclose = () => {
  form.reset();
  form.hidden=false;
  success.hidden=true;
};
form.onsubmit = event => {
  event.preventDefault();
  form.reset();
  form.hidden=true;
  success.hidden=false;
  success.focus();
};

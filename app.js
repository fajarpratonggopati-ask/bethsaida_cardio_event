'use strict';

const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const form = one('#form');
let lang = 'en';
let filter = 'all';
const local = pair => pair[lang === 'id' ? 1 : 0];
const schedule = [
  ['08:00 – 08:30','general',['Check-in & opening remarks','Registrasi ulang dan pembukaan'],
    ['Collect your badge and meet the teams who will present the day’s cases.','Ambil tanda peserta dan kenali tim yang akan membawakan kasus sepanjang hari.']],
  ['08:30 – 09:30','symposium',['Chest pain and an inconclusive first ECG','Nyeri dada dengan hasil EKG awal yang belum meyakinkan'],
    ['Follow a patient with suspected acute coronary syndrome through the emergency department. Compare serial ECGs and troponin results, then discuss the handover to cardiology.','Ikuti kasus dugaan sindrom koroner akut di IGD. Bandingkan hasil EKG serial dan troponin, lalu diskusikan informasi yang perlu disampaikan ke tim kardiologi.']],
  ['09:30 – 10:30','symposium',['Coronary imaging and the decision to intervene','Pencitraan koroner dan keputusan intervensi'],
    ['Review CT and invasive angiograms from two contrasting cases. What additional information would the heart team need before discussing PCI or bypass surgery?','Bandingkan CT angiografi dan angiografi invasif pada dua kasus. Informasi apa yang dibutuhkan tim jantung sebelum membahas pilihan intervensi koroner perkutan atau bedah pintas koroner?']],
  ['10:45 – 11:45','symposium',['Atrial fibrillation in a patient with heart failure','Fibrilasi atrium pada pasien gagal jantung'],
    ['Explore the relationship between symptoms, rhythm and cardiac function. Discuss stroke risk and how the patient’s priorities shape the choice between rate and rhythm control.','Telaah hubungan antara gejala, irama, dan fungsi jantung. Bahas risiko stroke dan bagaimana prioritas pasien memengaruhi pilihan kendali laju atau irama jantung.']],
  ['11:45 – 12:30','symposium',['Returning to daily activity after discharge','Setelah pulang dari rumah sakit'],
    ['A cardiac rehabilitation case brings cardiology and rehabilitation medicine together to discuss secondary prevention, exercise goals and follow-up after a coronary event.','Dalam kasus rehabilitasi jantung, tim kardiologi dan kedokteran fisik membahas pencegahan sekunder, target aktivitas fisik, dan tindak lanjut setelah kejadian koroner.']],
  ['12:30 – 13:30','general',['Lunch & networking','Istirahat, ibadah, dan makan siang'],
    ['Meet colleagues from other specialties before the afternoon workshop.','Bertemu rekan sejawat lintas spesialisasi sebelum workshop sore.']],
  ['13:30 – 15:30','workshop',['Reading a changing rhythm on the ECG','Membaca perubahan irama jantung pada EKG'],
    ['Work in small groups to interpret a series of 12-lead ECGs, compare findings with the clinical history and present a concise referral to the receiving team.','Dalam kelompok kecil, interpretasikan serangkaian EKG 12 sadapan, cocokkan temuan dengan riwayat klinis, lalu sampaikan ringkasan rujukan kepada tim penerima.']]
];
function renderSchedule() {
  const list = one('.schedule');
  const opened = new Set(all('.schedule details[open]').map(item => item.id));
  list.replaceChildren();
  for (const [time,type,title,detail] of schedule) {
    if (filter !== 'all' && type !== filter) continue;
    const row = document.createElement('details');
    row.id = 'session-' + time.slice(0,5).replace(':','');
    row.open = opened.has(row.id);
    const category = {general:'',symposium:local(['Symposium','Simposium']),workshop:'Workshop'}[type];
    row.innerHTML = '<summary><span>'+time+'</span><span>'+(category ? '<small>'+category+'</small>' : '')+local(title)+'</span></summary><p>'+local(detail)+'</p>';
    list.append(row);
  }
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

const start = Date.parse('2027-01-28T08:00:00+07:00');
const end = Date.parse('2027-01-29T00:00:00+07:00');
const timerDigits = all('.digits b');
function tick(){
  const seconds = Math.max(0,Math.ceil((start-Date.now())/1000));
  if (!seconds) {
    one('.digits').hidden = true;
    one('#time-label').textContent = Date.now() < end ? local(['Conference day','Hari konferensi']) : local(['Conference ended','Konferensi telah selesai']);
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

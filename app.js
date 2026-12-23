'use strict';

const form = one('#form');
let filter = 'all';
function renderSchedule() {
  const list = one('.schedule tbody');
  const rows = [];
  for (const [start,minutes,type,entry,team] of schedule) {
    if (filter !== 'all' && type !== filter) continue;
    const row = document.createElement('tr');
    row.className = type;
    const activity = type === 'speakers' ? local(['Scientific session ','Sesi ilmiah '])+entry : local(entry);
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
initLanguage(() => {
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
});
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

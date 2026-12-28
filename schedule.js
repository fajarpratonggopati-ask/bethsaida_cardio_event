'use strict';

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
  one('.filters').setAttribute('aria-label',local(['Filter schedule','Filter acara']));
}
all('[data-filter]').forEach(button => button.onclick = () => {
  filter = button.dataset.filter;
  all('[data-filter]').forEach(item => item.setAttribute('aria-pressed',item === button));
  renderSchedule();
});

initLanguage(() => {
  document.title = local(['Schedule','Jadwal'])+' · Bethsaida Cardiology Summit 2027';
  renderSchedule();
});

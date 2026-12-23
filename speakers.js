'use strict';

// Match the numbered talks in program.js. Use [English, Indonesian] for confirmed titles.
const speakers = {
  1: {photo:'friens', name:'dr. Friens August Decroly Pardearan Sinaga', degree:'Sp.JP, FIHA', title:null},
  2: {photo:'dasaad', name:'Prof. dr. Dasaad Mulijono', degree:'MBBS (Hons), Sp.JP(K), FSCAI, FIMSANZ, FRACGP, FRACP, FICLM, Ph.D', title:null},
  3: {photo:'kiki', name:'dr. Kiki Rizky', degree:'Sp.JP(K), FIHA', title:null},
  4: {photo:'vera', name:'dr. Vera Citra Setiawan Hoei', degree:'BMedSci., Sp.B.T.K.V., Subsp.JD (K)', title:null},
  5: {photo:'fani', name:'dr. Fani Suslina Hasibuan', degree:'Sp.JP(K), FIHA', title:null},
  6: {photo:'arie', name:'dr. Arie Saminarto Sutopo', degree:'Sp.KO., Subsp. ALK (K)', title:null},
  7: {photo:'ingrid', name:'dr. Maria Ingrid Budiman', degree:'Sp.GK, AIFO-K', title:null},
  8: {photo:'sandy', name:'dr. Sandy Kumala', degree:'Sp.N(K)', title:null},
  9: {photo:'mutalib', name:'dr. Mutalib Abdullah', degree:'Sp.PD-KGH, FINASIM', title:null}
};

function element(tag, cls, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text) el.textContent = text;
  return el;
}
function talk([start, minutes, type, number, field]) {
  const speaker = speakers[number];
  const card = element('article','speaker');
  const slot = element('div','slot');
  slot.append(element('span','',local(['Session ','Sesi '])+String(number).padStart(2,'0')),
    element('span','',timeRange(start,minutes)+' WIB'));
  const details = element('div','speaker-details');
  details.append(element('h3','',speaker.name),element('p','credentials',speaker.degree));
  const subject = element('div','subject');
  subject.append(element('span','',local(speaker.title ? ['Talk title','Judul materi'] : ['Specialty','Bidang'])),
    element('p','',local(speaker.title || field)));
  details.append(subject);
  card.append(portrait(speaker.photo,speaker.name),slot,details);
  return card;
}

initLanguage(() => {
  document.title = local(['Speakers','Narasumber'])+' · Bethsaida Cardiology Summit 2027';
  const qa = schedule.filter(row => row[2]==='qa');
  const host = (photo, name, degree, role, slots) => {
    const panel = element('article','host');
    const bio = element('div','moderator-bio');
    bio.append(element('p','role',role),element('h2','',name),element('p','credentials',degree));
    for (const slot of slots) {
      const [start,minutes] = qa[slot-1];
      bio.append(element('p','intro-time','Q&A '+slot+' · '+timeRange(start,minutes)));
    }
    panel.append(portrait(photo,name),bio);
    return panel;
  };
  one('#hosts').replaceChildren(
    host('ryan','dr. Ryan Ranitya','Sp.PD, KKV','Moderator',[1,3]),
    host('boyke','dr. Boyke Budiman Sumantri','Sp.U',local(['Q&A host','Pemandu diskusi']),[2])
  );
  one('#speakers').replaceChildren(...schedule.filter(row=>row[2]==='speakers').map(talk));
  if (Object.values(speakers).every(s=>s.title)) one('#title-note').textContent=local(['All times are in WIB.','Semua waktu dalam WIB.']);
});

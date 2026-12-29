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

const profile = one('#profile');
const closeProfile = profile.querySelector('.dismiss');
closeProfile.onclick = () => profile.close();
profile.onclick = event => {
  if (event.target !== profile) return;
  const {left,right,top,bottom} = profile.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) profile.close();
};
profile.onclose = () => one('#profile-photo').replaceChildren();

function showProfile(row, session) {
  const [start,minutes,,number,field] = row;
  const speaker = speakers[number];
  const qa = schedule.find((entry,i) => i > schedule.indexOf(row) && entry[2] === 'qa');
  one('#profile-photo').replaceChildren(portrait(speaker.photo,speaker.name,'profile-outline'));
  one('#profile-name').textContent = speaker.name;
  profile.querySelector('.credentials').textContent = speaker.degree;
  one('#profile-field').textContent = local(field);
  one('#profile-talk').hidden = !speaker.title;
  one('#profile-talk dd').textContent = speaker.title ? local(speaker.title) : '';
  one('#profile-session').textContent = session;
  one('#profile-time').textContent = timeRange(start,minutes)+' WIB';
  one('#profile-qa').textContent = timeRange(qa[0],qa[1])+' WIB';
  closeProfile.setAttribute('aria-label',local(['Close','Tutup']));
  profile.showModal();
  profile.scrollTop = 0;
}
function talk(row) {
  const [start,minutes,,number] = row;
  const speaker = speakers[number];
  const card = element('article','speaker');
  const slot = element('div','slot');
  slot.append(element('span','',local(['Session ','Sesi '])+String(number).padStart(2,'0')),
    element('span','',timeRange(start,minutes)+' WIB'));
  const details = element('div','speaker-details');
  details.append(element('h3','',speaker.name),element('p','credentials',speaker.degree));
  const button = element('button','btn profile-button',local(['View Profile','Lihat Profil']));
  button.type = 'button';
  button.setAttribute('aria-label',button.textContent+' · '+speaker.name);
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls','profile');
  button.onclick = () => showProfile(row,slot.firstElementChild.textContent);
  details.append(button);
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

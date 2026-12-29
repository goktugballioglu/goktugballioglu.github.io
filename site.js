const $ = selector => document.querySelector(selector);
const panels = ['home','projects','experience','about','contact'];
const ui = {
  tr: {
    nav:['Ana Sayfa','Projeler','Deneyim','Hakkımda','İletişim'],
    role:'Elektrik-Elektronik Mühendisi', city:'Ankara, Türkiye',
    intro:'Elektronik donanım tasarımı, güç elektroniği, PCB tasarımı ve gömülü sistemler üzerine çalışıyorum.',
    work:'Projelerimi gör', contact:'İletişime geç', top:'Başa dön',
    categories:['Tümü','PCB tasarımı','Güç elektroniği','Gömülü sistemler','Donanım tasarımı','Analog elektronik','Dijital elektronik','RF ve anten','Simülasyon ve doğrulama','Yenilenebilir enerji','CBS ve mekânsal analiz','Mühendislik veri analizi','Enerji sistemleri','Optimizasyon'],
    open:'Projeyi incele', close:'Kapat',  menu:'Menü',
    bio:'Çankaya Üniversitesi Elektrik-Elektronik Mühendisliği bölümünden Haziran 2026’da mezun oldum. Ankara’da yaşıyorum. Elektronik sistemlerin şematik tasarımından PCB yerleşimine, komponent seçiminden prototip geliştirme ve doğrulama süreçlerine kadar farklı mühendislik alanlarında çalışmalar yürütüyorum.',
    skills:['Devre Ve PCB Tasarımı','Gömülü Sistemler','Test Ve Doğrulama','Simülasyon Ve Analiz'],
    tools:'Osiloskop, multimetre, lehimleme, kart testi ve hata ayıklama',
    cert:'Sertifikalar Ve Eğitimler'
  },
  en: {
    nav:['Home','Projects','Experience','About','Contact'],
    role:'Electrical And Electronics Engineer',city:'Ankara, Türkiye',
    intro:'I work on electronic hardware design, power electronics, PCB design and embedded systems.',
    work:'View projects',contact:'Get in touch',top:'Back to top',
    categories:['All','PCB design','Power electronics','Embedded systems','Hardware Design','Analog Electronics','Digital Electronics','RF & Antenna','Simulation & Verification','Renewable Energy','GIS & Spatial Analysis','Engineering Data Analysis','Energy Systems','Optimization'],
    open:'View project',close:'Close', menu:'Menu',
    bio:'I graduated from Çankaya University in June 2026 with a degree in Electrical and Electronics Engineering. I live in Ankara. My engineering work spans schematic design and PCB layout for electronic systems, component selection, prototype development and validation.',
    skills:['Circuit And PCB Design','Embedded Systems','Testing And Validation','Simulation And Analysis'],
    tools:'Oscilloscope, multimeter, soldering, board testing and hardware debugging',
    cert:'Certifications And Training'
  }
};
const icons = {
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  mail:'M2 5h20v14H2z M2 6l10 7L22 6',
  layers:'m12 3 10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  close:'m5 5 14 14M5 19 19 5',menu:'M3 6h18M3 12h18M3 18h18',
  plus:'M12 5v14M5 12h14'
};
function icon(name){
  return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}
let lang=new URL(location.href).searchParams.get('lang')==='en'?'en':'tr';
const topics=['all','pcb','power','embedded','hardware','analog','digital','rf','simulation','renewable','gis','analysis','energy','optimization'];
const modal=$('#project');
for(const link of document.querySelectorAll('.cv-downloads a')){
  if(!link.querySelector('svg'))link.insertAdjacentHTML('afterbegin',icon('download'));
}
const pick=pair=>pair[lang==='en'?1:0];
const tags=p=>'<div class="tags">'+p.topics.map(key=>ui[lang].categories[topics.indexOf(key)]).map(tag=>'<span>'+tag+'</span>').join('')+'</div>';
const img=photo=>`<img src="assets/${photo[0]}" alt="${pick(photo.slice(1))}" loading="lazy">`;
function showProjects(){
  const u=ui[lang];
  $('#cards').innerHTML=projects.map(p=>{
    const cover=p.cover || p.photos[0];
    const visual=cover?img(cover):'';
    return `<a class="card ${visual?'feature':'row'}" href="#project/${p.id}">
      ${visual?'<div class="media">'+visual+'</div>':''}
      <div class="card-text">
        <p class="kind">${pick(p.area)}</p>
        <h3>${pick(p.title)}</h3>
        <p class="summary">${pick(p.summary)}</p>
        ${tags(p)}
      </div><span class="inspect">${p.children?pick(['Çalışmaları incele','Explore studies']):u.open}${icon('plus')}</span></a>`;
  }).join('');
}
function studyGroups(children) {
  const groups = new Map();
  for (const study of children) {
    const category = pick(study.area);
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(study);
  }
  return [...groups].map(([label, items]) => `
    <section class="studies"><h3>${label}</h3>
      ${items.map(item => `<a class="study" href="#project/${item.id}">
        ${item.photos.length ? img(item.photos[0]) : ''}
        <div><h4>${pick(item.title)}</h4><p>${pick(item.summary)}</p></div>
        ${icon('plus')}</a>`).join('')}
    </section>`).join('');
}
const entries = projects.flatMap(p => [p, ...(p.children || [])]);
const parentOf = p => projects.find(group => group.children?.includes(p));
function showDetails(p){
  currentProject=p;
  document.title=pick(p.title)+' · Göktuğ Ballıoğlu';
  modal.dataset.project=p.id;
  $('.modal-bar span').textContent=pick(p.area);
  $('#switchLang').textContent=lang==='tr'?'EN':'TR';
  const spec=p.spec?'<dl class="spec">'+p.spec.map(row=>'<div><dt>'+pick(row)+'</dt><dd>'+row[2]+'</dd></div>').join('')+'</dl>':'';
  const notes=p.notes.map(row=>'<h3>'+pick(row)+'</h3><p>'+pick(row.slice(2))+'</p>').join('');
  const gallery=p.photos.map((photo,i)=>{
    const legend=p.id==='gis'&&/^g(3|4|5|6|7|8|10|11|15)_0/.test(photo[0])?'<img class="legend" loading="lazy" src="assets/'+photo[0].replace('_0','_1')+'" alt="">':'';
    return '<figure><button data-photo="'+i+'">'+img(photo)+legend+'</button><figcaption>'+pick(photo.slice(1))+'</figcaption></figure>';
  });
  const parent=parentOf(p);
  const up=parent?'<a class="up" href="#project/'+parent.id+'">'+pick(['← Tüm çalışmalar','← All studies'])+'</a>':'';
  const related=p.children?studyGroups(p.children):'';
  const video=p.video?'<a class="button small project-video" href="'+p.video+'" target="_blank" rel="noopener noreferrer">'+pick(['Proje videosunu YouTube’da izle ↗','Watch the project video on YouTube ↗'])+'</a>':'';
  const hero=p.id==='academic/oscillator'
    ? '<div class="pair">'+gallery.splice(0,2).join('')+'</div>'
    : (gallery.shift()||'');
  $('#project article').innerHTML=up+'<h2 id="project-heading">'+pick(p.title)+'</h2><p class="lead">'+pick(p.summary)+'</p>'+tags(p)+hero+video+spec+notes+related+(gallery.length?'<div class="gallery">'+gallery.join('')+'</div>':'')+'<button class="backProject">'+pick(['← Projelere dön','← Back to projects'])+'</button>';
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  if (document.activeElement!==$('#switchLang')) {
    const heading=$('#project-heading');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
  }
}
function renderBio(text){
  // Explicit syllable breaks keep narrow justified lines readable in browsers without language dictionaries.
  const words=lang==='tr'
    ? ['Üni-ver-si-te-si','Elekt-ro-nik','Mü-hen-dis-li-ği','bö-lü-mün-den','ya-şı-yo-rum','sis-tem-le-rin','şe-ma-tik','ta-sa-rı-mın-dan','yer-le-şi-mi-ne','kom-po-nent','se-çi-min-den','pro-to-tip','ge-liş-tir-me','doğ-ru-la-ma','sü-reç-le-ri-ne','mü-hen-dis-lik','alan-la-rın-da','ça-lış-ma-lar','yü-rü-tü-yo-rum']
    : ['Uni-ver-si-ty','Elec-tri-cal','Elec-tron-ics','En-gi-neer-ing','en-gi-neer-ing','sche-mat-ic','elec-tron-ic','com-po-nent','se-lec-tion','pro-to-type','de-vel-op-ment','val-i-da-tion'];
  for(const word of words){
    text=text.split(word.split('-').join('')).join(word.split('-').join('\u00ad'));
  }
  $('#bio').textContent=text;
}
function display(){
  const u=ui[lang];
  document.documentElement.lang=lang;
  document.title='Göktuğ Ballıoğlu · '+u.role;
  $('meta[name="description"]').content=u.intro;
  $('#nav').innerHTML=panels.map((name,i)=>`<a href="#${name}">${u.nav[i]}</a>`).join('');
  document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===lang));
  $('#role').textContent=u.role;
  $('#pitch').textContent=u.intro;
  $('#city').innerHTML=icon('pin')+u.city;
  $('#see-work').innerHTML=icon('layers')+u.work;
  $('#contact-me').innerHTML=icon('mail')+u.contact;
  for(const [i,key] of panels.entries()){
    if(i)$('#'+key+'-title').textContent=u.nav[i];
  }
  $('#jobs').innerHTML=jobs.map(j=>`<div class="job">
    <div class="job-title"><h3>${j[0]}</h3><span>${j[1]}</span></div>
    <strong>${pick(j.slice(2))}</strong><p>${pick(j.slice(4))}</p></div>`).join('');
  renderBio(u.bio);
  const tools=['Altium Designer, KiCad, EasyEDA, OrCAD, Proteus','STM32, ESP8266, ATmega328P, C, SPI, I2C, UART, CAN',u.tools,'LTspice, MATLAB, Simulink, Ansys, ADS'];
  $('#skills').innerHTML=tools.map((tool,i)=>`<div><dt>${u.skills[i]}</dt><dd>${tool}</dd></div>`).join('');
  $('#certificates summary').textContent=u.cert;
  $('#certificates ul').innerHTML=certificates.map(name=>`<li>${name}</li>`).join('');
  renderContact();
  $('#back').textContent=u.top;
  if($('#analytics-choice')) translateAnalytics();
  $('#close').setAttribute('aria-label',u.close);
  $('#close').innerHTML=icon('close');
  $('#menu').setAttribute('aria-label',u.menu);
  setMenu(false);
  showProjects();
  markSection();
}
function setMenu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=icon(open?'close':'menu');
}
function markSection(){
  const current=panels.filter(id=>$('#'+id).getBoundingClientRect().top<=135).pop()||'home';
  const end=innerHeight+scrollY>=document.documentElement.scrollHeight-3;
  for(const link of $('#nav').children){
    if(link.hash==='#'+(end?'contact':current))link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function route(){
  const selected=entries.find(p=>location.hash==='#project/'+p.id);
  if(viewer.open)viewer.close();
  if(selected)showDetails(selected);
  else if(modal.open)modal.close();
  setMenu(false);
}
function closeProject(){
  modal.close();
  document.title='Göktuğ Ballıoğlu · '+ui[lang].role;
  if(location.hash.startsWith('#project/')){
    history.replaceState(null,'','#projects');
    if($('#projects').getBoundingClientRect().top>innerHeight)$('#projects').scrollIntoView();
  }
}
$('#languages').onclick=e=>{
  if(!e.target.dataset.lang)return;
  lang=e.target.dataset.lang;
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);
  history.replaceState(null,'',url);
  display();
};
$('#close').onclick=closeProject;
modal.oncancel=e=>{
  e.preventDefault();
  const parent=parentOf(currentProject);
  if(parent)location.hash='#project/'+parent.id;
  else closeProject();
};
modal.onclick=e=>{
  if(e.target!==modal)return;
  const b=modal.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeProject();
};
$('#menu').onclick=()=>setMenu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',e=>{
  // The menu icon is replaced during the click, so use the original event path.
  if(!e.composedPath().includes($('#menu')))setMenu(false);
});
window.addEventListener('hashchange',route);
window.addEventListener('scroll',markSection,{passive:true});
const form = $('#message-form');
const message = $('#message');
const submit = form.querySelector('button');
let lastSubmission = 0;
const contactText = {
  tr: {
    description:'Proje önerileri, iş fırsatları veya teknik sorular için bana ulaşabilirsin.',
    labels:['Ad Soyad','E-posta','Konu','Mesaj'],
    wait:'Yeni bir mesaj göndermek için 30 saniye bekle.',
    send:'Gönder', pending:'Gönderiliyor…',
    empty:'Lütfen bir mesaj yaz.', success:'Mesajın gönderildi.',
    error:'Mesaj gönderilemedi. Lütfen tekrar dene.'
  },
  en: {
    description:'Get in touch about project ideas, job opportunities or technical questions.',
    labels:['Name','Email','Subject','Message'],
    wait:'Please wait 30 seconds before sending another message.',
    send:'Send', pending:'Sending…',
    empty:'Please enter a message.', success:'Your message was sent.',
    error:'Unable to send your message. Please try again.'
  }
};
function setStatus(state){
  const notice = $('#notice');
  notice.dataset.state = state;
  notice.textContent = contactText[lang][state] || '';
  submit.disabled = state === 'pending';
  submit.textContent = contactText[lang][submit.disabled ? 'pending' : 'send'];
  form.setAttribute('aria-busy',String(submit.disabled));
}
function renderContact(){
  const t = contactText[lang];
  $('#location').innerHTML = icon('pin') + ui[lang].city;
  $('#contact-description').textContent = t.description;
  $('#linkedin').innerHTML = '<span class="linkedin-logo" aria-hidden="true">in</span>LinkedIn';
  $('#email').innerHTML = icon('mail') + $('#email').href.slice(7);
  form.querySelectorAll('label').forEach((label,i)=>label.textContent=t.labels[i]);
  if(message.validity.customError) message.setCustomValidity(t.empty);
  setStatus($('#notice').dataset.state || '');
}
message.oninput = () => message.setCustomValidity(message.value.trim() ? '' : contactText[lang].empty);
form.oninput = () => { if(!submit.disabled) setStatus(''); };
form.onsubmit = async event => {
  event.preventDefault();
  if(submit.disabled) return;
  message.oninput();
  if(!form.reportValidity()) return;
  if(Date.now()-lastSubmission<30000){
    setStatus('wait');
    return;
  }
  const body = new URLSearchParams(new FormData(form));
  body.set('sent_at',new Date().toISOString());
  body.set('message',message.value.trim());
  setStatus('pending');
  try{
    const response = await fetch(form.action,{
      method:'POST', body, headers:{Accept:'application/json'}, signal:AbortSignal.timeout(20000)
    });
    if(response.status===429){
      setStatus('wait');
      return;
    }
    if(!response.ok || (await response.json()).ok!==true) throw new Error('Submission failed');
    lastSubmission=Date.now();
    form.reset();
    setStatus('success');
  }catch{
    setStatus('error');
  }
};

let currentProject;
const viewer=$('#viewer'), stage=$('#stage'), picture=$('#stage img');
$('#switchLang').onclick=()=>{
  $('#languages [data-lang="'+(lang==='tr'?'en':'tr')+'"]').click();
  showDetails(currentProject);
};
let index=0,scale=1,x=0,y=0;
const pointers=new Map();
function refresh(){
  const limitX=Math.max(0,(picture.clientWidth*scale-stage.clientWidth)/2);
  const limitY=Math.max(0,(picture.clientHeight*scale-stage.clientHeight)/2);
  x=Math.max(-limitX,Math.min(limitX,x));
  y=Math.max(-limitY,Math.min(limitY,y));
  picture.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
}
function zoom(factor){
  scale=Math.max(1,Math.min(10,scale*factor));
  refresh();
}
function showImage(i){
  const photos=currentProject.photos.flatMap(photo=>currentProject.id==='gis'&&/^g(3|4|5|6|7|8|10|11|15)_0/.test(photo[0])?[photo,[photo[0].replace('_0','_1'),'Lejant · '+photo[1],'Legend · '+photo[2]]]:[photo]);
  index=(i+photos.length)%photos.length;
  const photo=photos[index];
  picture.src='assets/'+photo[0];
  picture.alt=pick(photo.slice(1));
  $('#caption').textContent=(index+1)+' / '+photos.length+' · '+picture.alt;
  scale=1;
  x=y=0;
  pointers.clear();
  refresh();
}
function openViewer(i){
  const controls=[['‹','Önceki','Previous',()=>showImage(index-1)],['−','Uzaklaştır','Zoom out',()=>zoom(.8)],['+','Yakınlaştır','Zoom in',()=>zoom(1.25)],['⛶','Tam ekran','Fullscreen',()=>document.fullscreenElement?document.exitFullscreen():viewer.requestFullscreen?.().catch(()=>{})],['›','Sonraki','Next',()=>showImage(index+1)],['×','Kapat','Close',()=>viewer.close()]];
  $('#controls').replaceChildren(...controls.map(([symbol,tr,en,action])=>{
    const button=document.createElement('button');
    button.textContent=symbol;
    button.title=pick([tr,en]);
    button.setAttribute('aria-label',button.title);
    button.onclick=action;
    return button;
  }));
  viewer.showModal();
  showImage(i);
}
viewer.onclose=()=>{
  if(document.fullscreenElement===viewer)document.exitFullscreen();
  pointers.clear();
};
viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')showImage(index+(e.key==='ArrowLeft'?-1:1));
  if(e.key==='+'||e.key==='-')zoom(e.key==='+'?1.25:.8);
};
stage.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.15:.87)};
stage.ondblclick=()=>zoom(scale===1?2:0.1);
stage.onpointerdown=e=>{
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,e);
};
stage.onpointermove=e=>{
  const prev=pointers.get(e.pointerId);
  if(!prev)return;
  const other=[...pointers.values()].find(p=>p.pointerId!==e.pointerId);
  if(other){
    const distance=p=>Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY);
    if(distance(prev)>0)zoom(distance(e)/distance(prev));
  }else{
    x+=e.clientX-prev.clientX;
    y+=e.clientY-prev.clientY;
    refresh();
  }
  pointers.set(e.pointerId,e);
};
stage.onlostpointercapture=e=>pointers.delete(e.pointerId);
picture.onload=refresh;
$('#project article').onclick=e=>{
  const button=e.target.closest('[data-photo]');
  if(button)openViewer([...$('#project article').querySelectorAll('figure img')].indexOf(e.target.matches('img')?e.target:button.querySelector('img')));
  if(e.target.closest('.backProject'))closeProject();
};
function translateAnalytics(){
  $('#analytics-settings').textContent=pick(['İstatistik tercihleri','Analytics preferences']);
  $('#analytics-choice p').textContent=pick([
    'Ziyaretçi sayısını ölçmek için Google Analytics çerezlerine izin veriyor musun?',
    'Allow Google Analytics cookies to count visitors?'
  ]);
  $('#analytics-allow').textContent=pick(['İzin ver','Allow']);
  $('#analytics-deny').textContent=pick(['Reddet','Decline']);
}
function setupAnalytics(){
  const panel=$('#analytics-choice');
  if(!panel || location.hostname!=='goktugballioglu.github.io')return;
  const key='portfolio-analytics';
  const id='G-KGNRMJWHGP';
  let choice;
  try{choice=localStorage.getItem(key)}catch{return}
  function start(){
    if(document.getElementById('analytics-tag'))return;
    window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments)}
    gtag('js',new Date());
    gtag('config',id,{
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      page_location:location.origin+location.pathname
    });
    const tag=document.createElement('script');
    tag.id='analytics-tag';
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(tag);
  }
  function choose(allow){
    try{localStorage.setItem(key,allow?'yes':'no')}catch{}
    panel.hidden=true;
    if(allow)start();
    else{
      window['ga-disable-'+id]=true;
      for(const name of ['_ga','_ga_'+id.slice(2)])document.cookie=name+'=; Max-Age=0; Path=/; Secure';
    }
  }
  const settings=$('#analytics-settings');
  settings.hidden=false;
  settings.onclick=()=>{panel.hidden=false;$('#analytics-deny').focus()};
  $('#analytics-allow').onclick=()=>choose(true);
  $('#analytics-deny').onclick=()=>choose(false);
  if(choice==='yes')start();
  else if(choice!=='no')panel.hidden=false;
}
display();
document.documentElement.classList.add('interactive');
route();
setupAnalytics();

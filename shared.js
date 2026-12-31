'use strict';
/* Date Bloom v4 — shared shell for every page: nav, search, command palette,
   settings, stats, seasonal banner. Loaded after script.js (core data/logic). */
const V4={
 fa:{calendar:'تقویم',about:'درباره‌ش',search:'جستجو… (Ctrl+K)',searchPh:'ایده، خاطره، سؤال، صفحه…',
  palette:'هرجا می‌خوای برو، هرچی می‌خوای پیدا کن',recent:'تازه‌ها',pages:'صفحه‌ها',idea:'ایده‌ی قرار',
  memory:'خاطره',question:'کارت گفت‌وگو',action:'کار سریع',noResult:'چیزی پیدا نشد. یه کلمه‌ی دیگه؟',
  seasonal:{spring:'بهاره؛ شکوفه‌ها منتظر عکس دونفره‌تونن 🌸',summer:'تابستونه؛ بستنی و غروب، همین امروز 🍦',
   autumn:'پاییزه؛ برگا زیر پا، دستا تو دست هم 🍂',winter:'زمستونه؛ شکلات داغ و یه فیلم خوب 🍫'},
  dateOfDay:'قرارِ امروز، به انتخاب دفترچه',useIdea:'با همین قرار بچین',shareCard:'کارتش رو بساز',
  stats:'دفترچه‌تون تا امروز',streakL:'روز زنجیره',pollsL:'قرار چیده‌شده',respL:'جواب رسیده',
  memL:'خاطره',jarL:'چیز خوب تو شیشه',checkL:'چک‌این هفتگی',moodL:'روز حال‌وهوا',
  settings:'تنظیمات دفترچه',themeL:'تم',styleL:'سبک دیزاین',langL:'زبان',motionL:'حرکت کمتر',
  trailL:'دنباله‌ی قلب موس',dataL:'داده‌های این مرورگر',exportL:'دانلود پشتیبان JSON',
  importL:'برگردون از فایل',resetL:'همه‌چیز رو پاک کن',resetAsk:'واقعاً همه‌ی داده‌های دفترچه روی این مرورگر پاک بشه؟',
  resetDone:'پاک شد. دفترچه‌ی تازه، از اول.',on:'روشن',off:'خاموش',
  pageTitle:{care:'هواشو داشته باش',ideas:'ایده ندارم!',memories:'خاطره‌ها',calendar:'تقویم‌تون',about:'این دفترچه چیه؟'},
  pageSub:{care:'رابطه فقط قرار نیست؛ وسط هفته هم هست. این صفحه برای همون روزاست.',
   ideas:'شصت‌وچهار ایده، یه چرخ، و کارت‌هایی برای حرف زدن. یکی رو انتخاب کن، بقیه‌ش با ما.',
   memories:'عکسای پولارویدیِ بدون عکس. چی شد، کجا بودید، چی‌ش یادت مونده؟',
   calendar:'روزایی که نباید یادت بره، قرارایی که چیدید، و چند روزه با همید.',
   about:'قصه‌ی دفترچه، لینک‌ها چطور کار می‌کنن، و راستش رو درباره‌ی حریم خصوصی.'},
  storyT:'قصه‌ش کوتاهه',story:'یه نفر خسته شد از «کجا بریم؟» — «هرجا تو بگی». پس این دفترچه ساخته شد: قرار رو می‌چینی، لینک رو می‌فرستی، اون رتبه‌بندی می‌کنه و جواب برمی‌گرده. بقیه‌ی صفحه‌ها هم برای روزای عادیه؛ شیشه‌ی چیزای خوب، خاطره‌ها، تقویم. دو بلاب بالای صفحه هم از اول بودن؛ اسم ندارن هنوز، شاید شما براشون بذارید.',
  howT:'لینک‌ها چطور کار می‌کنن؟',how:'سروری نیست که نظرسنجی رو نگه داره. خودِ قرار — اسم‌ها، جاها، روزها — داخل لینک کد می‌شه (آخر لینک، بعد از #). اون بازش می‌کنه، انتخاب می‌کنه، و جوابش هم به شکل یه لینک برمی‌گرده. یعنی لینک رو هرکی داشته باشه می‌تونه ببینتش؛ فقط برای همون یه نفر بفرست. لینک‌های نسخه‌های قبلی هم همچنان باز می‌شن.',
  privT:'حریم خصوصی، راستشو بگم',priv:'هیچ اکانتی نیست، هیچ‌چیز آپلود نمی‌شه، تبلیغی هم نیست. خاطره‌ها و بقیه‌ی چیزا فقط توی حافظه‌ی همین مرورگره (localStorage). دو استثنای کوچیک: فونت‌ها از گوگل میان و تصویر QR از یه سرویس بیرونی ساخته می‌شه؛ بدون اونا هم همه‌چیز کار می‌کنه. پشتیبان JSON رو گهگاهی بگیر، برای روز مبادا.',
  faqT:'سؤالای همیشگی',faq:[['جوابش رو کجا می‌بینم؟','لینک جواب رو که باز کنی، بلیت قرار رو می‌بینی: انتخابش، روزش، شمارش معکوس و چک‌لیست. روی همون دستگاه هم جمع می‌شن و توی «جوابا چی می‌گن» تحلیلشون رو می‌بینی.'],
   ['اگه لینک رو گم کنم؟','قرارای چیده‌شده روی همون دستگاه ذخیره می‌شن و زیر فرم ساخت قرار هستن. ولی اگه مرورگر رو پاک کنی، رفتن. پشتیبان بگیر.'],
   ['روی گوشی نصب می‌شه؟','آره، PWA هست. از منوی مرورگر «Add to Home Screen» رو بزن؛ آفلاین هم باز می‌شه.'],
   ['داده‌م بین گوشی و لپ‌تاپ همگام می‌شه؟','نه، سرور نداریم. با پشتیبان JSON می‌تونی دستی منتقلش کنی.']],
  actPoll:'قرار جدید بچین',actCare:'یه مأموریت کوچیک امروز',actIdea:'چرخ ایده رو بچرخون',
  actMem:'خاطره‌ی تازه بنویس',actCal:'تقویم رو ببین',actTheme:'تم رو عوض کن'},
 en:{calendar:'Calendar',about:'About',search:'Search… (Ctrl+K)',searchPh:'Ideas, memories, questions, pages…',
  palette:'Go anywhere, find anything',recent:'Recent',pages:'Pages',idea:'Date idea',
  memory:'Memory',question:'Conversation card',action:'Quick action',noResult:'Nothing found. Another word?',
  seasonal:{spring:'Spring: the blossoms are waiting for a photo of you two 🌸',summer:'Summer: ice cream at sunset, today 🍦',
   autumn:'Autumn: leaves underfoot, hands together 🍂',winter:'Winter: hot chocolate and a good film 🍫'},
  dateOfDay:'Today’s date, picked by the notebook',useIdea:'Plan with this one',shareCard:'Make its card',
  stats:'Your notebook so far',streakL:'day streak',pollsL:'dates lined up',respL:'answers back',
  memL:'memories',jarL:'good things in the jar',checkL:'weekly check-ins',moodL:'mood days',
  settings:'Notebook settings',themeL:'Theme',styleL:'Design style',langL:'Language',motionL:'Less motion',
  trailL:'Cursor heart trail',dataL:'Data in this browser',exportL:'Download JSON backup',
  importL:'Restore from file',resetL:'Erase everything',resetAsk:'Really erase all notebook data in this browser?',
  resetDone:'Erased. A fresh notebook, from page one.',on:'On',off:'Off',
  pageTitle:{care:'Look after them',ideas:'No ideas!',memories:'Memories',calendar:'Your calendar',about:'What is this notebook?'},
  pageSub:{care:'A relationship is not just dates; it is midweek too. This page is for those days.',
   ideas:'Sixty-four ideas, one wheel, and cards for talking. Pick one; we handle the rest.',
   memories:'Polaroids without photos. What happened, where were you, what stuck?',
   calendar:'Days you must not forget, dates you lined up, and how long you have been together.',
   about:'The notebook’s story, how the links work, and the honest privacy bit.'},
  storyT:'The story is short',story:'Someone got tired of “where to?” — “wherever you want”. So this notebook got made: you line up a date, send a link, they rank it and an answer comes back. The other pages are for ordinary days; the jar of good things, memories, the calendar. The two blobs up top were here from the start; they still have no names — maybe you will name them.',
  howT:'How do the links work?',how:'There is no server holding your poll. The date itself — names, places, days — is encoded inside the link (at the end, after the #). They open it, choose, and their answer returns as another link. So anyone holding a link can read it; send it to that one person. Links from older versions still open.',
  privT:'Privacy, honestly',priv:'No account, nothing uploaded, no ads. Memories and the rest live only in this browser’s storage (localStorage). Two small exceptions: fonts come from Google and the QR image is made by an outside service; everything works without them. Take a JSON backup now and then, for a rainy day.',
  faqT:'Usual questions',faq:[['Where do I see their answer?','Open the answer link and you get the date ticket: their pick, the day, a countdown and a checklist. Answers also gather on that device, with analytics under the poll form.'],
   ['What if I lose the link?','Dates you lined up are saved on that device, under the poll form. Clear the browser and they are gone, though. Take a backup.'],
   ['Can I install it on my phone?','Yes, it is a PWA. Use “Add to Home Screen” in your browser menu; it opens offline too.'],
   ['Does my data sync between phone and laptop?','No — no server. Move it by hand with the JSON backup.']],
  actPoll:'Line up a new date',actCare:'Today’s tiny mission',actIdea:'Spin the idea wheel',
  actMem:'Write a new memory',actCal:'See the calendar',actTheme:'Change the theme'}};
const v4=k=>(V4[lang]&&V4[lang][k])||V4.en[k]||k;
const PAGE=(document.body.dataset.page||'home');
const PAGES=[['home','index.html','🏠'],['poll','index.html#poll','💌'],['care','care.html','💗'],
 ['ideas','ideas.html','🎡'],['memories','memories.html','📸'],['calendar','calendar.html','🗓️'],['about','about.html','📜']];
const pageLabel=v=>v==='calendar'?v4('calendar'):v==='about'?v4('about'):t(v);

/* ---- nav: labels, active state, search button ---- */
function renderNav(){
 document.querySelectorAll('#tabs button').forEach(b=>{
  const v=b.dataset.view;b.textContent=pageLabel(v);
  const active=v===PAGE||(PAGE==='home'&&v==='home');
  b.classList.toggle('active',active);
  if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const pt=document.querySelector('[data-page-title]'),ps=document.querySelector('[data-page-sub]');
 if(pt)pt.textContent=v4('pageTitle')[PAGE]||'';if(ps)ps.textContent=v4('pageSub')[PAGE]||'';
 document.title=(PAGE==='home'?'Date Bloom 💘':(v4('pageTitle')[PAGE]||'Date Bloom')+' · Date Bloom 💘');
 const sb=document.querySelector('#searchBtn');
 if(sb)sb.textContent='🔎 '+v4('search');
}
(function(){
 const actions=document.querySelector('.top-actions');
 if(actions&&!document.querySelector('#searchBtn')){
  const b=document.createElement('button');b.className='pill';b.type='button';b.id='searchBtn';
  b.onclick=()=>openPalette();actions.prepend(b)}
 /* recently viewed pages */
 const recent=store.get('recentPages',[]).filter(x=>x!==PAGE);
 recent.unshift(PAGE);store.set('recentPages',recent.slice(0,5));
})();

/* ---- global search + command palette ---- */
function searchIndex(){
 const items=[];
 PAGES.forEach(([v,href,icon])=>items.push({kind:'page',icon,label:pageLabel(v),href,
  hay:(pageLabel(v)+' '+v).toLowerCase()}));
 PLACES.forEach(p=>items.push({kind:'idea',icon:p.icon,label:placeName(p),
  href:'ideas.html#idea-'+p.id,hay:(p.fa+' '+p.en+' '+p.vibe).toLowerCase()}));
 store.get('memories',[]).forEach(m=>items.push({kind:'memory',icon:'📸',
  label:m.title||m.date,href:'memories.html',hay:((m.title||'')+' '+(m.text||'')+' '+((m.tags||[]).join(' '))).toLowerCase()}));
 DECK[lang].forEach(q=>items.push({kind:'question',icon:'💬',label:q,href:'ideas.html',hay:q.toLowerCase()}));
 Object.values(QDECK[lang]).flat().forEach(q=>items.push({kind:'question',icon:'💬',label:q,href:'ideas.html',hay:q.toLowerCase()}));
 [['actPoll','index.html#poll','💌'],['actCare','care.html','🎯'],['actIdea','ideas.html','🎡'],
  ['actMem','memories.html','📸'],['actCal','calendar.html','🗓️']]
  .forEach(([k,href,icon])=>items.push({kind:'action',icon,label:v4(k),href,hay:v4(k).toLowerCase()}));
 return items;
}
let paletteItems=[],paletteSel=0;
function openPalette(){
 const host=document.querySelector('#v3Overlays');if(!host)return;
 host.innerHTML=`<div class="v3-backdrop palette-backdrop" role="dialog" aria-modal="true" aria-label="${esc(v4('palette'))}">
  <div class="v3-sheet palette"><span class="tape" aria-hidden="true"></span>
  <h2>🔎 ${esc(v4('palette'))}</h2>
  <input id="paletteInput" type="search" placeholder="${esc(v4('searchPh'))}" autocomplete="off">
  <div id="paletteResults" class="palette-results" role="listbox"></div></div></div>`;
 const input=document.querySelector('#paletteInput');
 const draw=()=>{
  const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const q=norm(input.value.trim());
  const all=searchIndex();
  paletteItems=q?all.filter(x=>norm(x.hay).includes(q)||norm(x.label).includes(q)).slice(0,14)
   :[...store.get('recentPages',[]).map(v=>all.find(x=>x.kind==='page'&&x.href.startsWith(v==='home'||v==='poll'?'index':v))).filter(Boolean),
     ...all.filter(x=>x.kind==='action')].slice(0,12);
  paletteSel=0;
  document.querySelector('#paletteResults').innerHTML=paletteItems.length
   ?paletteItems.map((x,i)=>`<button type="button" role="option" data-i="${i}" class="${i===0?'sel':''}">
     <span>${x.icon}</span><b>${esc(x.label)}</b><small>${esc(v4(x.kind==='page'?'pages':x.kind))}</small></button>`).join('')
   :`<p class="muted">${esc(v4('noResult'))}</p>`;
  document.querySelectorAll('#paletteResults button').forEach(b=>b.onclick=()=>choosePalette(+b.dataset.i))};
 input.addEventListener('input',draw);
 input.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();
   paletteSel=(paletteSel+(e.key==='ArrowDown'?1:-1)+paletteItems.length)%Math.max(1,paletteItems.length);
   document.querySelectorAll('#paletteResults button').forEach((b,i)=>b.classList.toggle('sel',i===paletteSel))}
  if(e.key==='Enter'&&paletteItems.length)choosePalette(paletteSel)});
 host.querySelector('.palette-backdrop').addEventListener('click',e=>{
  if(e.target.classList.contains('palette-backdrop'))closeOverlays()});
 draw();input.focus();
}
function choosePalette(i){
 const x=paletteItems[i];if(!x)return;
 const recent=store.get('recentSearch',[]).filter(r=>r.label!==x.label);
 recent.unshift({label:x.label,href:x.href,icon:x.icon});store.set('recentSearch',recent.slice(0,6));
 closeOverlays();
 const go=()=>{location.href=x.href};
 if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  document.startViewTransition(go);else go();
}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette()}});

/* ---- seasonal banner + date of the day + stats (home) ---- */
function dateOfDay(){
 const day=Math.floor(Date.now()/864e5);
 return PLACES[day%PLACES.length];
}
function renderStatsInto(el){
 if(!el)return;
 const hist=store.get('checkins',[]);
 const cells=[[streak(),v4('streakL')],[store.get('polls',[]).length,v4('pollsL')],
  [store.get('responses',[]).length,v4('respL')],[store.get('memories',[]).length,v4('memL')],
  [store.get('jar',[]).length,v4('jarL')],[hist.length,v4('checkL')],
  [Object.keys(store.get('moods',{})).length,v4('moodL')]];
 el.innerHTML=`<article class="card glass"><h3>📊 ${esc(v4('stats'))}</h3>
  <div class="stat-grid stats-wide">${cells.map(([n,l])=>
   `<div class="stat"><b>${n}</b>${esc(l)}</div>`).join('')}</div>
  ${hist.length?`<div class="chart">${hist.slice(-10).map(h=>
   `<i style="height:${h.score/25*100}%"><small>${h.score}</small></i>`).join('')}</div>`:''}
 </article>`;
}
function shareIdeaCard(p){
 const c=document.createElement('canvas');c.width=900;c.height=1150;const x=c.getContext('2d');
 x.fillStyle='#f7ead9';x.fillRect(0,0,900,1150);
 x.fillStyle='#fffaf0';x.beginPath();x.roundRect(70,150,760,800,36);x.fill();
 x.strokeStyle='#33231d';x.lineWidth=4;x.stroke();
 x.fillStyle='#33231d';x.textAlign='center';x.font='150px serif';x.fillText(p.icon,450,430);
 x.font='bold 66px system-ui';x.fillText(placeName(p),450,580);
 x.font='40px system-ui';x.fillStyle='#8c2f39';
 x.fillText(v4('dateOfDay'),450,670);
 x.fillStyle='#33231d';x.font='38px system-ui';
 x.fillText('Date Bloom 💘',450,1020);
 c.toBlob(b=>{if(!b)return;
  if(navigator.share&&navigator.canShare){
   const f=new File([b],'date-bloom-today.png',{type:'image/png'});
   if(navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Date Bloom 💘'}).catch(()=>{});return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);
  a.download='date-bloom-today.png';a.click();URL.revokeObjectURL(a.href)});
}
function renderHome4(){
 const el=document.querySelector('#v4Home');if(!el)return;
 const p=dateOfDay(),recent=store.get('recentSearch',[]);
 el.innerHTML=`
 <div class="season-banner glass" role="note"><span class="tape" aria-hidden="true"></span>
  ${esc(v4('seasonal')[season()])}</div>
 <article class="card glass date-of-day"><span class="sticker sticker-c" aria-hidden="true">✦</span>
  <h3>🌸 ${esc(v4('dateOfDay'))}</h3>
  <div class="dod"><span class="cover dod-cover">${sceneSvg(p)}</span>
   <div><b class="dod-name">${p.icon} ${esc(placeName(p))}</b>
   <p class="tags">${esc(VIBES[lang][p.vibe]||'')} · ${esc(BUDGETS[lang][p.budget]||'')}</p>
   <div class="row wrap"><button class="btn small primary" id="dodUse" type="button">${esc(v4('useIdea'))}</button>
   <button class="btn small ghost" id="dodCard" type="button">🖼️ ${esc(v4('shareCard'))}</button></div></div></div>
  ${recent.length?`<p class="muted recent-line">${esc(v4('recent'))}: ${recent.slice(0,4).map(r=>
   `<a href="${esc(r.href)}">${r.icon||''} ${esc(r.label)}</a>`).join(' · ')}</p>`:''}
 </article><div id="v4Stats"></div>`;
 document.querySelector('#dodUse').onclick=()=>{
  selPlaces.add(p.id);goto('poll');wizStep=2;renderWizard();renderPlaces();
  toast('📍 '+placeName(p))};
 document.querySelector('#dodCard').onclick=()=>shareIdeaCard(p);
 renderStatsInto(document.querySelector('#v4Stats'));
}

/* ---- about: story, how, privacy, FAQ, settings ---- */
function renderAbout(){
 const el=document.querySelector('#v4About');if(!el)return;
 el.innerHTML=`<div class="grid2">
  <article class="card glass"><h3>📖 ${esc(v4('storyT'))}</h3><p>${esc(v4('story'))}</p></article>
  <article class="card glass"><h3>💌 ${esc(v4('howT'))}</h3><p>${esc(v4('how'))}</p></article>
  <article class="card glass"><h3>🔒 ${esc(v4('privT'))}</h3><p>${esc(v4('priv'))}</p></article>
  <article class="card glass"><h3>❓ ${esc(v4('faqT'))}</h3>
   ${v4('faq').map(([q,a])=>`<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </article></div><div id="v4Settings"></div>`;
 renderSettings();
}
function renderSettings(){
 const el=document.querySelector('#v4Settings');if(!el)return;
 const themeSel=document.querySelector('#themeSel'),styleSel=document.querySelector('#styleSel');
 const motion=store.get('motion',false),trail=store.get('trail',true);
 el.innerHTML=`<article class="card glass settings"><h3>⚙️ ${esc(v4('settings'))}</h3>
  <div class="setting-row"><span>${esc(v4('themeL'))}</span>
   <select id="setTheme">${[...themeSel.options].map(o=>
    `<option value="${o.value}" ${o.value===themeSel.value?'selected':''}>${esc(o.text)}</option>`).join('')}</select></div>
  <div class="setting-row"><span>${esc(v4('styleL'))}</span>
   <select id="setStyle">${[...styleSel.options].map(o=>
    `<option value="${o.value}" ${o.value===styleSel.value?'selected':''}>${esc(o.text)}</option>`).join('')}</select></div>
  <div class="setting-row"><span>${esc(v4('langL'))}</span>
   <button class="btn small" id="setLang" type="button">${lang==='fa'?'English':'فارسی'}</button></div>
  <div class="setting-row"><span>${esc(v4('motionL'))}</span>
   <button class="btn small" id="setMotion" type="button" aria-pressed="${motion}">${motion?v4('on'):v4('off')}</button></div>
  <div class="setting-row"><span>${esc(v4('trailL'))}</span>
   <button class="btn small" id="setTrail" type="button" aria-pressed="${trail}">${trail?v4('on'):v4('off')}</button></div>
  <h4>${esc(v4('dataL'))}</h4>
  <div class="row wrap"><button class="btn small primary" id="setExport" type="button">💾 ${esc(v4('exportL'))}</button>
   <label class="btn small" style="margin:0">${esc(v4('importL'))}
    <input id="setImport" type="file" accept="application/json" hidden></label>
   <button class="btn small ghost danger" id="setReset" type="button">🗑️ ${esc(v4('resetL'))}</button></div>
 </article>`;
 document.querySelector('#setTheme').onchange=e=>{
  themeSel.value=e.target.value;themeSel.dispatchEvent(new Event('change'))};
 document.querySelector('#setStyle').onchange=e=>{
  styleSel.value=e.target.value;styleSel.dispatchEvent(new Event('change'))};
 document.querySelector('#setLang').onclick=()=>document.querySelector('#langBtn').click();
 document.querySelector('#setMotion').onclick=()=>{
  store.set('motion',!store.get('motion',false));applyMotion();renderSettings()};
 document.querySelector('#setTrail').onclick=()=>{
  store.set('trail',!store.get('trail',true));renderSettings()};
 document.querySelector('#setExport').onclick=()=>{
  const data={app:'date-bloom',version:4,exportedAt:new Date().toISOString(),data:{}};
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
   if(k&&k.startsWith('bloom:')){try{data.data[k.slice(6)]=JSON.parse(localStorage.getItem(k))}catch(e){}}}
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  a.download='date-bloom-backup.json';a.click();URL.revokeObjectURL(a.href)};
 document.querySelector('#setImport').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  f.text().then(txt=>{try{const parsed=JSON.parse(txt);
   Object.entries(parsed.data||parsed).forEach(([k,v])=>store.set(k,v));
   toast(t('saved'));location.reload()}catch(err){toast('⚠️ JSON')}})};
 document.querySelector('#setReset').onclick=()=>{
  if(!confirm(v4('resetAsk')))return;
  Object.keys(localStorage).filter(k=>k.startsWith('bloom:'))
   .forEach(k=>localStorage.removeItem(k));
  toast(v4('resetDone'));setTimeout(()=>location.href='index.html',700)};
}
function applyMotion(){
 document.body.classList.toggle('less-motion',!!store.get('motion',false));
}

/* ---- wire up + re-render on language change ---- */
function renderShared(){renderNav();renderHome4();renderAbout();applyMotion();
 renderStatsInto(document.querySelector('#v4StatsPage'))}
document.querySelector('#langBtn').addEventListener('click',()=>setTimeout(renderShared,0));
renderShared();

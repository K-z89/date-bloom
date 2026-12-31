'use strict';
/* Date Bloom — no server: polls/responses travel inside URL hash; care data in localStorage. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('bloom:'+k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem('bloom:'+k,JSON.stringify(v))}catch(e){}}};
let lang=store.get('lang','fa');
const T={
 fa:{tagline:'قرارهای ناز، رابطه‌ی گرم‌تر 🌸',home:'🏠 خونه',poll:'💌 ساخت قرار',care:'💗 مراقبت',ideas:'🎡 ایده‌ها',memories:'📸 خاطره‌ها',
 heroTitle:'یه قرار ناز بساز، لینکش رو بفرست 💘',heroText:'مکان و روزها رو انتخاب کن، لینک اختصاصی بساز و برای عشقت بفرست؛ اون انتخاب می‌کنه و جوابش با یه لینک برمی‌گرده. بقیه‌ی اپ هم برای مراقبت بهتر از رابطه‌ست.',
 heroCta:'💌 ساخت لینک قرار',heroCta2:'🎡 ایده‌ی قرار بده',
 honest:'🔒 بدون سرور و اکانت: اطلاعات نظرسنجی داخل خود لینکه و جواب با لینک پاسخ برمی‌گرده. داده‌های مراقبت فقط توی مرورگر خودت می‌مونه.',
 dailyTitle:'🌷 قدردانی امروز',dailySave:'ذخیره کن',saved:'ذخیره شد 💗',dailyPh:'امروز برای چی ازش ممنونی؟',
 complimentTitle:'✨ تعریف تصادفی',complimentBtn:'یه تعریف دیگه',copy:'کپی',copied:'کپی شد 📋',
 moodTitle:'🫶 حال‌وهوای امروز',moodMe:'حال من',moodPartner:'حال اون',
 countTitle:'⏳ شمارش معکوس‌های مهم',countName:'مثلاً سالگردمون',add:'افزودن',daysLeft:'روز مونده',today:'امروزه! 🎉',passed:'گذشته',
 pollTitle:'💌 نظرسنجی قرار بساز',pollSub:'چند مکان و چند روز انتخاب کن؛ لینک اختصاصی ساخته می‌شه.',
 yourName:'اسم تو',partnerName:'اسم اون (اختیاری)',question:'سؤالت',questionPh:'کجا بریم عشقم؟ 🥺',
 pickPlaces:'📍 مکان‌ها (حداقل یکی)',pickDays:'🗓️ روزها (حداقل یکی)',note:'یادداشت (اختیاری)',notePh:'یه جمله‌ی ناز بنویس…',
 customPlacePh:'مکان دلخواه…',customDayAdd:'افزودن روز',createLink:'✨ ساخت لینک اختصاصی',
 needPlace:'حداقل یه مکان انتخاب کن 📍',needDay:'حداقل یه روز انتخاب کن 🗓️',
 linkReady:'لینک آماده‌ست! بفرستش براش 💌',share:'اشتراک‌گذاری',preview:'پیش‌نمایش',
 haveResponse:'📬 لینک یا کد پاسخ رو داری؟',responsePh:'لینک پاسخ رو اینجا بچسبون…',open:'باز کن',
 savedPolls:'نظرسنجی‌های ذخیره‌شده روی این دستگاه',
 quizTitle:'💞 زبان عشق اون چیه؟',quizStart:'شروع تست کوتاه',quizResult:'زبان عشق غالب:',quizAgain:'دوباره',
 jarTitle:'🫙 شیشه‌ی قدردانی',jarPh:'یه چیز خوب بنویس…',jarDraw:'یه دونه بردار',jarEmpty:'شیشه خالیه، یه قدردانی بنداز توش 🌸',
 remindTitle:'🔔 یادآورهای مراقبت',remindPh:'یادآور جدید…',
 bucketTitle:'🪣 لیست آرزوهای مشترک',bucketPh:'یه آرزوی مشترک…',
 apologyTitle:'🕊️ سازنده‌ی پیام عذرخواهی',apologyWhat:'برای چی؟',apologyFeel:'اون چه حسی داشته؟',apologyFix:'چطور جبران می‌کنی؟',apBuild:'بسازش',
 giftTitle:'🎁 ایده‌ی هدیه',occasion:'مناسبت',budget:'بودجه',personality:'تیپ شخصیتی',giftBtn:'ایده بده',
 genTitle:'🎡 چرخ ایده‌ی قرار',vibe:'حال‌وهوا',weather:'هوا',genBtn:'بچرخون!',genNone:'با این فیلترها ایده‌ای پیدا نشد، یکی رو عوض کن 🌸',
 deckTitle:'💬 کارت‌های گفت‌وگو',shuffle:'شانسی',
 allIdeas:'🌈 همه‌ی ایده‌های قرار',memoryTitle:'📸 خط زمانی خاطره‌ها',memTitlePh:'عنوان خاطره',memTextPh:'چی شد؟ کجا بودین؟ چه حسی داشت؟',
 footer:'ساخته‌شده با 💗 — بدون سرور؛ لینک‌ها داده رو با خودشون می‌برن.',
 inviteFrom:'یه دعوت ناز از',inviteQ:'کجا و کی بریم؟',rankHint:'مکان‌ها رو به ترتیب علاقه بزن (اولی = محبوب‌ترین) 👇',
 dayHint:'روزهایی که می‌تونی بیای رو انتخاب کن 👇',yourNote:'یادداشتت برای اون',yourNotePh:'یه جمله‌ی ناز…',
 moodNow:'الان چه حسی داری؟',excitement:'چقدر هیجان‌زده‌ای؟',sendAnswer:'💘 ساخت لینک پاسخ',
 answerReady:'جوابت آماده‌ست! این لینک رو برگردون براش 💌',needRank:'حداقل یه مکان انتخاب کن 📍',needDayAns:'حداقل یه روز انتخاب کن 🗓️',
 dashTitle:'🎉 جواب رسید!',chosenPlace:'مکان انتخابی',chosenDay:'روز انتخابی',theirNote:'یادداشتش',theirMood:'حالش',exciteLevel:'هیجانش',
 countdown:'تا قرار مونده',addCal:'📅 افزودن به تقویم (.ics)',checklist:'✅ چک‌لیست قرار',
 all:'همه',custom:'دلخواه',delete:'حذف'},
 en:{tagline:'Cute dates, warmer relationship 🌸',home:'🏠 Home',poll:'💌 Date poll',care:'💗 Care',ideas:'🎡 Ideas',memories:'📸 Memories',
 heroTitle:'Make a cute date, send the link 💘',heroText:'Pick places and days, generate your personal link and send it to your love; they choose and reply with a response link. The rest of the app helps you care for the relationship.',
 heroCta:'💌 Create date link',heroCta2:'🎡 Give me an idea',
 honest:'🔒 No server, no account: poll data lives inside the link itself and answers return via a response link. Care data stays only in your browser.',
 dailyTitle:'🌷 Today’s appreciation',dailySave:'Save',saved:'Saved 💗',dailyPh:'What are you grateful for today?',
 complimentTitle:'✨ Random compliment',complimentBtn:'Another one',copy:'Copy',copied:'Copied 📋',
 moodTitle:'🫶 Today’s mood check-in',moodMe:'My mood',moodPartner:'Their mood',
 countTitle:'⏳ Important countdowns',countName:'e.g. Our anniversary',add:'Add',daysLeft:'days left',today:'It’s today! 🎉',passed:'passed',
 pollTitle:'💌 Create a date poll',pollSub:'Pick a few places and days; a personal link is generated.',
 yourName:'Your name',partnerName:'Their name (optional)',question:'Your question',questionPh:'Where shall we go, love? 🥺',
 pickPlaces:'📍 Places (at least one)',pickDays:'🗓️ Days (at least one)',note:'Note (optional)',notePh:'Write a cute line…',
 customPlacePh:'Custom place…',customDayAdd:'Add day',createLink:'✨ Create my link',
 needPlace:'Pick at least one place 📍',needDay:'Pick at least one day 🗓️',
 linkReady:'Your link is ready! Send it to them 💌',share:'Share',preview:'Preview',
 haveResponse:'📬 Got a response link or code?',responsePh:'Paste the response link…',open:'Open',
 savedPolls:'Polls saved on this device',
 quizTitle:'💞 What is their love language?',quizStart:'Start short quiz',quizResult:'Dominant love language:',quizAgain:'Retake',
 jarTitle:'🫙 Gratitude jar',jarPh:'Write something sweet…',jarDraw:'Draw one',jarEmpty:'Jar is empty — drop a gratitude in 🌸',
 remindTitle:'🔔 Care reminders',remindPh:'New reminder…',
 bucketTitle:'🪣 Shared bucket list',bucketPh:'A shared wish…',
 apologyTitle:'🕊️ Apology note builder',apologyWhat:'What happened?',apologyFeel:'How did they feel?',apologyFix:'How will you make it right?',apBuild:'Build it',
 giftTitle:'🎁 Gift idea finder',occasion:'Occasion',budget:'Budget',personality:'Personality',giftBtn:'Find ideas',
 genTitle:'🎡 Date idea wheel',vibe:'Vibe',weather:'Weather',genBtn:'Spin!',genNone:'No idea matches those filters — change one 🌸',
 deckTitle:'💬 Conversation starters',shuffle:'Shuffle',
 allIdeas:'🌈 All date ideas',memoryTitle:'📸 Memory timeline',memTitlePh:'Memory title',memTextPh:'What happened? Where? How did it feel?',
 footer:'Made with 💗 — no server; links carry their own data.',
 inviteFrom:'A cute invitation from',inviteQ:'Where and when shall we go?',rankHint:'Tap places in order of love (first = favorite) 👇',
 dayHint:'Pick the days you can make it 👇',yourNote:'Your note for them',yourNotePh:'A cute line…',
 moodNow:'How do you feel right now?',excitement:'How excited are you?',sendAnswer:'💘 Create response link',
 answerReady:'Your answer is ready! Send this link back 💌',needRank:'Pick at least one place 📍',needDayAns:'Pick at least one day 🗓️',
 dashTitle:'🎉 The answer arrived!',chosenPlace:'Chosen place',chosenDay:'Chosen day',theirNote:'Their note',theirMood:'Their mood',exciteLevel:'Their excitement',
 countdown:'Until the date',addCal:'📅 Add to calendar (.ics)',checklist:'✅ Date checklist',
 all:'All',custom:'Custom',delete:'Delete'}};
const t=k=>(T[lang]&&T[lang][k])||T.en[k]||k;
const PLACES=[
 ['cafe','☕','کافه‌ی دنج','Cozy café','cozy','low','indoor'],['picnic','🧺','پیک‌نیک','Picnic','nature','low','sunny'],
 ['cinema','🎬','سینما','Cinema','fun','mid','indoor'],['museum','🏛️','موزه','Museum','culture','mid','indoor'],
 ['rooftop','🌆','روف‌تاپ','Rooftop','romantic','high','sunny'],['beach','🏖️','ساحل','Beach','nature','mid','sunny'],
 ['bookstore','📚','کتاب‌فروشی','Bookstore','cozy','low','indoor'],['cooking','👩‍🍳','آشپزی با هم','Cooking together','cozy','mid','indoor'],
 ['game','🎲','شب بازی','Game night','fun','low','indoor'],['concert','🎤','کنسرت','Concert','fun','high','any'],
 ['walk','🌿','پیاده‌روی طبیعت','Nature walk','nature','low','sunny'],['dessert','🍰','قرار دسر','Dessert date','romantic','low','any'],
 ['photo','📸','پیاده‌روی عکاسی','Photo walk','culture','low','sunny'],['arcade','🕹️','آرکید','Arcade','fun','mid','indoor'],
 ['spa','🧖','اسپا و آرامش','Spa day','romantic','high','indoor'],['stars','🔭','تماشای ستاره‌ها','Stargazing','romantic','low','sunny'],
 ['market','🛍️','بازارگردی','Market stroll','culture','mid','any'],['baking','🧁','شیرینی‌پزی','Baking together','cozy','low','indoor'],
 ['boat','⛵','قایق‌سواری','Boat ride','nature','high','sunny'],['karaoke','🎶','کارائوکه','Karaoke','fun','mid','indoor'],
 ['garden','🌷','باغ گل','Flower garden','romantic','mid','sunny'],['brunch','🥞','برانچ','Brunch','cozy','mid','any'],
 ['drive','🚗','جاده و موسیقی','Road trip & music','fun','mid','any'],['art','🎨','کلاس هنری','Art class','culture','mid','indoor']]
 .map(([id,icon,fa,en,vibe,budget,weather])=>({id,icon,fa,en,vibe,budget,weather}));
const VIBES={fa:{cozy:'دنج',romantic:'رمانتیک',fun:'شاد و پرانرژی',nature:'طبیعت',culture:'فرهنگی'},
 en:{cozy:'Cozy',romantic:'Romantic',fun:'Fun',nature:'Nature',culture:'Culture'}};
const BUDGETS={fa:{low:'کم‌هزینه',mid:'متوسط',high:'لوکس'},en:{low:'Low',mid:'Medium',high:'Fancy'}};
const placeName=p=>lang==='fa'?p.fa:p.en;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400)}
async function copyText(txt){try{await navigator.clipboard.writeText(txt)}catch(e){const i=document.createElement('textarea');i.value=txt;document.body.appendChild(i);i.select();document.execCommand('copy');i.remove()}toast(t('copied'))}
async function shareText(title,url){if(navigator.share){try{await navigator.share({title,url});return}catch(e){}}copyText(url)}
/* URL-hash codec: base64url(utf8 JSON) */
function encode(obj){const b=new TextEncoder().encode(JSON.stringify(obj));let s='';b.forEach(x=>s+=String.fromCharCode(x));
 return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function decode(code){code=code.replace(/-/g,'+').replace(/_/g,'/');while(code.length%4)code+='=';
 const bin=atob(code),bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(bytes))}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const em=['💗','💖','🌸','✨','🎉','💘'];
 for(let i=0;i<42;i++){const s=document.createElement('span');s.className='confetti';s.textContent=em[i%em.length];
  s.style.left=Math.random()*100+'vw';s.style.fontSize=(14+Math.random()*20)+'px';
  s.style.animationDuration=(1.8+Math.random()*1.8)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3800)}}
/* ---------- i18n / theme ---------- */
const THEMES=[['blush','🌸 Blush'],['lavender','💜 Lavender'],['peach','🍑 Peach'],['mint','🌿 Mint'],
 ['midnight','🌙 Midnight date'],['cream','🤍 Cream Noir'],['petroleum','🌊 Petroleum Indigo']];
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';
 $('#langBtn').textContent=lang==='fa'?'EN':'فا';
 $('#tagline').textContent=t('tagline');
 $$('#tabs button').forEach(b=>b.textContent=t(b.dataset.view));
 $('#heroTitle').textContent=t('heroTitle');$('#heroText').textContent=t('heroText');
 $('#heroCta').textContent=t('heroCta');$('#heroCta2').textContent=t('heroCta2');$('#honestNote').textContent=t('honest');
 $('#dailyTitle').textContent=t('dailyTitle');$('#dailySave').textContent=t('dailySave');$('#dailyAnswer').placeholder=t('dailyPh');
 $('#complimentTitle').textContent=t('complimentTitle');$('#complimentBtn').textContent=t('complimentBtn');$('#complimentCopy').textContent=t('copy');
 $('#moodTitle').textContent=t('moodTitle');$('#moodMeLabel').textContent=t('moodMe');$('#moodPartnerLabel').textContent=t('moodPartner');
 $('#countTitle').textContent=t('countTitle');$('#countName').placeholder=t('countName');$('#countAdd').textContent=t('add');
 $('#pollTitle').textContent=t('pollTitle');$('#pollSub').textContent=t('pollSub');
 $$('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
 $('#pollQuestion').placeholder=t('questionPh');$('#pollNote').placeholder=t('notePh');
 $('#customPlace').placeholder=t('customPlacePh');$('#customPlaceAdd').textContent=t('add');$('#customDayAdd').textContent=t('customDayAdd');
 $('#pollCreate').textContent=t('createLink');$('#pollReady').textContent=t('linkReady');
 $('#pollCopy').textContent=t('copy');$('#pollShare').textContent=t('share');$('#pollPreview').textContent=t('preview');
 $('#responsePaste').placeholder=t('responsePh');$('#responseOpen').textContent=t('open');
 $('#quizTitle').textContent=t('quizTitle');$('#jarTitle').textContent=t('jarTitle');$('#jarInput').placeholder=t('jarPh');
 $('#jarAdd').textContent=t('add');$('#jarDraw').textContent=t('jarDraw');
 $('#remindTitle').textContent=t('remindTitle');$('#remindInput').placeholder=t('remindPh');$('#remindAdd').textContent=t('add');
 $('#bucketTitle').textContent=t('bucketTitle');$('#bucketInput').placeholder=t('bucketPh');$('#bucketAdd').textContent=t('add');
 $('#apologyTitle').textContent=t('apologyTitle');$('#apBuild').textContent=t('apBuild');$('#apCopy').textContent=t('copy');
 $('#giftTitle').textContent=t('giftTitle');$('#giftBtn').textContent=t('giftBtn');
 $('#genTitle').textContent=t('genTitle');$('#genBtn').textContent=t('genBtn');
 $('#deckTitle').textContent=t('deckTitle');$('#deckShuffle').textContent=t('shuffle');
 $('#allIdeasTitle').textContent=t('allIdeas');$('#memoryTitle').textContent=t('memoryTitle');
 $('#memTitle').placeholder=t('memTitlePh');$('#memText').placeholder=t('memTextPh');$('#memAdd').textContent=t('add');
 $('#footerText').textContent=t('footer');
 renderPlaces();renderDays();renderAllPlaces();renderDaily();renderMoods();renderCountdowns();
 renderJar();renderChecks('remind');renderChecks('bucket');renderQuiz();renderDeck();renderTimeline();renderSavedPolls();showCompliment();
 fillSelects();route();
}
$('#langBtn').onclick=()=>{lang=lang==='fa'?'en':'fa';store.set('lang',lang);applyLang()};
const themeSel=$('#themeSel');THEMES.forEach(([v,l])=>themeSel.add(new Option(l,v)));
themeSel.value=store.get('theme','blush');document.body.dataset.theme=themeSel.value;
themeSel.onchange=()=>{document.body.dataset.theme=themeSel.value;store.set('theme',themeSel.value)};
/* tabs */
function goto(v){$$('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view===v));
 $$('.view').forEach(s=>s.classList.toggle('active',s.id==='view-'+v));window.scrollTo({top:0,behavior:'smooth'})}
$$('#tabs button').forEach(b=>b.onclick=()=>goto(b.dataset.view));
$$('[data-goto]').forEach(b=>b.onclick=()=>goto(b.dataset.goto));
/* ---------- poll builder ---------- */
let selPlaces=new Set(),customPlaces=[],placeFilter='all';
let selDays=new Set(),customDays=[];
function nextDays(){const out=[],now=new Date();
 for(let i=1;i<=10;i++){const d=new Date(now);d.setDate(now.getDate()+i);d.setHours(18,0,0,0);out.push(d.toISOString())}return out}
let candidateDays=nextDays();
function fmtDay(iso){const d=new Date(iso);try{return d.toLocaleDateString(lang==='fa'?'fa-IR':'en-US',{weekday:'long',day:'numeric',month:'long'})+
 ' · '+d.toLocaleTimeString(lang==='fa'?'fa-IR':'en-US',{hour:'numeric',minute:'2-digit'})}catch(e){return iso}}
function placeCard(p,sel,rank){return `<button type="button" class="place ${sel?'sel':''}" data-place="${esc(p.id)}">
 ${rank?`<span class="rank">${rank}</span>`:''}<span class="icon">${p.icon}</span><b>${esc(placeName(p))}</b>
 <span class="tags">${VIBES[lang][p.vibe]||''} · ${BUDGETS[lang][p.budget]||''}</span></button>`}
function renderPlaces(){
 const f=$('#placeFilters');f.innerHTML=['all',...Object.keys(VIBES.en)].map(v=>
  `<button type="button" class="chip ${placeFilter===v?'active':''}" data-f="${v}">${v==='all'?t('all'):VIBES[lang][v]}</button>`).join('');
 f.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{placeFilter=c.dataset.f;renderPlaces()});
 const list=[...PLACES,...customPlaces].filter(p=>placeFilter==='all'||p.vibe===placeFilter||p.custom);
 $('#placeGrid').innerHTML=list.map(p=>placeCard(p,selPlaces.has(p.id))).join('');
 $$('#placeGrid .place').forEach(el=>el.onclick=()=>{const id=el.dataset.place;
  selPlaces.has(id)?selPlaces.delete(id):selPlaces.add(id);renderPlaces()});
}
$('#customPlaceAdd').onclick=()=>{const v=$('#customPlace').value.trim();if(!v)return;
 const p={id:'c'+Date.now(),icon:'💡',fa:v,en:v,vibe:'cozy',budget:'mid',weather:'any',custom:true};
 customPlaces.push(p);selPlaces.add(p.id);$('#customPlace').value='';renderPlaces()};
function renderDays(){
 const all=[...candidateDays,...customDays];
 $('#dayGrid').innerHTML=all.map(iso=>`<button type="button" class="day ${selDays.has(iso)?'sel':''}" data-day="${iso}">${esc(fmtDay(iso))}</button>`).join('');
 $$('#dayGrid .day').forEach(el=>el.onclick=()=>{const d=el.dataset.day;selDays.has(d)?selDays.delete(d):selDays.add(d);renderDays()});
}
$('#customDayAdd').onclick=()=>{const v=$('#customDay').value;if(!v)return;const iso=new Date(v).toISOString();
 customDays.push(iso);selDays.add(iso);renderDays()};
function pollObject(){return{v:1,type:'poll',name:$('#pollName').value.trim(),partner:$('#pollPartner').value.trim(),
 q:$('#pollQuestion').value.trim(),note:$('#pollNote').value.trim(),
 places:[...PLACES,...customPlaces].filter(p=>selPlaces.has(p.id)).map(p=>({id:p.id,icon:p.icon,fa:p.fa,en:p.en})),
 days:[...selDays].sort(),lang}}
$('#pollCreate').onclick=()=>{
 if(!selPlaces.size)return toast(t('needPlace'));if(!selDays.size)return toast(t('needDay'));
 const poll=pollObject(),link=location.origin+location.pathname+'#p='+encode(poll);
 $('#pollLink').value=link;$('#pollResult').hidden=false;confetti();
 const saved=store.get('polls',[]);saved.unshift({at:Date.now(),link,q:poll.q});store.set('polls',saved.slice(0,10));renderSavedPolls()};
$('#pollCopy').onclick=()=>copyText($('#pollLink').value);
$('#pollShare').onclick=()=>shareText('Date Bloom 💘',$('#pollLink').value);
$('#pollPreview').onclick=()=>{location.hash=$('#pollLink').value.split('#')[1]};
function renderSavedPolls(){const s=store.get('polls',[]);const el=$('#savedPolls');if(!el)return;
 el.innerHTML=s.length?`<h4>${t('savedPolls')}</h4>`+s.map(x=>`<div class="count"><span>${esc(x.q||'💌')}</span>
 <button class="btn small ghost" data-link="${esc(x.link)}">${t('copy')}</button></div>`).join(''):'';
 el.querySelectorAll('[data-link]').forEach(b=>b.onclick=()=>copyText(b.dataset.link))}
$('#responseOpen').onclick=()=>{const v=$('#responsePaste').value.trim();if(!v)return;
 const m=v.match(/r=([A-Za-z0-9\-_]+)/);location.hash='r='+(m?m[1]:v)};
/* ---------- partner + dashboard (hash routes) ---------- */
function route(){
 const h=location.hash.slice(1),special=$('#special');
 if(h.startsWith('p=')){try{renderInvite(decode(h.slice(2)));return}catch(e){}}
 if(h.startsWith('r=')){try{renderDashboard(decode(h.slice(2)));return}catch(e){}}
 special.innerHTML='';
}
window.addEventListener('hashchange',route);
function renderInvite(poll){
 let ranked=[],days=new Set(),mood='';
 const name=poll.partner?esc(poll.partner)+'، ':'';
 $('#special').innerHTML=`<article class="card glass invite">
  <div class="hero-emoji">💌🌸</div>
  <p class="muted">${t('inviteFrom')} ${esc(poll.name||'💗')}</p>
  <p class="big">${name}${esc(poll.q||t('inviteQ'))}</p>
  ${poll.note?`<p class="big-note">“${esc(poll.note)}”</p>`:''}
  <h3>${t('rankHint')}</h3><div class="places" id="invPlaces"></div>
  <h3>${t('dayHint')}</h3><div class="days" id="invDays" style="justify-content:center"></div>
  <label style="text-align:start"><span>${t('yourNote')}</span><textarea id="invNote" rows="2" placeholder="${t('yourNotePh')}"></textarea></label>
  <h3>${t('moodNow')}</h3><div class="moods" id="invMoods" style="justify-content:center"></div>
  <h3>${t('excitement')} <span class="excite" id="exciteFace">😍</span></h3>
  <input type="range" id="invExcite" min="1" max="10" value="8">
  <button class="btn primary big" id="invSend" type="button">${t('sendAnswer')}</button>
  <div id="invResult" class="result" hidden><p>${t('answerReady')}</p><input id="invLink" readonly>
   <div class="row wrap" style="justify-content:center"><button class="btn small primary" id="invCopy" type="button">${t('copy')}</button>
   <button class="btn small" id="invShare" type="button">${t('share')}</button></div></div>
 </article>`;
 const drawPlaces=()=>{$('#invPlaces').innerHTML=poll.places.map(p=>{
   const full=PLACES.find(x=>x.id===p.id)||p;const r=ranked.indexOf(p.id);
   return placeCard({...full,...p},r>=0,r>=0?r+1:0)}).join('');
  $$('#invPlaces .place').forEach(el=>el.onclick=()=>{const id=el.dataset.place;
   ranked=ranked.includes(id)?ranked.filter(x=>x!==id):[...ranked,id];drawPlaces()})};
 drawPlaces();
 $('#invDays').innerHTML=poll.days.map(d=>`<button type="button" class="day" data-day="${d}">${esc(fmtDay(d))}</button>`).join('');
 $$('#invDays .day').forEach(el=>el.onclick=()=>{const d=el.dataset.day;
  days.has(d)?days.delete(d):days.add(d);el.classList.toggle('sel')});
 const moods=['😍','🥰','😊','🤩','😌','🥺','😴','🤒'];
 $('#invMoods').innerHTML=moods.map(m=>`<button type="button" data-m="${m}">${m}</button>`).join('');
 $$('#invMoods button').forEach(b=>b.onclick=()=>{mood=b.dataset.m;
  $$('#invMoods button').forEach(x=>x.classList.toggle('sel',x===b))});
 const faces=['😐','🙂','😊','😄','🥰','😍','🤩','💖','🔥','🚀'];
 $('#invExcite').oninput=e=>$('#exciteFace').textContent=faces[+e.target.value-1];
 $('#invSend').onclick=()=>{
  if(!ranked.length)return toast(t('needRank'));if(!days.size)return toast(t('needDayAns'));
  const resp={v:1,type:'response',poll,ranked,days:[...days].sort(),note:$('#invNote').value.trim(),
   mood,excite:+$('#invExcite').value,at:Date.now()};
  const link=location.origin+location.pathname+'#r='+encode(resp);
  $('#invLink').value=link;$('#invResult').hidden=false;confetti();
  store.set('lastResponse',resp);
  $('#invCopy').onclick=()=>copyText(link);
  $('#invShare').onclick=()=>shareText('Date Bloom 💘',link)};
 window.scrollTo({top:0,behavior:'smooth'});
}
function renderDashboard(resp){
 const poll=resp.poll||{},top=(poll.places||[]).find(p=>p.id===resp.ranked[0])||{};
 const day=resp.days&&resp.days[0];
 const diff=day?Math.ceil((new Date(day)-Date.now())/864e5):null;
 const checks=store.get('dateChecks',{});const items=lang==='fa'
  ?['رزرو/برنامه‌ی مسیر','یه شاخه گل یا خوراکی ناز','شارژ گوشی و پاوربانک','لباس راحت و خوشگل','یه تعریف آماده داشته باش']
  :['Reservation / route plan','A flower or cute snack','Charged phone + power bank','Comfy cute outfit','A compliment ready'];
 $('#special').innerHTML=`<article class="card glass invite">
  <div class="hero-emoji">🎉💘🌸</div><h2>${t('dashTitle')}</h2>
  <div class="dash">
   <div>${t('chosenPlace')}<span class="v">${top.icon||'📍'} ${esc(lang==='fa'?top.fa:top.en||top.fa||'')}</span></div>
   <div>${t('chosenDay')}<span class="v">${day?esc(fmtDay(day)):''}</span></div>
   <div>${t('countdown')}<span class="v">${diff===null?'':diff<=0?t('today'):diff+' '+t('daysLeft')}</span></div>
   <div>${t('exciteLevel')}<span class="v">${'💗'.repeat(Math.max(1,Math.round((resp.excite||5)/2)))} ${resp.excite||''}/10</span></div>
   ${resp.mood?`<div>${t('theirMood')}<span class="v">${esc(resp.mood)}</span></div>`:''}
  </div>
  ${(resp.ranked||[]).length>1?`<p class="muted">${(resp.ranked).map((id,i)=>{const p=(poll.places||[]).find(x=>x.id===id);
    return p?`${i+1}. ${p.icon} ${esc(lang==='fa'?p.fa:p.en)}`:''}).join(' · ')}</p>`:''}
  ${(resp.days||[]).length>1?`<p class="muted">${resp.days.map(d=>esc(fmtDay(d))).join(' · ')}</p>`:''}
  ${resp.note?`<p class="big-note">“${esc(resp.note)}”</p>`:''}
  <div class="row center wrap"><button class="btn primary" id="icsBtn" type="button">${t('addCal')}</button></div>
  <h3 style="text-align:start">${t('checklist')}</h3>
  <ul class="list checks" style="text-align:start">${items.map((x,i)=>
   `<li class="${checks[i]?'done':''}"><input type="checkbox" data-i="${i}" ${checks[i]?'checked':''} style="width:auto"><span>${x}</span></li>`).join('')}</ul>
 </article>`;
 confetti();
 $$('#special input[type=checkbox]').forEach(c=>c.onchange=()=>{checks[c.dataset.i]=c.checked;
  store.set('dateChecks',checks);c.closest('li').classList.toggle('done',c.checked)});
 const ics=$('#icsBtn');if(ics)ics.onclick=()=>{
  const start=new Date(day),end=new Date(start.getTime()+2*36e5);
  const f=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const place=lang==='fa'?top.fa:top.en;
  const body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Date Bloom//EN','BEGIN:VEVENT',
   'UID:'+Date.now()+'@date-bloom','DTSTAMP:'+f(new Date()),'DTSTART:'+f(start),'DTEND:'+f(end),
   'SUMMARY:💘 '+(place||'Date'),'DESCRIPTION:'+(resp.note||poll.q||''),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar'}));
  a.download='date-bloom.ics';a.click();URL.revokeObjectURL(a.href)};
 window.scrollTo({top:0,behavior:'smooth'});
}
/* ---------- home: daily, compliment, mood, countdowns ---------- */
const PROMPTS={fa:['امروز یه چیز کوچیک که ازش ممنونی چیه؟','آخرین باری که خندوندت کی بود؟','یه خاطره‌ی ناز ازش بنویس.','امروز چطور می‌تونی روزش رو بهتر کنی؟','یه چیزی که توش تحسینش می‌کنی چیه؟','اگه امروز یه پیام ناز براش بفرستی چی می‌نویسی؟','یه لحظه‌ی آروم با هم رو توصیف کن.'],
 en:['What small thing are you grateful for today?','When did they last make you laugh?','Write a cute memory of them.','How can you make their day better today?','What do you admire in them?','What cute message would you send them today?','Describe a calm moment together.']};
function renderDaily(){const day=Math.floor(Date.now()/864e5);
 $('#dailyPrompt').textContent=PROMPTS[lang][day%PROMPTS[lang].length];
 const saved=store.get('daily',{});$('#dailyAnswer').value=saved[day]||'';
 $('#dailySaved').textContent=saved[day]?t('saved'):''}
$('#dailySave').onclick=()=>{const day=Math.floor(Date.now()/864e5),s=store.get('daily',{});
 s[day]=$('#dailyAnswer').value;store.set('daily',s);$('#dailySaved').textContent=t('saved');toast(t('saved'))};
const COMPLIMENTS={fa:['لبخندت روزم رو قشنگ‌تر می‌کنه 🌸','با تو حتی کارهای ساده هم خاصن ✨','تو آرامشِ منی 🫶','چشمات قشنگ‌ترین منظره‌ی دنیاست 👀💗','بودنت بهترین اتفاق زندگی‌مه 💘','صدات آهنگ مورد علاقه‌مه 🎶','تو دلیل خنده‌های بی‌دلیل منی 😄','کنار تو خودِ واقعیمم، و این قشنگه 🌷'],
 en:['Your smile makes my day prettier 🌸','With you, even simple things feel special ✨','You are my calm 🫶','Your eyes are my favorite view 👀💗','You are the best thing that happened to me 💘','Your voice is my favorite song 🎶','You are why I laugh for no reason 😄','With you I can be myself, and that is beautiful 🌷']};
let compIdx=Math.floor(Math.random()*8);
function showCompliment(){$('#complimentText').textContent=COMPLIMENTS[lang][compIdx%COMPLIMENTS[lang].length]}
$('#complimentBtn').onclick=()=>{compIdx++;showCompliment()};
$('#complimentCopy').onclick=()=>copyText($('#complimentText').textContent);
const MOODS=['😍','🥰','😊','😌','😐','😔','😴','🤒'];
function renderMoods(){const today=new Date().toISOString().slice(0,10),s=store.get('moods',{});
 [['#moodMe','me'],['#moodPartner','partner']].forEach(([sel,key])=>{
  $(sel).innerHTML=MOODS.map(m=>`<button type="button" data-m="${m}" class="${s[today]&&s[today][key]===m?'sel':''}">${m}</button>`).join('');
  $$(sel+' button').forEach(b=>b.onclick=()=>{const all=store.get('moods',{});
   all[today]={...(all[today]||{}),[key]:b.dataset.m};store.set('moods',all);renderMoods();
   $('#moodSaved').textContent=t('saved')})})}
function renderCountdowns(){const list=store.get('countdowns',[]);
 $('#countdowns').innerHTML=list.map((c,i)=>{const diff=Math.ceil((new Date(c.date+'T00:00')-new Date(new Date().toDateString()))/864e5);
  return `<div class="count"><span>${esc(c.name)}<br><small class="muted">${esc(c.date)}</small></span>
  <b>${diff===0?t('today'):diff>0?diff+' '+t('daysLeft'):t('passed')}</b>
  <button class="del" data-i="${i}" aria-label="${t('delete')}">🗑️</button></div>`}).join('');
 $$('#countdowns .del').forEach(b=>b.onclick=()=>{const l=store.get('countdowns',[]);l.splice(+b.dataset.i,1);
  store.set('countdowns',l);renderCountdowns()})}
$('#countAdd').onclick=()=>{const name=$('#countName').value.trim(),date=$('#countDate').value;if(!name||!date)return;
 const l=store.get('countdowns',[]);l.push({name,date});store.set('countdowns',l);
 $('#countName').value='';renderCountdowns()};
/* ---------- care: quiz, jar, checklists, apology, gift ---------- */
const QUIZ={fa:{q:[['وقتی ناراحته، چی بیشتر آرومش می‌کنه؟',['حرف‌های محبت‌آمیز','وقت گذاشتن باهاش','یه هدیه‌ی کوچیک','کمک کردن تو کارهاش','بغل و نزدیکی']],
 ['بهترین سورپرایز براش؟',['یه نامه‌ی عاشقانه','یه روز کامل با هم','یه چیز کوچیک که دوست داره','انجام کاری که عقب افتاده','ماساژ و بغل طولانی']],
 ['چی بیشتر خوشحالش می‌کنه؟',['تعریف و تشویق','توجه و حضور تو','هدیه‌ی فکرشده','کمک بی‌منت','دست گرفتن و نزدیکی']],
 ['زبان دلش رو از کجا می‌فهمی؟',['از حرف‌هاش','از وقت خواستنش','از نگه داشتن هدیه‌ها','از تشکر برای کمک‌ها','از نزدیکی فیزیکی']]],
 r:['💬 کلمات تأییدکننده','⏰ وقت باکیفیت','🎁 دریافت هدیه','🤲 خدمت و کمک','🤗 تماس فیزیکی']},
 en:{q:[['When upset, what calms them most?',['Kind words','Time together','A small gift','Help with tasks','Hugs and closeness']],
 ['Best surprise for them?',['A love letter','A whole day together','A small thing they love','Doing a pending task','Long hug / massage']],
 ['What makes them happiest?',['Praise','Your presence','A thoughtful gift','Selfless help','Holding hands']],
 ['How do you know their heart?',['Their words','Asking for time','Keeping gifts','Thanking help','Physical closeness']]],
 r:['💬 Words of affirmation','⏰ Quality time','🎁 Receiving gifts','🤲 Acts of service','🤗 Physical touch']}};
let quizStep=-1,quizScore=[0,0,0,0,0];
function renderQuiz(){const box=$('#quizBox');if(!box)return;const Q=QUIZ[lang];
 if(quizStep<0){const saved=store.get('loveLang','');
  box.innerHTML=(saved?`<p class="big-note">${t('quizResult')} <b>${esc(saved)}</b></p>`:'')+
   `<button class="btn small primary" id="quizStart" type="button">${t('quizStart')}</button>`;
  $('#quizStart').onclick=()=>{quizStep=0;quizScore=[0,0,0,0,0];renderQuiz()};return}
 if(quizStep>=Q.q.length){const best=quizScore.indexOf(Math.max(...quizScore));
  store.set('loveLang',Q.r[best]);quizStep=-1;confetti();renderQuiz();return}
 const [q,opts]=Q.q[quizStep];
 box.innerHTML=`<p class="muted">${quizStep+1} / ${Q.q.length}</p><p class="big-note">${q}</p>`+
  opts.map((o,i)=>`<button class="btn small" style="display:block;width:100%;margin:6px 0" data-i="${i}" type="button">${o}</button>`).join('');
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{quizScore[+b.dataset.i]++;quizStep++;renderQuiz()})}
function renderJar(){const jar=store.get('jar',[]);$('#jarCount').textContent=' × '+jar.length;
 $('#jarList').innerHTML=jar.slice(-6).reverse().map(x=>`<li><span>💗 ${esc(x)}</span></li>`).join('')}
$('#jarAdd').onclick=()=>{const v=$('#jarInput').value.trim();if(!v)return;const j=store.get('jar',[]);
 j.push(v);store.set('jar',j);$('#jarInput').value='';renderJar();toast(t('saved'))};
$('#jarDraw').onclick=()=>{const j=store.get('jar',[]);
 $('#jarDrawn').textContent=j.length?'💗 '+j[Math.floor(Math.random()*j.length)]:t('jarEmpty')};
const DEFAULTS={remind:{fa:['یه پیام «به یادتم» بفرست 💌','بپرس روزش چطور بوده و گوش بده 👂','یه تعریف واقعی بگو ✨','آب خوردن و استراحتش رو یادآوری کن 🫶','برنامه‌ی قرار بعدی رو بچین 💘'],
 en:['Send a “thinking of you” text 💌','Ask about their day and listen 👂','Give a genuine compliment ✨','Remind them to rest & hydrate 🫶','Plan the next date 💘']},
 bucket:{fa:['سفر دوتایی به یه شهر جدید ✈️','دیدن طلوع با هم 🌅','یه کلاس مشترک 🎨','پیک‌نیک زیر ستاره‌ها 🔭'],
 en:['A trip to a new city together ✈️','Watch a sunrise together 🌅','Take a class together 🎨','Picnic under the stars 🔭']}};
function checkData(kind){let d=store.get(kind,null);
 if(!d){d=DEFAULTS[kind][lang].map(text=>({text,done:false}));store.set(kind,d)}return d}
function renderChecks(kind){const el=$('#'+kind+'List');if(!el)return;const list=checkData(kind);
 el.innerHTML=list.map((x,i)=>`<li class="${x.done?'done':''}"><input type="checkbox" data-i="${i}" ${x.done?'checked':''} style="width:auto">
 <span>${esc(x.text)}</span><button class="del" data-del="${i}" aria-label="${t('delete')}">🗑️</button></li>`).join('');
 el.querySelectorAll('input').forEach(c=>c.onchange=()=>{const l=checkData(kind);l[+c.dataset.i].done=c.checked;
  store.set(kind,l);renderChecks(kind)});
 el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const l=checkData(kind);l.splice(+b.dataset.del,1);
  store.set(kind,l);renderChecks(kind)})}
[['remind','#remindInput','#remindAdd'],['bucket','#bucketInput','#bucketAdd']].forEach(([kind,inp,btn])=>{
 $(btn).onclick=()=>{const v=$(inp).value.trim();if(!v)return;const l=checkData(kind);
  l.push({text:v,done:false});store.set(kind,l);$(inp).value='';renderChecks(kind)}});
$('#apBuild').onclick=()=>{const what=$('#apWhat').value.trim(),feel=$('#apFeel').value.trim(),fix=$('#apFix').value.trim();
 $('#apText').textContent=lang==='fa'
  ?`عشقم، بابت ${what||'اتفاقی که افتاد'} واقعاً متأسفم. می‌دونم باعث شد حس ${feel||'ناراحتی'} داشته باشی و این حق تو نبود. برای جبرانش ${fix||'بهتر گوش می‌دم و تکرارش نمی‌کنم'}. دوستت دارم و رابطه‌مون برام مهم‌تر از غرورمه 💗`
  :`My love, I am truly sorry about ${what||'what happened'}. I know it made you feel ${feel||'hurt'}, and you did not deserve that. To make it right, ${fix||'I will listen better and not repeat it'}. I love you, and us matters more than my pride 💗`};
$('#apCopy').onclick=()=>copyText($('#apText').textContent);
const GIFTS={fa:{occ:{birthday:'تولد',anniversary:'سالگرد',sorry:'آشتی',just:'بی‌دلیل'},
 per:{romantic:'رمانتیک',bookish:'کتاب‌دوست',artsy:'هنری',cozy:'خونه‌دوست',adventurous:'ماجراجو'},
 ideas:{low:['یه نامه‌ی دست‌نویس + گل 🌸','پلی‌لیست اختصاصی 🎶','عکس چاپی با قاب ناز 📸','شمع و شکلات مورد علاقه‌ش 🕯️'],
 mid:['کتاب + بوکمارک اختصاصی 📚','ست مراقبت پوست 🧴','بلیت سینما/تئاتر 🎬','گیاه کوچیک با کارت 💌'],
 high:['تجربه‌ی مشترک (اسپا/کلاس) 🧖','سفر کوتاه دوتایی ✈️','زیور ظریف ✨','شام رمانتیک رزروی 🌆']}},
 en:{occ:{birthday:'Birthday',anniversary:'Anniversary',sorry:'Making up',just:'Just because'},
 per:{romantic:'Romantic',bookish:'Bookish',artsy:'Artsy',cozy:'Homebody',adventurous:'Adventurous'},
 ideas:{low:['Handwritten letter + flowers 🌸','A personal playlist 🎶','Printed photo in a cute frame 📸','Candle + favorite chocolate 🕯️'],
 mid:['Book + custom bookmark 📚','Skincare set 🧴','Cinema/theatre tickets 🎬','Small plant with a card 💌'],
 high:['Shared experience (spa/class) 🧖','Short trip together ✈️','Delicate jewelry ✨','Booked romantic dinner 🌆']}}};
function fillSelects(){
 const fill=(id,obj)=>{const el=$(id);if(!el)return;const cur=el.value;
  el.innerHTML=Object.entries(obj).map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
  if(cur)el.value=cur};
 fill('#giftOccasion',GIFTS[lang].occ);fill('#giftBudget',BUDGETS[lang]);fill('#giftPersonality',GIFTS[lang].per);
 fill('#genVibe',{any:t('all'),...VIBES[lang]});fill('#genBudget',{any:t('all'),...BUDGETS[lang]});
 fill('#genWeather',lang==='fa'?{any:'هر هوایی',sunny:'آفتابی ☀️',indoor:'داخلی/بارانی 🌧️'}:{any:'Any weather',sunny:'Sunny ☀️',indoor:'Indoor/rainy 🌧️'});
}
$('#giftBtn').onclick=()=>{const b=$('#giftBudget').value;
 $('#giftList').innerHTML=GIFTS[lang].ideas[b].map(x=>`<li><span>${x}</span></li>`).join('')};
/* ---------- ideas: generator + deck ---------- */
$('#genBtn').onclick=()=>{const v=$('#genVibe').value,b=$('#genBudget').value,w=$('#genWeather').value;
 const pool=PLACES.filter(p=>(v==='any'||p.vibe===v)&&(b==='any'||p.budget===b)&&(w==='any'||p.weather===w||p.weather==='any'));
 const wheel=$('#wheel');wheel.classList.remove('spin');void wheel.offsetWidth;wheel.classList.add('spin');
 if(!pool.length){$('#genResult').textContent=t('genNone');return}
 const p=pool[Math.floor(Math.random()*pool.length)];
 setTimeout(()=>{$('#genResult').innerHTML=`${p.icon} <b>${esc(placeName(p))}</b> · ${VIBES[lang][p.vibe]} · ${BUDGETS[lang][p.budget]}`},450)};
const DECK={fa:['یه خاطره‌ی بچگی که هنوز لبخندت میاره؟','اگه یه روز کامل آزاد بودیم چیکار می‌کردیم؟','چی توی رابطه‌مون بیشتر از همه دوست داری؟','یه رؤیای کوچیک که دوست داری با هم انجام بدیم؟','وقتی ناراحتی، دوست داری چطور کنارت باشم؟','بهترین تعریفی که شنیدی چی بوده؟','اگه می‌تونستی یه قدرت جادویی داشته باشی؟','یه آهنگ که یاد من می‌اندازتت؟','سه چیزی که امروز بابتشون شکرگزاری؟','دوست داری ده سال دیگه کجا باشیم؟','یه ترس کوچیک که داری چیه؟','قشنگ‌ترین لحظه‌ی با هم بودنمون؟'],
 en:['A childhood memory that still makes you smile?','If we had a whole free day, what would we do?','What do you love most about us?','A small dream you want us to do together?','When you are sad, how should I be there?','Best compliment you ever received?','If you had one magic power?','A song that reminds you of me?','Three things you are grateful for today?','Where shall we be in ten years?','A small fear you carry?','Our prettiest moment together?']};
let deckIdx=0;
function renderDeck(){$('#deckCard').textContent='💬 '+DECK[lang][deckIdx%DECK[lang].length];
 $('#deckCount').textContent=(deckIdx%DECK[lang].length+1)+' / '+DECK[lang].length}
$('#deckNext').onclick=()=>{deckIdx++;renderDeck()};
$('#deckPrev').onclick=()=>{deckIdx=(deckIdx-1+DECK[lang].length)%DECK[lang].length;renderDeck()};
$('#deckShuffle').onclick=()=>{deckIdx=Math.floor(Math.random()*DECK[lang].length);renderDeck()};
function renderAllPlaces(){$('#allPlaces').innerHTML=PLACES.map(p=>placeCard(p,false)).join('');
 $$('#allPlaces .place').forEach(el=>el.onclick=()=>{selPlaces.add(el.dataset.place);goto('poll');renderPlaces();
  toast('📍 '+placeName(PLACES.find(p=>p.id===el.dataset.place)))})}
/* ---------- memories ---------- */
function renderTimeline(){const list=store.get('memories',[]).slice().sort((a,b)=>b.date.localeCompare(a.date));
 $('#timeline').innerHTML=list.map(m=>`<article><small class="muted">${esc(m.date)}</small>
  <h4 style="margin:.2em 0">${esc(m.title)}</h4><p style="margin:0">${esc(m.text)}</p></article>`).join('')||
  `<p class="muted">${lang==='fa'?'هنوز خاطره‌ای ثبت نشده 🌸':'No memories yet 🌸'}</p>`}
$('#memAdd').onclick=()=>{const date=$('#memDate').value||new Date().toISOString().slice(0,10);
 const title=$('#memTitle').value.trim(),text=$('#memText').value.trim();if(!title&&!text)return;
 const l=store.get('memories',[]);l.push({date,title,text});store.set('memories',l);
 $('#memTitle').value='';$('#memText').value='';renderTimeline();confetti()};
/* ---------- petals canvas ---------- */
(function(){const c=$('#petals'),ctx=c.getContext('2d');let W,H,parts=[];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){W=c.width=innerWidth;H=c.height=innerHeight}
 resize();addEventListener('resize',resize);
 const em=['🌸','💗','✨','🩷'];
 for(let i=0;i<26;i++)parts.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,
  s:10+Math.random()*16,v:.25+Math.random()*.7,ph:Math.random()*6.28,e:em[i%4]});
 function frame(ts){ctx.clearRect(0,0,W,H);ctx.textAlign='center';
  parts.forEach(p=>{p.y+=p.v;p.x+=Math.sin(ts/900+p.ph)*.4;
   if(p.y>H+30){p.y=-30;p.x=Math.random()*W}
   ctx.font=p.s+'px serif';ctx.globalAlpha=.55;ctx.fillText(p.e,p.x,p.y)});
  ctx.globalAlpha=1;if(!document.hidden)requestAnimationFrame(frame);
  else setTimeout(()=>requestAnimationFrame(frame),600)}
 if(!reduced)requestAnimationFrame(frame)})();
/* ---------- init ---------- */
showCompliment();applyLang();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))
 navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ================= Date Bloom v2 ================= */
const V2={fa:{profile:'💑 پروفایل ما',together:'روز با هم',since:'از کی با همید؟',save:'ذخیره',streak:'🔥 زنجیره‌ی محبت',streakDays:'روز پیاپی',loveNote:'💌 یادداشت عاشقانه‌ی امروز',newNote:'یه یادداشت دیگه',calendar:'🗓️ تقویم ما',analytics:'📊 تحلیل پاسخ‌ها',responses:'پاسخ',bestDay:'بهترین روز مشترک',noResp:'هنوز پاسخی ثبت نشده؛ لینک پاسخ رو باز کن تا اینجا جمع بشه 🌸',qrNote:'اسکن کن تا نظرسنجی باز بشه (QR از سرویس بیرونی ساخته می‌شه)',step:'مرحله',next:'بعدی ›',prev:'‹ قبلی',checkin:'🩺 چک‌این هفتگی رابطه',checkinSave:'ثبت چک‌این',score:'امتیاز',repair:'🕊️ قدم‌های ترمیم بعد از دلخوری',needs:'🧭 تخته‌ی نیازها و خواسته‌ها',need:'نیاز دارم…',want:'دوست دارم…',wall:'💗 دیوار قدردانی',mission:'🎯 مأموریت کوچیک امروز',newMission:'مأموریت دیگه',giftTrack:'🎁 ردیاب هدیه و بودجه',giftName:'هدیه…',anniv:'🎉 چک‌لیست سالگرد',seasonal:'🍂 ایده‌های فصلی',homeDates:'🏠 قرارهای خونه',longDist:'🌍 قرارهای راه دور',favorites:'⭐ علاقه‌مندی‌ها',searchIdeas:'جستجوی ایده…',backup:'💾 پشتیبان‌گیری',export:'دانلود پشتیبان JSON',import:'بازیابی از فایل',shareCard:'🖼️ ساخت کارت خاطره',tagsPh:'برچسب‌ها با ویرگول…',searchMem:'جستجوی خاطره…',allBudgets:'هر بودجه',indoor:'داخلی',outdoor:'بیرونی',anyPlace:'هر جا',short:'کوتاه',half:'نیم‌روز',full:'تمام‌روز',anyDur:'هر مدت',questions:'دسته‌ی سؤال‌ها'},
en:{profile:'💑 Our profile',together:'days together',since:'Together since',save:'Save',streak:'🔥 Love streak',streakDays:'day streak',loveNote:'💌 Today’s love note',newNote:'Another note',calendar:'🗓️ Our calendar',analytics:'📊 Response analytics',responses:'responses',bestDay:'Best shared day',noResp:'No responses collected yet — open a response link and it will gather here 🌸',qrNote:'Scan to open the poll (QR generated by an external service)',step:'Step',next:'Next ›',prev:'‹ Back',checkin:'🩺 Weekly relationship check-in',checkinSave:'Save check-in',score:'Score',repair:'🕊️ Repair steps after a rough moment',needs:'🧭 Needs & wants board',need:'I need…',want:'I would love…',wall:'💗 Appreciation wall',mission:'🎯 Today’s tiny mission',newMission:'Another mission',giftTrack:'🎁 Gift & budget tracker',giftName:'Gift…',anniv:'🎉 Anniversary planner',seasonal:'🍂 Seasonal ideas',homeDates:'🏠 At-home dates',longDist:'🌍 Long-distance dates',favorites:'⭐ Favorites',searchIdeas:'Search ideas…',backup:'💾 Backup',export:'Download JSON backup',import:'Restore from file',shareCard:'🖼️ Make memory card',tagsPh:'Tags, comma separated…',searchMem:'Search memories…',allBudgets:'Any budget',indoor:'Indoor',outdoor:'Outdoor',anyPlace:'Anywhere',short:'Short',half:'Half day',full:'Full day',anyDur:'Any duration',questions:'Question category'}};
const v2=k=>(V2[lang]&&V2[lang][k])||V2.en[k]||k;
/* extra themes + design style */
[['rosegold','🌹 Rose Gold'],['ocean','🌊 Ocean'],['forest','🌲 Forest'],['sunset','🌅 Sunset'],['mono','🤍 Mono'],['candy','🍬 Candy'],['royal','👑 Royal']]
 .forEach(([v,l])=>{if(![...themeSel.options].some(o=>o.value===v))themeSel.add(new Option(l,v))});
themeSel.value=store.get('theme','blush');document.body.dataset.theme=themeSel.value;
const styleSel=$('#styleSel');styleSel.value=store.get('style','material');document.body.dataset.style=styleSel.value;
styleSel.onchange=()=>{document.body.dataset.style=styleSel.value;store.set('style',styleSel.value)};
/* expand idea database to 60+ */
const EXTRA=[['observatory','🌌','رصدخانه','Observatory','culture','mid','indoor','half'],['aquarium','🐠','آکواریوم','Aquarium','fun','mid','indoor','half'],
['zoo','🦁','باغ‌وحش','Zoo','fun','mid','sunny','half'],['planetarium','🪐','آسمان‌نما','Planetarium','culture','mid','indoor','short'],
['hotpot','🍲','هات‌پات','Hotpot night','cozy','mid','indoor','short'],['sushi','🍣','سوشی','Sushi date','romantic','high','indoor','short'],
['breakfast','🍳','صبحانه‌ی زود','Early breakfast','cozy','low','any','short'],['farmers','🥕','بازار محلی','Farmers market','nature','low','sunny','short'],
['thrift','👗','خرید دست‌دوم','Thrift shopping','fun','low','indoor','half'],['vinyl','🎵','صفحه‌ی گرامافون','Vinyl listening','cozy','low','indoor','short'],
['puzzle','🧩','پازل دونفره','Puzzle together','cozy','low','indoor','half'],['lego','🧱','لگو ساختن','Build LEGO','fun','mid','indoor','half'],
['paintnight','🖌️','نقاشی در خانه','Paint night at home','culture','low','indoor','short'],['moviehome','🍿','سینمای خانگی','Home cinema','cozy','low','indoor','short'],
['stargarden','✨','حیاط و چراغ','Backyard lights','romantic','low','sunny','short'],['tea','🍵','چای و حرف','Tea & talk','cozy','low','any','short'],
['coffeehome','☕','قهوه‌ی دست‌ساز','Homemade coffee','cozy','low','indoor','short'],['dance','💃','رقص در آشپزخانه','Kitchen dance','fun','low','indoor','short'],
['yoga','🧘','یوگای دونفره','Couples yoga','nature','low','any','short'],['run','🏃','دویدن صبحگاهی','Morning run','nature','low','sunny','short'],
['bike','🚲','دوچرخه‌سواری','Bike ride','nature','low','sunny','half'],['hike','🥾','کوه‌پیمایی','Hike','nature','low','sunny','full'],
['waterfall','💦','آبشار','Waterfall trip','nature','mid','sunny','full'],['lake','🦢','دریاچه','Lake day','nature','mid','sunny','full'],
['snow','☃️','برف‌بازی','Snow day','fun','low','sunny','half'],['rainwalk','☔','قدم زیر باران','Rain walk','romantic','low','any','short'],
['library','📖','کتابخانه','Library date','culture','low','indoor','short'],['poetry','📜','شب شعر','Poetry night','culture','low','indoor','short'],
['theatre','🎭','تئاتر','Theatre','culture','high','indoor','half'],['ballet','🩰','باله','Ballet','culture','high','indoor','half'],
['comedy','😂','استندآپ کمدی','Comedy show','fun','mid','indoor','short'],['escape','🔐','اتاق فرار','Escape room','fun','mid','indoor','short'],
['bowling','🎳','بولینگ','Bowling','fun','mid','indoor','short'],['mini','⛳','مینی‌گلف','Mini golf','fun','mid','any','short'],
['pottery','🏺','سفالگری','Pottery class','culture','mid','indoor','half'],['perfume','🌺','ساخت عطر','Perfume making','romantic','high','indoor','half'],
['chocolate','🍫','کارگاه شکلات','Chocolate workshop','fun','mid','indoor','half'],['wine','🍇','باغ انگور','Vineyard visit','romantic','high','sunny','full'],
['train','🚂','سفر قطاری','Train trip','culture','mid','any','full'],['oldtown','🏘️','بافت قدیمی شهر','Old town walk','culture','low','sunny','half']];
EXTRA.forEach(([id,icon,fa,en,vibe,budget,weather,duration])=>{if(!PLACES.some(p=>p.id===id))PLACES.push({id,icon,fa,en,vibe,budget,weather,duration})});
PLACES.forEach(p=>{p.indoor=p.weather==='indoor';p.duration=p.duration||(p.budget==='high'?'half':'short');
 p.vibeScore=55+((p.id.charCodeAt(0)*7+p.id.length*13)%45)});
/* place card with cover + vibe meter + favorite */
const favs=()=>new Set(store.get('favorites',[]));
placeCard=function(p,sel,rank){const f=favs().has(p.id);
 return `<button type="button" class="place ${sel?'sel':''}" data-place="${esc(p.id)}" aria-pressed="${!!sel}">
 ${rank?`<span class="rank">${rank}</span>`:''}<span class="fav" aria-hidden="true">${f?'⭐':''}</span>
 <span class="cover">${p.icon}</span><b>${esc(placeName(p))}</b>
 <span class="tags">${VIBES[lang][p.vibe]||''} · ${BUDGETS[lang][p.budget]||''} · ${p.indoor?v2('indoor'):v2('outdoor')}</span>
 <span class="vibe-meter" title="vibe ${p.vibeScore||70}%"><i style="width:${p.vibeScore||70}%"></i></span></button>`};
/* wizard */
let wizStep=1;
function renderWizard(){$$('[data-step]').forEach(s=>s.hidden=+s.dataset.step!==wizStep);
 const bar=$('#wizardProgress');bar.setAttribute('aria-valuenow',wizStep);
 bar.querySelector('i').style.width=(wizStep/3*100)+'%';
 $('#wizLabel').textContent=v2('step')+' '+wizStep+' / 3';
 $('#wizPrev').textContent=v2('prev');$('#wizNext').textContent=v2('next');
 $('#wizPrev').disabled=wizStep===1;$('#wizNext').disabled=wizStep===3}
$('#wizNext').onclick=()=>{wizStep=Math.min(3,wizStep+1);renderWizard()};
$('#wizPrev').onclick=()=>{wizStep=Math.max(1,wizStep-1);renderWizard()};
/* poll filters */
function fillFilters(){const set=(id,opts)=>{const el=$(id);if(!el)return;const cur=el.value;
  el.innerHTML=opts.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');if(cur)el.value=cur};
 set('#fBudget',[['any',v2('allBudgets')],...Object.entries(BUDGETS[lang])]);
 set('#fPlace',[['any',v2('anyPlace')],['indoor',v2('indoor')],['outdoor',v2('outdoor')]]);
 set('#fDuration',[['any',v2('anyDur')],['short',v2('short')],['half',v2('half')],['full',v2('full')]]);
 set('#ideaVibe',[['any',t('all')],...Object.entries(VIBES[lang])]);
 set('#ideaBudget',[['any',v2('allBudgets')],...Object.entries(BUDGETS[lang])]);
 const si=$('#ideaSearch');if(si)si.placeholder=v2('searchIdeas');
 const mt=$('#memTags');if(mt)mt.placeholder=v2('tagsPh');
 const ms=$('#memSearch');if(ms)ms.placeholder=v2('searchMem')}
const _renderPlaces=renderPlaces;
renderPlaces=function(){_renderPlaces();
 const b=$('#fBudget')?.value||'any',pl=$('#fPlace')?.value||'any',d=$('#fDuration')?.value||'any';
 const list=[...PLACES,...customPlaces].filter(p=>(placeFilter==='all'||p.vibe===placeFilter||p.custom)
  &&(b==='any'||p.budget===b||p.custom)&&(pl==='any'||(pl==='indoor')===!!p.indoor||p.custom)
  &&(d==='any'||p.duration===d||p.custom));
 $('#placeGrid').innerHTML=list.map(p=>placeCard(p,selPlaces.has(p.id))).join('');
 $$('#placeGrid .place').forEach(el=>el.onclick=()=>{const id=el.dataset.place;
  selPlaces.has(id)?selPlaces.delete(id):selPlaces.add(id);renderPlaces()})};
['#fBudget','#fPlace','#fDuration'].forEach(s=>{const el=$(s);if(el)el.onchange=renderPlaces});
/* QR for poll + response links */
function showQr(el,link){if(!el)return;
 el.innerHTML=`<img alt="QR" loading="lazy" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(link)}" onerror="this.remove()">
 <p class="muted">${v2('qrNote')}</p>`}
$('#pollCreate').addEventListener('click',()=>setTimeout(()=>showQr($('#pollQr'),$('#pollLink').value),50));
new MutationObserver(()=>{const l=$('#invLink');if(l&&l.value&&!$('#invQr')){const d=document.createElement('div');
 d.id='invQr';d.className='qr';l.after(d);showQr(d,l.value)}}).observe(document.body,{childList:true,subtree:true});
/* collect responses for analytics */
function collectResponse(){const h=location.hash.slice(1);if(!h.startsWith('r='))return;
 try{const r=decode(h.slice(2));const list=store.get('responses',[]);
  if(!list.some(x=>x.at===r.at&&JSON.stringify(x.ranked)===JSON.stringify(r.ranked))){
   list.push(r);store.set('responses',list.slice(-50))}}catch(e){}}
window.addEventListener('hashchange',()=>{collectResponse();renderAnalytics()});
function renderAnalytics(){const el=$('#v2Analytics');if(!el)return;const list=store.get('responses',[]);
 if(!list.length){el.innerHTML=`<h3>${v2('analytics')}</h3><p class="muted">${v2('noResp')}</p>`;return}
 const votes={},days={};list.forEach(r=>{(r.ranked||[]).forEach((id,i)=>votes[id]=(votes[id]||0)+(r.ranked.length-i));
  (r.days||[]).forEach(d=>days[d]=(days[d]||0)+1)});
 const max=Math.max(...Object.values(votes),1);
 const rows=Object.entries(votes).sort((a,b)=>b[1]-a[1]).map(([id,n])=>{const p=PLACES.find(x=>x.id===id)||{icon:'📍',fa:id,en:id};
  return `<div class="bar-row"><span>${p.icon} ${esc(placeName(p))}</span><span class="bar"><i style="width:${n/max*100}%"></i></span><b>${n}</b></div>`}).join('');
 const best=Object.entries(days).sort((a,b)=>b[1]-a[1])[0];
 el.innerHTML=`<h3>${v2('analytics')} · ${list.length} ${v2('responses')}</h3>${rows}
 ${best?`<p>🏆 ${v2('bestDay')}: <b>${esc(fmtDay(best[0]))}</b> (${best[1]})</p>`:''}`}

/* ---------- home: profile, streak, love note, calendar ---------- */
const NOTES={fa:['امروز هم انتخابم تویی، مثل هر روز 💗','لبخندت خونه‌ی منه 🏠💗','کنار تو معمولی‌ترین روزها هم جشنن 🎉','دلم برای صدات تنگ می‌شه حتی وقتی پیشمی 🎶','تو قشنگ‌ترین اتفاقِ برنامه‌ریزی‌نشده‌ی زندگی‌می 🌸','هر روز بیشتر از دیروز دوستت دارم، قول می‌دم 📈💗'],
en:['Today I choose you again, like every day 💗','Your smile is my home 🏠💗','With you, ordinary days feel like celebrations 🎉','I miss your voice even when you are near 🎶','You are the prettiest unplanned thing in my life 🌸','I love you more than yesterday, I promise 📈💗']};
let noteIdx=Math.floor(Date.now()/864e5);
let calCursor=new Date();calCursor.setDate(1);
function streak(){const days=new Set();Object.keys(store.get('daily',{})).forEach(k=>days.add(+k));
 Object.keys(store.get('moods',{})).forEach(d=>days.add(Math.floor(new Date(d+'T12:00')/864e5)));
 let s=0,d=Math.floor(Date.now()/864e5);if(!days.has(d))d--;
 while(days.has(d)){s++;d--}return s}
function renderHome2(){const el=$('#v2Home');if(!el)return;const prof=store.get('profile',{});
 const days=prof.since?Math.max(0,Math.floor((Date.now()-new Date(prof.since+'T00:00'))/864e5)):null;
 el.innerHTML=`<div class="grid2">
 <article class="card glass"><h3>${v2('profile')}</h3>
  <div class="couple"><span class="avatar" style="background:${esc(prof.c1||'#ffc2d1')}">${esc(prof.e1||'🐻')}</span>
  <span class="heart">💗</span><span class="avatar" style="background:${esc(prof.c2||'#b8c0ff')}">${esc(prof.e2||'🧸')}</span>
  <div><b>${esc(prof.n1||'—')} + ${esc(prof.n2||'—')}</b>
  ${days!==null?`<div class="muted">⏳ ${days} ${v2('together')}</div>`:''}</div></div>
  <div class="row wrap"><input id="pfN1" placeholder="${t('yourName')}" value="${esc(prof.n1||'')}"><input id="pfN2" placeholder="${t('partnerName')}" value="${esc(prof.n2||'')}"></div>
  <div class="row wrap"><input id="pfE1" maxlength="2" value="${esc(prof.e1||'🐻')}" aria-label="avatar 1"><input id="pfE2" maxlength="2" value="${esc(prof.e2||'🧸')}" aria-label="avatar 2">
  <input id="pfC1" type="color" value="${esc(prof.c1||'#ffc2d1')}" aria-label="color 1"><input id="pfC2" type="color" value="${esc(prof.c2||'#b8c0ff')}" aria-label="color 2"></div>
  <label><span>${v2('since')}</span><input id="pfSince" type="date" value="${esc(prof.since||'')}"></label>
  <button class="btn small primary" id="pfSave" type="button">${v2('save')}</button></article>
 <article class="card glass"><h3>${v2('streak')}</h3>
  <div class="stat-grid"><div class="stat"><b>${streak()}</b>${v2('streakDays')}</div>
  <div class="stat"><b>${store.get('jar',[]).length}</b>🫙</div>
  <div class="stat"><b>${store.get('memories',[]).length}</b>📸</div>
  <div class="stat"><b>${store.get('responses',[]).length}</b>💌</div></div>
  <h3>${v2('loveNote')}</h3><p class="big-note" id="loveNote">${NOTES[lang][noteIdx%NOTES[lang].length]}</p>
  <div class="row"><button class="btn small" id="noteBtn" type="button">${v2('newNote')}</button>
  <button class="btn small ghost" id="noteCopy" type="button">${t('copy')}</button></div></article></div>
 <article class="card glass"><div class="row" style="justify-content:space-between">
  <button class="btn small ghost" id="calPrev" type="button" aria-label="previous month">‹</button>
  <h3 style="margin:0">${v2('calendar')} · ${calCursor.toLocaleDateString(lang==='fa'?'fa-IR':'en-US',{month:'long',year:'numeric'})}</h3>
  <button class="btn small ghost" id="calNext" type="button" aria-label="next month">›</button></div>
  <div class="cal" id="calGrid"></div></article>`;
 $('#pfSave').onclick=()=>{store.set('profile',{n1:$('#pfN1').value.trim(),n2:$('#pfN2').value.trim(),
  e1:$('#pfE1').value||'🐻',e2:$('#pfE2').value||'🧸',c1:$('#pfC1').value,c2:$('#pfC2').value,since:$('#pfSince').value});
  renderHome2();toast(t('saved'))};
 $('#noteBtn').onclick=()=>{noteIdx++;$('#loveNote').textContent=NOTES[lang][noteIdx%NOTES[lang].length]};
 $('#noteCopy').onclick=()=>copyText($('#loveNote').textContent);
 $('#calPrev').onclick=()=>{calCursor.setMonth(calCursor.getMonth()-1);renderHome2()};
 $('#calNext').onclick=()=>{calCursor.setMonth(calCursor.getMonth()+1);renderHome2()};
 renderCalendar()}
function renderCalendar(){const grid=$('#calGrid');if(!grid)return;
 const y=calCursor.getFullYear(),m=calCursor.getMonth(),first=new Date(y,m,1),dim=new Date(y,m+1,0).getDate();
 const marks={};store.get('countdowns',[]).forEach(c=>{const d=new Date(c.date+'T12:00');
  if(d.getFullYear()===y&&d.getMonth()===m)marks[d.getDate()]=(marks[d.getDate()]||[]).concat('⏳ '+c.name)});
 store.get('responses',[]).forEach(r=>(r.days||[]).forEach(iso=>{const d=new Date(iso);
  if(d.getFullYear()===y&&d.getMonth()===m)marks[d.getDate()]=(marks[d.getDate()]||[]).concat('💘')}));
 const dow=lang==='fa'?['ش','ی','د','س','چ','پ','ج']:['Su','Mo','Tu','We','Th','Fr','Sa'];
 let html=dow.map(d=>`<div class="dow">${d}</div>`).join('');
 for(let i=0;i<first.getDay();i++)html+='<div></div>';
 const today=new Date();
 for(let d=1;d<=dim;d++){const isT=today.getFullYear()===y&&today.getMonth()===m&&today.getDate()===d;
  html+=`<div class="${isT?'today':''}">${d}${(marks[d]||[]).map(x=>`<span class="mark">${esc(x)}</span>`).join('')}</div>`}
 grid.innerHTML=html}
/* ---------- care v2 ---------- */
const CHECKIN={fa:['ارتباط‌مون این هفته','محبت و توجه','تفریح با هم','حمایت از هم','آرامش و امنیت'],en:['Communication this week','Affection & attention','Fun together','Support','Calm & safety']};
const REPAIR={fa:['یه مکث کوتاه و نفس عمیق 🌬️','احساست رو بدون سرزنش بگو 💬','حرفش رو کامل گوش بده 👂','مسئولیت سهم خودت رو بپذیر 🤲','یه قدم جبران کوچیک بردار 🌸','بغل و آشتی، بدون مرور دوباره 🤗'],
en:['Pause and breathe 🌬️','Say your feeling without blame 💬','Listen fully 👂','Own your part 🤲','One small repair step 🌸','Hug and reconnect 🤗']};
const MISSIONS={fa:['یه پیام صوتی ناز بفرست 🎙️','نوشیدنی مورد علاقه‌ش رو آماده کن ☕','یه خاطره‌ی قشنگ رو یادآوری کن 📸','۵ دقیقه فقط گوش بده 👂','یه یادداشت کوچیک یه جا قایم کن 💌','یه تعریف مشخص و واقعی بگو ✨'],
en:['Send a cute voice note 🎙️','Make their favorite drink ☕','Recall a pretty memory 📸','Just listen for 5 minutes 👂','Hide a tiny note somewhere 💌','Give one specific compliment ✨']};
let missionIdx=Math.floor(Date.now()/864e5);
function listCard(id,title,key,ph){const list=store.get(key,[]);
 return `<article class="card glass"><h3>${title}</h3><ul class="list" id="${id}List">
 ${list.map((x,i)=>`<li><span>${esc(typeof x==='string'?x:x.text)}</span><button class="del" data-k="${key}" data-i="${i}" aria-label="${t('delete')}">🗑️</button></li>`).join('')}</ul>
 <div class="row wrap"><input id="${id}Input" placeholder="${ph}"><button class="btn small" id="${id}Add" type="button">${t('add')}</button></div></article>`}
function wireList(id,key,extra){const btn=$('#'+id+'Add');if(!btn)return;
 btn.onclick=()=>{const v=$('#'+id+'Input').value.trim();if(!v)return;const l=store.get(key,[]);
  l.push(extra?extra(v):v);store.set(key,l);renderCare2()};
 $$('#'+id+'List .del').forEach(b=>b.onclick=()=>{const l=store.get(key,[]);l.splice(+b.dataset.i,1);
  store.set(key,l);renderCare2()})}
function renderCare2(){const el=$('#v2Care');if(!el)return;const hist=store.get('checkins',[]);
 const gifts=store.get('giftTrack',[]);const total=gifts.reduce((s,g)=>s+(+g.price||0),0);
 el.innerHTML=`<div class="grid2">
 <article class="card glass"><h3>${v2('checkin')}</h3>
  ${CHECKIN[lang].map((q,i)=>`<label><span>${q} · <b id="ckV${i}">3</b>/5</span>
   <input type="range" min="1" max="5" value="3" id="ck${i}"></label>`).join('')}
  <button class="btn small primary" id="ckSave" type="button">${v2('checkinSave')}</button>
  ${hist.length?`<div class="chart">${hist.slice(-8).map(h=>`<i style="height:${h.score/25*100}%"><small>${h.score}</small></i>`).join('')}</div>
  <p class="muted">${v2('score')}: ${hist[hist.length-1].score}/25</p>`:''}</article>
 <article class="card glass"><h3>${v2('mission')}</h3>
  <p class="big-note" id="missionText">${MISSIONS[lang][missionIdx%MISSIONS[lang].length]}</p>
  <button class="btn small" id="missionBtn" type="button">${v2('newMission')}</button>
  <h3>${v2('repair')}</h3><ul class="list checks" id="repairList"></ul></article>
 ${listCard('need',v2('needs')+' · '+v2('need'),'needs',v2('need'))}
 ${listCard('want',v2('needs')+' · '+v2('want'),'wants',v2('want'))}
 <article class="card glass"><h3>${v2('wall')}</h3><div class="wall">
  ${store.get('jar',[]).slice(-12).map(x=>`<span>💗 ${esc(x)}</span>`).join('')||'<span>🌸</span>'}</div></article>
 <article class="card glass"><h3>${v2('giftTrack')}</h3>
  <ul class="list">${gifts.map((g,i)=>`<li><span>🎁 ${esc(g.name)}</span><b>${(+g.price||0).toLocaleString(lang==='fa'?'fa-IR':'en-US')}</b>
  <button class="del" data-g="${i}" aria-label="${t('delete')}">🗑️</button></li>`).join('')}</ul>
  <p class="muted">Σ ${total.toLocaleString(lang==='fa'?'fa-IR':'en-US')}</p>
  <div class="row wrap"><input id="gtName" placeholder="${v2('giftName')}"><input id="gtPrice" type="number" min="0" placeholder="0">
  <button class="btn small" id="gtAdd" type="button">${t('add')}</button></div></article>
 <article class="card glass"><h3>${v2('anniv')}</h3><ul class="list checks" id="annivList"></ul></article>
 </div>`;
 CHECKIN[lang].forEach((_,i)=>{$('#ck'+i).oninput=e=>$('#ckV'+i).textContent=e.target.value});
 $('#ckSave').onclick=()=>{const score=CHECKIN[lang].reduce((s,_,i)=>s+ +$('#ck'+i).value,0);
  const h=store.get('checkins',[]);h.push({at:Date.now(),score});store.set('checkins',h);renderCare2();confetti()};
 $('#missionBtn').onclick=()=>{missionIdx++;$('#missionText').textContent=MISSIONS[lang][missionIdx%MISSIONS[lang].length]};
 const repairState=store.get('repair',REPAIR[lang].map(text=>({text,done:false})));
 $('#repairList').innerHTML=repairState.map((x,i)=>`<li class="${x.done?'done':''}">
  <input type="checkbox" data-i="${i}" ${x.done?'checked':''} style="width:auto"><span>${esc(x.text)}</span></li>`).join('');
 $$('#repairList input').forEach(c=>c.onchange=()=>{repairState[+c.dataset.i].done=c.checked;
  store.set('repair',repairState);renderCare2()});
 wireList('need','needs');wireList('want','wants');
 $('#gtAdd').onclick=()=>{const name=$('#gtName').value.trim();if(!name)return;
  const l=store.get('giftTrack',[]);l.push({name,price:+$('#gtPrice').value||0});
  store.set('giftTrack',l);renderCare2()};
 $$('[data-g]').forEach(b=>b.onclick=()=>{const l=store.get('giftTrack',[]);l.splice(+b.dataset.g,1);
  store.set('giftTrack',l);renderCare2()});
 const annivDefault=lang==='fa'?['رزرو مکان/رستوران','هدیه و کارت','گل','پلی‌لیست خاطره‌ها','عکس دونفره','یه سورپرایز کوچیک']
  :['Book place/restaurant','Gift & card','Flowers','Memory playlist','Couple photo','One small surprise'];
 const anniv=store.get('anniv',annivDefault.map(text=>({text,done:false})));
 $('#annivList').innerHTML=anniv.map((x,i)=>`<li class="${x.done?'done':''}">
  <input type="checkbox" data-i="${i}" ${x.done?'checked':''} style="width:auto"><span>${esc(x.text)}</span></li>`).join('');
 $$('#annivList input').forEach(c=>c.onchange=()=>{anniv[+c.dataset.i].done=c.checked;
  store.set('anniv',anniv);renderCare2()})}
/* ---------- ideas v2 ---------- */
const SEASONAL={fa:{spring:['🌷 پیک‌نیک بهاری','🌸 عکس زیر شکوفه‌ها'],summer:['🍦 بستنی و غروب','🏖️ روز ساحل'],autumn:['🍂 قدم برگ‌ریزان','☕ کافه و کتاب'],winter:['☃️ برف‌بازی','🍫 شکلات داغ و فیلم']},
en:{spring:['🌷 Spring picnic','🌸 Blossom photos'],summer:['🍦 Ice cream at sunset','🏖️ Beach day'],autumn:['🍂 Leafy walk','☕ Café & book'],winter:['☃️ Snow day','🍫 Hot chocolate & film']}};
function season(){const m=new Date().getMonth();return m<2||m===11?'winter':m<5?'spring':m<8?'summer':'autumn'}
const HOME_IDEAS={fa:['🍿 سینمای خانگی با پاپ‌کورن','👩‍🍳 آشپزی با هم','🧩 پازل و موسیقی','💃 رقص در آشپزخانه','🎲 شب بازی','🖌️ نقاشی دونفره'],
en:['🍿 Home cinema + popcorn','👩‍🍳 Cook together','🧩 Puzzle & music','💃 Kitchen dance','🎲 Game night','🖌️ Paint together']};
const LD_IDEAS={fa:['🎬 فیلم هم‌زمان با تماس تصویری','🍽️ شام مجازی با یه غذا','🎮 بازی آنلاین دونفره','💌 نامه‌ی دیجیتال هفتگی','🌅 طلوع/غروب هم‌زمان عکس بفرستید','📚 کتاب مشترک بخونید'],
en:['🎬 Watch-party video call','🍽️ Virtual dinner, same dish','🎮 Online co-op game','💌 Weekly digital letter','🌅 Sunrise/sunset photo swap','📚 Read the same book']};
const QCATS={fa:{deep:'عمیق 🌊',fun:'شاد 😄',cute:'ناز 🌸',flirty:'عاشقانه 💘'},en:{deep:'Deep 🌊',fun:'Fun 😄',cute:'Cute 🌸',flirty:'Romantic 💘'}};
const QDECK={fa:{deep:['یه ترس که کمتر به کسی گفتی؟','دوست داری چطور به یاد آورده بشی؟','یه درس سخت زندگی؟'],
fun:['اگه حیوان بودیم چی بودیم؟','بدترین آهنگی که عاشقشی؟','یه قدرت بی‌فایده‌ی جادویی؟'],
cute:['اولین چیزی که ازم یادته؟','لقب نازی که دوست داری؟','یه لحظه‌ی کوچیک با من که دوست داری تکرار بشه؟'],
flirty:['کدوم لبخندم بیشتر دلت رو می‌بره؟','قرار رؤیایی‌ت با من چیه؟','یه تعریف که دوست داری ازم بشنوی؟']},
en:{deep:['A fear you rarely share?','How do you want to be remembered?','A hard life lesson?'],
fun:['If we were animals, which ones?','Worst song you secretly love?','A useless magic power?'],
cute:['First thing you remember about me?','A cute nickname you like?','A tiny moment with me to repeat?'],
flirty:['Which of my smiles melts you?','Your dream date with me?','A compliment you love hearing from me?']}};
let qCat='deep',qIdx=0;
function renderIdeas2(){const el=$('#v2Ideas');if(!el)return;
 el.innerHTML=`<div class="grid2">
 <article class="card glass"><h3>${v2('seasonal')}</h3><ul class="list">
  ${SEASONAL[lang][season()].map(x=>`<li><span>${x}</span></li>`).join('')}</ul>
  <h3>${v2('homeDates')}</h3><ul class="list">${HOME_IDEAS[lang].map(x=>`<li><span>${x}</span></li>`).join('')}</ul></article>
 <article class="card glass"><h3>${v2('longDist')}</h3><ul class="list">
  ${LD_IDEAS[lang].map(x=>`<li><span>${x}</span></li>`).join('')}</ul>
  <h3>💬 ${v2('questions')}</h3>
  <div class="segmented" id="qCats">${Object.entries(QCATS[lang]).map(([k,l])=>
   `<button type="button" data-q="${k}" class="${k===qCat?'active':''}">${l}</button>`).join('')}</div>
  <div class="deck" id="qCard" style="margin-top:10px">💬 ${QDECK[lang][qCat][qIdx%QDECK[lang][qCat].length]}</div>
  <div class="row center"><button class="btn small primary" id="qNext" type="button">${t('shuffle')}</button></div></article></div>`;
 $$('#qCats button').forEach(b=>b.onclick=()=>{qCat=b.dataset.q;qIdx=0;renderIdeas2()});
 $('#qNext').onclick=()=>{qIdx=Math.floor(Math.random()*QDECK[lang][qCat].length);renderIdeas2()}}
renderAllPlaces=function(){const q=($('#ideaSearch')?.value||'').toLowerCase();
 const vibe=$('#ideaVibe')?.value||'any',bud=$('#ideaBudget')?.value||'any';const f=favs();
 const list=PLACES.filter(p=>(vibe==='any'||p.vibe===vibe)&&(bud==='any'||p.budget===bud)
  &&(!q||p.fa.includes(q)||p.en.toLowerCase().includes(q)))
  .sort((a,b)=>(f.has(b.id)-f.has(a.id)));
 $('#allPlaces').innerHTML=list.map(p=>placeCard(p,false)).join('');
 $$('#allPlaces .place').forEach(el=>el.onclick=e=>{const id=el.dataset.place;
  if(e.detail===2){const s=favs();s.has(id)?s.delete(id):s.add(id);
   store.set('favorites',[...s]);renderAllPlaces();renderPlaces();return}
  selPlaces.add(id);goto('poll');wizStep=2;renderWizard();renderPlaces();
  toast('📍 '+placeName(PLACES.find(p=>p.id===id)))})};
['#ideaSearch','#ideaVibe','#ideaBudget'].forEach(s=>{const el=$(s);
 if(el)el.addEventListener('input',renderAllPlaces)});
/* ---------- memories v2: tags/search/backup/share card ---------- */
const _memAdd=$('#memAdd').onclick;
$('#memAdd').onclick=()=>{const before=store.get('memories',[]).length;_memAdd&&_memAdd();
 const l=store.get('memories',[]);const tags=$('#memTags').value.trim();
 if(l.length>before&&tags){l[l.length-1].tags=tags.split(/[,،]/).map(x=>x.trim()).filter(Boolean);
  store.set('memories',l);$('#memTags').value=''}renderTimeline2()};
function renderTimeline2(){const q=($('#memSearch')?.value||'').toLowerCase();
 const list=store.get('memories',[]).slice().sort((a,b)=>b.date.localeCompare(a.date))
  .filter(m=>!q||(m.title+m.text+(m.tags||[]).join(' ')).toLowerCase().includes(q));
 $('#timeline').innerHTML=list.map((m,i)=>`<article><div class="mem-cover">${['🌸','💗','✨','🌅','🎉'][i%5]}</div>
  <small class="muted">${esc(m.date)}</small><h4 style="margin:.2em 0">${esc(m.title)}</h4>
  <p style="margin:0">${esc(m.text)}</p>
  ${(m.tags||[]).length?`<p class="tags">${m.tags.map(x=>'#'+esc(x)).join(' ')}</p>`:''}
  <button class="btn small ghost" data-card="${esc(m.title)}|${esc(m.date)}" type="button">${v2('shareCard')}</button></article>`).join('')
  ||`<p class="muted">${lang==='fa'?'هنوز خاطره‌ای ثبت نشده 🌸':'No memories yet 🌸'}</p>`;
 $$('#timeline [data-card]').forEach(b=>b.onclick=()=>memoryCard(b.dataset.card));
 const el=$('#v2Memories');if(el&&!el.innerHTML)renderBackup()}
const _renderTimeline=renderTimeline;renderTimeline=renderTimeline2;
const msEl=$('#memSearch');if(msEl)msEl.addEventListener('input',renderTimeline2);
function memoryCard(data){const [title,date]=data.split('|');
 const c=document.createElement('canvas');c.width=900;c.height=1150;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,900,1150);g.addColorStop(0,'#ffc2d1');g.addColorStop(1,'#b8c0ff');
 x.fillStyle=g;x.fillRect(0,0,900,1150);x.fillStyle='rgba(255,255,255,.75)';
 x.beginPath();x.roundRect(70,180,760,760,48);x.fill();
 x.fillStyle='#40232e';x.textAlign='center';x.font='120px serif';x.fillText('💘',450,420);
 x.font='bold 64px system-ui';x.fillText(title||'Date Bloom',450,600);
 x.font='40px system-ui';x.fillText(date||'',450,690);x.font='36px system-ui';
 x.fillText('Date Bloom 🌸',450,1030);
 c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);
  a.download='date-bloom-memory.png';a.click();URL.revokeObjectURL(a.href)})}
function renderBackup(){const el=$('#v2Memories');if(!el)return;
 el.innerHTML=`<h3>${v2('backup')}</h3><div class="row wrap">
 <button class="btn small primary" id="bkExport" type="button">${v2('export')}</button>
 <label class="btn small" style="margin:0">${v2('import')}<input id="bkImport" type="file" accept="application/json" hidden></label></div>`;
 $('#bkExport').onclick=()=>{const data={app:'date-bloom',version:2,exportedAt:new Date().toISOString(),data:{}};
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
   if(k.startsWith('bloom:')){try{data.data[k.slice(6)]=JSON.parse(localStorage.getItem(k))}catch(e){}}}
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  a.download='date-bloom-backup.json';a.click();URL.revokeObjectURL(a.href)};
 $('#bkImport').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{
  try{const parsed=JSON.parse(txt);const data=parsed.data||parsed;
   Object.entries(data).forEach(([k,v])=>store.set(k,v));toast(t('saved'));applyLang();renderV2()}
  catch(err){toast('⚠️ JSON')}})}}
/* ---------- v2 render orchestration ---------- */
function renderV2(){fillFilters();renderWizard();renderHome2();renderCare2();renderIdeas2();
 renderAnalytics();renderTimeline2();renderBackup();renderPlaces();renderAllPlaces()}
const _applyLang=applyLang;
applyLang=function(){_applyLang();renderV2()};
collectResponse();renderV2();

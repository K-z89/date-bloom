'use strict';
/* Date Bloom — no server: polls/responses travel inside URL hash; care data in localStorage. */
/* v4 multi-page: sections live on different pages, so $ returns a detached
   stub for anything not on this page instead of crashing the core. */
const $=s=>document.querySelector(s)||document.createElement('div'), $$=s=>[...document.querySelectorAll(s)];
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
const PAGE_HREF={home:'index.html',poll:'index.html#poll',care:'care.html',ideas:'ideas.html',
 memories:'memories.html',calendar:'calendar.html',about:'about.html'};
function goto(v){
 const here=document.body.dataset.page||'home';
 const local=(here==='home'&&(v==='home'||v==='poll'))||here===v;
 if(!local&&PAGE_HREF[v]){location.href=PAGE_HREF[v];return}
 $$('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view===v));
 $$('.view').forEach(s=>s.classList.toggle('active',s.id==='view-'+v));
 window.scrollTo({top:0,behavior:'smooth'})}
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
 const poll=pollObject(),link=location.origin+location.pathname.replace(/[^/]*$/,'index.html')+'#p='+encode(poll);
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
  const link=location.origin+location.pathname.replace(/[^/]*$/,'index.html')+'#r='+encode(resp);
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
 (bar.querySelector('i')||bar).style.width=(wizStep/3*100)+'%';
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
new MutationObserver(()=>{const l=$('#invLink');if(l&&l.value&&!document.querySelector('#invQr')){const d=document.createElement('div');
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

/* ================= Date Bloom v3 — paper, ink & a bit of wonk ================= */
/* default theme: warm paper (only when user never picked one) */
if(!store.get('theme',null)){store.set('theme','paper')}
(function(){const sel=$('#themeSel');
 if(![...sel.options].some(o=>o.value==='paper'))sel.prepend(new Option('📜 Paper & Ink','paper'));
 sel.value=store.get('theme','paper');document.body.dataset.theme=sel.value})();

/* ---- microcopy, rewritten like a person ---- */
Object.assign(T.fa,{
 tagline:'قرار بچین، بدون اون بحثِ همیشگیِ «کجا بریم؟»',
 home:'خونه',poll:'قرار بچینیم',care:'هواشو داشته باش',ideas:'ایده ندارم!',memories:'خاطره‌ها',
 heroTitle:'«هرجا تو بگی» دیگه تموم شد.',
 heroText:'چند تا جا و چند تا روز رو می‌چینی، لینک رو می‌فرستی، اون رتبه‌بندی می‌کنه و جوابش برمی‌گرده. همین. بقیه‌ی صفحه هم برای روزاییه که قرار نیست ولی دلت می‌خواد یه کاری برای رابطه‌تون کرده باشی.',
 heroCta:'بچینیم بریم ←',heroCta2:'اول یه ایده بده',
 honest:'راستش رو بگم: سروری در کار نیست. همه‌چیز داخل خودِ لینکه؛ یعنی هرکی لینک رو داشته باشه می‌تونه ببینتش. فقط برای همون یه نفر بفرست.',
 dailyTitle:'امروز چی‌ش خوب بود؟',dailySave:'بنویسش',saved:'نوشتمش، خیالت راحت',
 dailyPh:'یه چیز کوچیک… لازم نیست شعر بگی',
 complimentTitle:'یه تعریف، همین‌جوری',complimentBtn:'یکی دیگه',copy:'کپی کن',copied:'کپی شد، بفرستش',
 moodTitle:'امروز چطورید، هر دوتون؟',moodMe:'من',moodPartner:'اون',
 countTitle:'روزایی که نباید یادت بره',countName:'مثلاً: سالگردمون (آره همون)',add:'اضافه کن',
 daysLeft:'روز مونده',today:'امروزه، بدو!',passed:'گذشت… سال بعد جبران کن',
 pollTitle:'قرار رو بچین',pollSub:'سه قدمه. اسم‌ها، جاها، روزها. بعد لینک رو بفرست و منتظر جواب بمون — قسمت سختش همینه.',
 yourName:'اسمت',partnerName:'اسم اون (اگه خواستی)',question:'چی ازش می‌پرسی؟',questionPh:'کجا بریم؟ این بار واقعاً انتخاب کن 😌',
 pickPlaces:'کجاها رو می‌ذاری جلوش؟ (حداقل یکی)',pickDays:'کِی‌ها می‌تونی؟ (حداقل یکی)',
 note:'یه جمله‌ی اضافه (اختیاری)',notePh:'مثلاً: دلم برات تنگ شده، بهانه‌ست فقط',
 customPlacePh:'یه جای دیگه تو ذهنته؟ بنویس',customDayAdd:'این روز رو هم بذار',
 createLink:'لینک رو بساز',needPlace:'یه جا رو حداقل انتخاب کن، قرار روی هوا نمی‌شه',
 needDay:'روز رو هم بگو، وگرنه کی برید؟',
 linkReady:'تمومه. این لینک مال اونه، بفرستش:',share:'بفرست',preview:'خودم ببینمش',
 haveResponse:'جوابش برگشته؟ لینکش رو بچسبون اینجا',responsePh:'لینک جواب…',open:'بازش کن ببینم',
 savedPolls:'قرارایی که قبلاً چیدی',
 quizTitle:'زبان عشقش چیه اصلاً؟',quizStart:'بپرسیم ببینیم',quizResult:'ظاهراً اینه:',quizAgain:'از اول',
 jarTitle:'شیشه‌ی چیزای خوب',jarPh:'یه چیز خوب بنویس، بنداز تو شیشه',jarDraw:'شانسی یکی بردار',
 jarEmpty:'شیشه خالیه. یه چیزی بنداز توش، برای روزای گرفته‌ست.',
 remindTitle:'یادآوری‌های کوچیک',remindPh:'یه یادآوری دیگه…',
 bucketTitle:'لیست «یه روز با هم»',bucketPh:'یه آرزوی دونفره…',
 apologyTitle:'خراب کردی؟ پیام عذرخواهی بساز',apologyWhat:'چی شد؟',apologyFeel:'اون چه حسی پیدا کرد؟',
 apologyFix:'چطور جبرانش می‌کنی؟',apBuild:'بنویسش برام',
 giftTitle:'هدیه چی بخرم؟',occasion:'مناسبت',budget:'چقدر می‌خوای خرج کنی؟',personality:'چجور آدمیه؟',giftBtn:'ایده بده',
 genTitle:'چرخِ «نمی‌دونم کجا»',vibe:'چه حال‌وهوایی؟',weather:'هوا چطوره؟',genBtn:'بچرخونش',
 genNone:'با این فیلترا هیچی درنیومد. یکی‌شو شل کن.',
 deckTitle:'حرف بزنیم؟',shuffle:'یه کارت دیگه',
 allIdeas:'همه‌ی ایده‌ها، یه جا',memoryTitle:'خاطره‌ها',memTitlePh:'اسم این خاطره چیه؟',
 memTextPh:'چی شد؟ کجا بودید؟ چی‌ش یادت مونده؟',
 footer:'سرور نداره، اکانت نمی‌خواد، تبلیغ هم نداره. فقط تو، اون، و یه لینک.',
 inviteFrom:'یه دعوت از طرف',inviteQ:'کجا بریم، کِی بریم؟',
 rankHint:'به ترتیب علاقه بزن روشون. اولی یعنی «همینو می‌خوام».',
 dayHint:'روزایی که می‌تونی رو علامت بزن.',
 yourNote:'یه چیزی هم براش بنویس',yourNotePh:'کوتاه هم باشه قبوله',
 moodNow:'الان حالت چطوره؟',excitement:'چقدر ذوق داری؟ راستشو بگو',
 sendAnswer:'جوابم رو بفرست',answerReady:'جوابت آماده‌ست. این لینک رو برگردون براش:',
 needRank:'یه جا رو انتخاب کن حداقل',needDayAns:'یه روز رو هم بگو',
 dashTitle:'جواب داد!',chosenPlace:'انتخابش',chosenDay:'روزی که گفت',
 theirNote:'چی نوشته',theirMood:'حالش',exciteLevel:'ذوقش',countdown:'تا قرار',
 addCal:'بذارش تو تقویم (.ics)',checklist:'قبل از رفتن، اینا یادت نره',
 all:'همه',custom:'دلخواه',delete:'پاکش کن'});
Object.assign(T.en,{
 tagline:'Plan the date. Skip the “wherever you want” loop.',
 home:'Home',poll:'Plan a date',care:'Look after them',ideas:'No ideas!',memories:'Memories',
 heroTitle:'“Wherever you want” ends here.',
 heroText:'You line up a few places and a few days, send the link, they rank them and send an answer back. That’s it. The rest of this page is for the days with no date planned, when you still want to do something kind for the two of you.',
 heroCta:'Let’s plan it →',heroCta2:'Idea first, please',
 honest:'Honest bit: there is no server. Everything lives inside the link itself, so anyone holding the link can read it. Send it to that one person.',
 dailyTitle:'What was good about them today?',dailySave:'Write it down',saved:'Written. Safe with me.',
 dailyPh:'One small thing. No poetry required.',
 complimentTitle:'A compliment, just because',complimentBtn:'Another',copy:'Copy it',copied:'Copied — go send it',
 moodTitle:'How are you two, today?',moodMe:'Me',moodPartner:'Them',
 countTitle:'Dates you must not forget',countName:'e.g. Our anniversary (yes, that one)',add:'Add it',
 daysLeft:'days to go',today:'It’s today. Run!',passed:'Gone… make it up next year',
 pollTitle:'Line up the date',pollSub:'Three steps: names, places, days. Then send the link and wait for the answer — the hard part.',
 yourName:'Your name',partnerName:'Their name (optional)',question:'What are you asking?',questionPh:'Where shall we go? Actually pick this time 😌',
 pickPlaces:'Which places go on the list? (one at least)',pickDays:'When can you make it? (one at least)',
 note:'One extra line (optional)',notePh:'e.g. I miss you, this is just an excuse',
 customPlacePh:'Somewhere else in mind? Write it',customDayAdd:'Add this day too',
 createLink:'Make the link',needPlace:'Pick at least one place — dates need a where',
 needDay:'Pick a day too, or when are you going?',
 linkReady:'Done. This link is theirs — send it:',share:'Send it',preview:'Let me see it first',
 haveResponse:'Answer came back? Paste its link here',responsePh:'The answer link…',open:'Open it',
 savedPolls:'Dates you lined up before',
 quizTitle:'What is their love language, actually?',quizStart:'Let’s ask',quizResult:'Apparently:',quizAgain:'Start over',
 jarTitle:'The jar of good things',jarPh:'Write a good thing, drop it in',jarDraw:'Draw one at random',
 jarEmpty:'Jar’s empty. Drop something in — it’s for the grey days.',
 remindTitle:'Small reminders',remindPh:'Another reminder…',
 bucketTitle:'The “someday, together” list',bucketPh:'A two-person wish…',
 apologyTitle:'Messed up? Draft the apology',apologyWhat:'What happened?',apologyFeel:'How did it land for them?',
 apologyFix:'How will you make it right?',apBuild:'Write it for me',
 giftTitle:'What gift, though?',occasion:'Occasion',budget:'How much are you spending?',personality:'What are they like?',giftBtn:'Give me ideas',
 genTitle:'The “I don’t know where” wheel',vibe:'What mood?',weather:'What’s the weather doing?',genBtn:'Spin it',
 genNone:'Nothing matches those filters. Loosen one.',
 deckTitle:'Shall we talk?',shuffle:'Another card',
 allIdeas:'Every idea, one place',memoryTitle:'Memories',memTitlePh:'What do you call this one?',
 memTextPh:'What happened? Where were you? What stuck with you?',
 footer:'No server, no account, no ads. Just you, them, and a link.',
 inviteFrom:'An invitation from',inviteQ:'Where to, and when?',
 rankHint:'Tap them in order of wanting. First tap = “this one, please”.',
 dayHint:'Mark the days you can actually make.',
 yourNote:'Write them a line too',yourNotePh:'Short is fine',
 moodNow:'How are you right now?',excitement:'How excited? Honestly',
 sendAnswer:'Send my answer',answerReady:'Your answer is ready. Send this link back:',
 needRank:'Pick at least one place',needDayAns:'Pick a day too',
 dashTitle:'They answered!',chosenPlace:'Their pick',chosenDay:'The day they said',
 theirNote:'What they wrote',theirMood:'Their mood',exciteLevel:'Their excitement',countdown:'Until the date',
 addCal:'Put it in the calendar (.ics)',checklist:'Before you leave, don’t forget',
 all:'All',custom:'Custom',delete:'Delete it'});
Object.assign(V2.fa,{profile:'شما دوتا',together:'روزه با همید',since:'از کِی با همید؟',streak:'زنجیره‌تون',
 streakDays:'روز پشت سر هم',loveNote:'یادداشت امروز',newNote:'یکی دیگه',calendar:'تقویم‌تون',
 analytics:'جوابا چی می‌گن',noResp:'هنوز جوابی نیومده. وقتی لینک جواب رو باز کنی، اینجا جمع می‌شن.',
 mission:'مأموریت کوچیک امروز',newMission:'یه مأموریت دیگه',wall:'دیوار چیزای خوب',
 checkin:'حال رابطه، این هفته',repair:'بعد از دلخوری، این قدم‌ها',needs:'نیاز و خواسته',
 seasonal:'ایده‌ی این فصل',homeDates:'تو خونه هم می‌شه',longDist:'از راه دور هم می‌شه',
 backup:'پشتیبان، برای روز مبادا',export:'دانلود پشتیبان',import:'برگردون از فایل'});
Object.assign(V2.en,{profile:'You two',together:'days together',since:'Together since when?',streak:'Your streak',
 streakDays:'days in a row',loveNote:'Today’s note',newNote:'Another one',calendar:'Your calendar',
 analytics:'What the answers say',noResp:'No answers yet. Open an answer link and they gather here.',
 mission:'Today’s tiny mission',newMission:'Another mission',wall:'The wall of good things',
 checkin:'The relationship, this week',repair:'After a rough patch, these steps',needs:'Needs & wants',
 seasonal:'Ideas for this season',homeDates:'At home counts too',longDist:'Long distance counts too',
 backup:'Backup, for a rainy day',export:'Download backup',import:'Restore from file'});
const V3={fa:{kicker:'دفترچه‌ی قرارهای دونفره — شماره‌ی ۱',
 footnote:'*«هرجا تو بگی» یعنی هیچ‌کدوم‌تون انتخاب نکرده. ما اینجاییم که تمومش کنیم.',
 sign:'— با دست نوشته شده، تقریباً. کیان و بلاب‌ها 🐻🧸',
 printTicket:'چاپ بلیت قرار',trail:'دنباله‌ی قلب',trailOn:'قلب‌ها روشنن',trailOff:'قلب‌ها خاموشن',
 emptyMem:'هنوز خاطره‌ای ننوشتی. اولین قرار، اولین خنده، همون عکس تار… از یه جا شروع کن.',
 onbSkip:'ردش کن',onbNext:'بعدی',onbDone:'بزن بریم',
 onb:[['سلام. این دفترچه‌ی شماست.','قرار می‌چینی، لینک می‌فرستی، اون انتخاب می‌کنه. بدون اون گفت‌وگوی بی‌پایانِ «کجا بریم؟» — «هرجا تو بگی».','💌'],
 ['سرور؟ نداریم.','همه‌چیز داخل خود لینکه و بقیه‌ی چیزا فقط توی مرورگر خودت می‌مونه. یعنی خصوصی، ولی یعنی پشتیبان هم با خودته.','🔒'],
 ['بقیه‌ش برای روزای عادیه.','شیشه‌ی چیزای خوب، یادداشت روزانه، خاطره‌ها… رابطه فقط قرار نیست؛ وسط هفته هم هست.','🌸']],
 shortcuts:'میان‌برها',scRows:[['۱ تا ۵','رفتن به بخش‌ها'],['L','عوض کردن زبان'],['T','تم بعدی'],['?','همین پنجره'],['Esc','بستن پنجره‌ها']],
 ticketTitle:'بلیت قرار',admit:'ورود برای دو نفر'},
en:{kicker:'A two-person date notebook — no. 1',
 footnote:'*“Wherever you want” means neither of you chose. We are here to end that.',
 sign:'— written by hand, almost. Kian & the blobs 🐻🧸',
 printTicket:'Print the date ticket',trail:'Heart trail',trailOn:'Hearts on',trailOff:'Hearts off',
 emptyMem:'No memories written yet. The first date, the first laugh, that blurry photo… start somewhere.',
 onbSkip:'Skip',onbNext:'Next',onbDone:'Let’s go',
 onb:[['Hi. This is your notebook.','You line up a date, send a link, they choose. No more of that endless “where to?” — “wherever you want”.','💌'],
 ['A server? We don’t have one.','Everything lives inside the link, and the rest stays in your browser. Private, yes — but backups are on you.','🔒'],
 ['The rest is for ordinary days.','The jar of good things, daily notes, memories… a relationship is not just dates; it is midweek too.','🌸']],
 shortcuts:'Shortcuts',scRows:[['1–5','Jump to a section'],['L','Switch language'],['T','Next theme'],['?','This window'],['Esc','Close windows']],
 ticketTitle:'Date ticket',admit:'Admit two'}};
const v3=k=>(V3[lang]&&V3[lang][k])||V3.en[k]||k;

/* ---- illustrated place covers (layered SVG scenes, not emoji-on-gradient) ---- */
const SCENE_PALETTES=[['#f7d9b0','#e4572e','#8c2f39'],['#cfe3c0','#7d9b76','#3f5a3a'],['#2e2a4f','#7d8cc4','#f2c14e'],
 ['#f3e7cf','#c9a86a','#6b4f2a'],['#f6c9b8','#c73e54','#5e2430'],['#bfe0ea','#4a90a4','#1f4a5a'],['#e8d8f0','#9b7bb8','#4a3566']];
const MOTIFS={
 cup:'<path d="M38 44h34v16a12 12 0 0 1-12 12h-10A12 12 0 0 1 38 60z" fill="#fff7ea"/><path d="M72 48h6a8 8 0 0 1 0 16h-7" fill="none" stroke="#fff7ea" stroke-width="5"/><path d="M48 36c0-6 6-6 6-12M62 36c0-6 6-6 6-12" stroke="#fff7ea" stroke-width="4" fill="none" stroke-linecap="round"/>',
 blanket:'<path d="M22 70l34-16 34 16-34 14z" fill="#fff7ea"/><path d="M39 62l34 16M73 62L39 78M56 54v30" stroke="#c73e54" stroke-width="3"/><circle cx="56" cy="66" r="7" fill="#f2c14e"/>',
 ticket:'<rect x="24" y="40" width="64" height="34" rx="5" fill="#fff7ea" transform="rotate(-6 56 57)"/><path d="M70 42v30" stroke="#8c2f39" stroke-width="3" stroke-dasharray="4 4" transform="rotate(-6 56 57)"/><path d="M34 57l10-8v16z" fill="#c73e54" transform="rotate(-6 56 57)"/>',
 building:'<path d="M30 78V38l26-14 26 14v40z" fill="#fff7ea"/><path d="M24 40l32-18 32 18" fill="none" stroke="#fff7ea" stroke-width="6" stroke-linecap="round"/><rect x="48" y="56" width="16" height="22" fill="#8c2f39"/><circle cx="56" cy="44" r="5" fill="#f2c14e"/>',
 skyline:'<path d="M14 80V50h14V36h14v20h12V28h16v30h14v22z" fill="#fff7ea" opacity=".92"/><g fill="#f2c14e"><rect x="20" y="58" width="5" height="5"/><rect x="48" y="40" width="5" height="5"/><rect x="66" y="48" width="5" height="5"/><rect x="34" y="44" width="5" height="5"/></g><circle cx="88" cy="24" r="9" fill="#f2c14e"/>',
 wave:'<path d="M8 62c12-12 24-12 36 0s24 12 36 0 16-10 24-4v22H8z" fill="#fff7ea" opacity=".9"/><path d="M8 48c12-12 24-12 36 0s24 12 36 0" fill="none" stroke="#fff7ea" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="24" r="10" fill="#f2c14e"/>',
 book:'<path d="M56 34c-8-7-20-8-30-4v42c10-4 22-3 30 4 8-7 20-8 30-4V30c-10-4-22-3-30 4z" fill="#fff7ea"/><path d="M56 34v42" stroke="#8c2f39" stroke-width="3"/><path d="M34 42c6-2 12-1 16 2M62 44c4-3 10-4 16-2" stroke="#c9a86a" stroke-width="3" fill="none" stroke-linecap="round"/>',
 pot:'<path d="M34 46h44l-4 30a8 8 0 0 1-8 7H46a8 8 0 0 1-8-7z" fill="#fff7ea"/><rect x="30" y="38" width="52" height="9" rx="4" fill="#f2c14e"/><path d="M46 30c0-6 6-6 6-12M62 30c0-6 6-6 6-12" stroke="#fff7ea" stroke-width="4" fill="none" stroke-linecap="round"/>',
 dice:'<rect x="28" y="30" width="52" height="52" rx="12" fill="#fff7ea" transform="rotate(-8 54 56)"/><g fill="#c73e54"><circle cx="42" cy="44" r="5"/><circle cx="66" cy="44" r="5"/><circle cx="54" cy="56" r="5"/><circle cx="42" cy="68" r="5"/><circle cx="66" cy="68" r="5"/></g>',
 mic:'<rect x="48" y="18" width="16" height="34" rx="8" fill="#fff7ea"/><path d="M38 42a18 18 0 0 0 36 0M56 60v14M42 80h28" stroke="#fff7ea" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M84 26v22M84 26l12-4v22" stroke="#f2c14e" stroke-width="4" fill="none"/><circle cx="80" cy="50" r="5" fill="#f2c14e"/><circle cx="92" cy="46" r="5" fill="#f2c14e"/>',
 tree:'<path d="M56 82V56" stroke="#6b4f2a" stroke-width="7" stroke-linecap="round"/><circle cx="56" cy="38" r="24" fill="#fff7ea" opacity=".95"/><circle cx="36" cy="50" r="15" fill="#fff7ea" opacity=".8"/><circle cx="76" cy="50" r="15" fill="#fff7ea" opacity=".8"/><g fill="#c73e54"><circle cx="46" cy="34" r="3.4"/><circle cx="64" cy="44" r="3.4"/><circle cx="56" cy="26" r="3.4"/></g>',
 cake:'<path d="M28 82V58h56v24z" fill="#fff7ea"/><path d="M28 58c8 8 14-4 22 2s14-6 20 0 10 2 14-2v-8H28z" fill="#c73e54"/><path d="M56 50V36" stroke="#f2c14e" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="31" r="5" fill="#f2c14e"/>',
 camera:'<rect x="24" y="38" width="64" height="42" rx="8" fill="#fff7ea"/><path d="M42 38l6-10h16l6 10" fill="#fff7ea"/><circle cx="56" cy="59" r="13" fill="#33231d"/><circle cx="56" cy="59" r="7" fill="#7d8cc4"/><circle cx="79" cy="47" r="3" fill="#c73e54"/>',
 lotus:'<path d="M56 76c-16 0-28-10-30-26 12 0 22 6 30 16 8-10 18-16 30-16-2 16-14 26-30 26z" fill="#fff7ea"/><path d="M56 70c-7-8-9-18-6-30 8 6 12 14 12 24 0-10 4-18 12-24 3 12 1 22-6 30z" fill="#f2a18e"/><path d="M22 84c22 6 46 6 68 0" stroke="#fff7ea" stroke-width="4" fill="none" stroke-linecap="round"/>',
 stars:'<circle cx="86" cy="26" r="11" fill="#f2c14e"/><circle cx="81" cy="22" r="10" fill="#2e2a4f"/><g fill="#fff7ea"><path d="M28 24l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M56 52l2.4 6.4L65 61l-6.6 2.6L56 70l-2.4-6.4L47 61l6.6-2.6z"/><circle cx="40" cy="70" r="3"/><circle cx="78" cy="66" r="2.6"/></g><path d="M14 88c24-14 60-14 84 0v8H14z" fill="#fff7ea" opacity=".85"/>',
 bag:'<path d="M32 42h48l-5 42H37z" fill="#fff7ea"/><path d="M44 42a12 12 0 0 1 24 0" fill="none" stroke="#fff7ea" stroke-width="6"/><path d="M56 56c-2-5-12-4-12 2 0 5 7 8 12 12 5-4 12-7 12-12 0-6-10-7-12-2z" fill="#c73e54"/>',
 boat:'<path d="M56 20v40M56 24l24 30H56zM56 34L38 54h18z" fill="#fff7ea"/><path d="M24 66h64l-9 14H34z" fill="#8c2f39"/><path d="M12 88c10-7 20-7 30 0s20 7 30 0 16-6 24-2" stroke="#fff7ea" stroke-width="4" fill="none" stroke-linecap="round"/>',
 flower:'<g><circle cx="56" cy="34" r="11" fill="#f2a18e"/><circle cx="38" cy="48" r="11" fill="#f6c9b8"/><circle cx="74" cy="48" r="11" fill="#f6c9b8"/><circle cx="45" cy="64" r="11" fill="#f2a18e"/><circle cx="67" cy="64" r="11" fill="#f2a18e"/><circle cx="56" cy="50" r="9" fill="#f2c14e"/></g><path d="M56 72v16" stroke="#4c7a4f" stroke-width="5" stroke-linecap="round"/>',
 car:'<path d="M18 66l8-22a8 8 0 0 1 8-5h40a8 8 0 0 1 8 5l8 22v14H78a10 10 0 0 0-20 0H50a10 10 0 0 0-20 0H18z" fill="#fff7ea"/><path d="M34 46h20v12H29zM60 46h16l6 12H60z" fill="#7d8cc4"/><circle cx="40" cy="80" r="7" fill="#33231d"/><circle cx="68" cy="80" r="7" fill="#33231d"/>',
 palette:'<path d="M56 24a32 30 0 1 0 14 56c8 0 6-10 13-12 8-2 13-8 13-17C96 34 78 24 56 24z" fill="#fff7ea"/><g><circle cx="40" cy="42" r="6" fill="#c73e54"/><circle cx="60" cy="36" r="6" fill="#f2c14e"/><circle cx="76" cy="50" r="6" fill="#7d9b76"/><circle cx="42" cy="62" r="6" fill="#7d8cc4"/></g>',
 heart:'<path d="M56 80C34 62 24 50 24 38c0-10 8-16 16-16 7 0 13 4 16 10 3-6 9-10 16-10 8 0 16 6 16 16 0 12-10 24-32 42z" fill="#fff7ea"/>'};
const MOTIF_BY_ID={cafe:'cup',tea:'cup',coffeehome:'cup',hotpot:'pot',sushi:'pot',cooking:'pot',picnic:'blanket',
 cinema:'ticket',theatre:'ticket',ballet:'ticket',comedy:'mic',concert:'mic',karaoke:'mic',museum:'building',
 planetarium:'stars',observatory:'stars',stars:'stars',rooftop:'skyline',oldtown:'skyline',beach:'wave',lake:'wave',
 waterfall:'wave',boat:'boat',bookstore:'book',library:'book',poetry:'book',game:'dice',puzzle:'dice',lego:'dice',
 escape:'dice',bowling:'dice',mini:'dice',arcade:'dice',walk:'tree',hike:'tree',bike:'tree',run:'tree',yoga:'lotus',
 spa:'lotus',dessert:'cake',baking:'cake',chocolate:'cake',brunch:'cake',breakfast:'cake',photo:'camera',
 market:'bag',farmers:'bag',thrift:'bag',garden:'flower',perfume:'flower',drive:'car',train:'car',art:'palette',
 paintnight:'palette',pottery:'palette',aquarium:'wave',zoo:'tree',vinyl:'mic',moviehome:'ticket',dance:'mic',
 stargarden:'stars',snow:'stars',rainwalk:'wave',wine:'tree'};
function sceneSvg(p){const pal=SCENE_PALETTES[(p.id.charCodeAt(0)+p.id.length)%SCENE_PALETTES.length];
 const motif=MOTIFS[MOTIF_BY_ID[p.id]||'heart'];
 return `<svg viewBox="0 0 112 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="112" height="96" fill="${pal[0]}"/><circle cx="92" cy="18" r="13" fill="${pal[2]}" opacity=".35"/>
 <path d="M0 78c20-12 38-14 56-6s38 6 56-4v28H0z" fill="${pal[1]}" opacity=".55"/>
 <path d="M0 88c24-10 44-10 66-4s34 4 46-2v14H0z" fill="${pal[2]}" opacity=".5"/>
 <g transform="translate(0,-2)">${motif}</g></svg>`}
placeCard=function(p,sel,rank){const f=favs().has(p.id);
 return `<button type="button" class="place tilt ${sel?'sel':''}" data-place="${esc(p.id)}" aria-pressed="${!!sel}">
 ${rank?`<span class="rank">${rank}</span>`:''}<span class="fav" aria-hidden="true">${f?'⭐':''}</span>
 <span class="cover">${sceneSvg(p)}</span><b>${esc(placeName(p))}</b>
 <span class="tags">${VIBES[lang][p.vibe]||''} · ${BUDGETS[lang][p.budget]||''} · ${p.indoor?v2('indoor'):v2('outdoor')}</span>
 <span class="vibe-meter" title="vibe ${p.vibeScore||70}%"><i style="width:${p.vibeScore||70}%"></i></span></button>`};

/* polaroid cover + human empty state */
const _renderTimeline2=renderTimeline2;
renderTimeline2=function(){_renderTimeline2();
 $$('#timeline article').forEach((a,i)=>{const cov=a.querySelector('.mem-cover');
  if(cov)cov.innerHTML=sceneSvg(PLACES[(i*7+3)%PLACES.length])});
 const tl=$('#timeline');
 if(tl&&!store.get('memories',[]).length)
  tl.innerHTML=`<div class="empty-state"><svg viewBox="0 0 140 100" aria-hidden="true">
   <rect x="18" y="14" width="72" height="66" rx="4" fill="none" stroke="currentColor" stroke-width="3" transform="rotate(-5 54 47)"/>
   <path d="M28 66l18-20 14 14 10-9 14 15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
   <circle cx="40" cy="30" r="5" fill="currentColor"/>
   <path d="M104 30c-2-6-13-5-13 2 0 6 7 9 13 14 6-5 13-8 13-14 0-7-11-8-13-2z" fill="currentColor" opacity=".75"/>
   <path d="M96 66c8 2 14 8 18 16M106 76l9 8-12 1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
   <p>${v3('emptyMem')}</p></div>`};
renderTimeline=renderTimeline2;

/* dashboard ticket stub + print */
function decorateDashboard(){const sp=$('#special');if(!sp||sp.querySelector('.ticket-stub'))return;
 const dash=sp.querySelector('.dash');if(!dash)return;
 const vals=[...dash.querySelectorAll('.v')].map(x=>x.textContent.trim());
 const stub=document.createElement('div');stub.className='ticket-stub';
 stub.innerHTML=`<span class="stub-side">${v3('admit')}</span><h4>🎟️ ${v3('ticketTitle')}</h4>
  <p><b>${esc(vals[0]||'')}</b></p><p>${esc(vals[1]||'')}</p><p>${esc(vals[2]||'')}</p>`;
 dash.after(stub);
 const row=sp.querySelector('.row.center.wrap');
 if(row&&!document.querySelector('#printTicketBtn')){const b=document.createElement('button');
  b.className='btn';b.id='printTicketBtn';b.type='button';b.textContent='🖨️ '+v3('printTicket');
  b.onclick=()=>window.print();row.appendChild(b)}}
new MutationObserver(()=>decorateDashboard()).observe($('#special'),{childList:true});

/* hero/footer copy that lives outside T */
function renderV3Copy(){const k=$('#heroKicker');if(k)k.textContent=v3('kicker');
 const f=$('#heroFootnote');if(f)f.textContent=v3('footnote');
 const s=$('#footerSign');if(s)s.textContent=v3('sign');
 const st=document.querySelector('.sticker-a');
 if(st)st.textContent=lang==='fa'?'بدون «هرجا تو بگی»!*':'no “wherever you want”!*';
 const sb=document.querySelector('.sticker-b');
 if(sb)sb.textContent=lang==='fa'?'از همین امروز':'est. today, probably'}
const _applyLang3=applyLang;
applyLang=function(){_applyLang3();renderV3Copy()};
applyLang();

/* ---- onboarding (once, skippable) + shortcuts ---- */
function closeOverlays(){$('#v3Overlays').innerHTML=''}
function showOnboarding(step=0){const cards=v3('onb');const[title,text,art]=cards[step];
 $('#v3Overlays').innerHTML=`<div class="v3-backdrop" role="dialog" aria-modal="true" aria-label="${esc(title)}">
 <div class="v3-sheet"><span class="tape" aria-hidden="true"></span>
 <div class="onb-art">${art}</div><h2>${esc(title)}</h2><p>${esc(text)}</p>
 <div class="onb-dots">${cards.map((_,i)=>`<i class="${i===step?'on':''}"></i>`).join('')}</div>
 <div class="row" style="justify-content:space-between">
 <button class="btn small ghost" id="onbSkip" type="button">${v3('onbSkip')}</button>
 <button class="btn small primary" id="onbNext" type="button">${step===cards.length-1?v3('onbDone'):v3('onbNext')}</button>
 </div></div></div>`;
 const done=()=>{store.set('onboarded',true);closeOverlays();confettiHearts(14)};
 $('#onbSkip').onclick=done;
 $('#onbNext').onclick=()=>step===cards.length-1?done():showOnboarding(step+1);
 $('#onbNext').focus()}
function showShortcuts(){$('#v3Overlays').innerHTML=`<div class="v3-backdrop" role="dialog" aria-modal="true" aria-label="${v3('shortcuts')}">
 <div class="v3-sheet"><span class="tape" aria-hidden="true"></span><h2>⌨️ ${v3('shortcuts')}</h2>
 <div class="shortcut-rows">${v3('scRows').map(([k,d])=>`<div><span>${esc(d)}</span><kbd>${esc(k)}</kbd></div>`).join('')}</div>
 <button class="btn small primary" id="scClose" type="button">${v3('onbDone')}</button></div></div>`;
 $('#scClose').onclick=closeOverlays;$('#scClose').focus()}
document.addEventListener('keydown',e=>{
 const tag=(e.target.tagName||'').toLowerCase();
 if(e.key==='Escape'){closeOverlays();return}
 if(tag==='input'||tag==='textarea'||tag==='select'||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='?'){showShortcuts();return}
 const views=['home','poll','care','ideas','memories','calendar','about'];
 if(e.key>='1'&&e.key<='7'){goto(views[+e.key-1]);return}
 if(e.key.toLowerCase()==='l'){$('#langBtn').click();return}
 if(e.key.toLowerCase()==='t'){const sel=$('#themeSel');
  sel.selectedIndex=(sel.selectedIndex+1)%sel.options.length;
  sel.dispatchEvent(new Event('change'));toast(sel.options[sel.selectedIndex].text)}});

/* ---- micro-interactions: magnetic, tilt, cursor hearts, haptics ---- */
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer=matchMedia('(pointer: fine)').matches;
function confettiHearts(n=26){if(reducedMotion)return;
 for(let i=0;i<n;i++){const s=document.createElement('span');s.className='confetti-heart';
  s.textContent=['♥','♡','✿','✦'][i%4];s.style.left=Math.random()*100+'vw';
  s.style.fontSize=(13+Math.random()*20)+'px';s.style.animationDuration=(1.7+Math.random()*1.7)+'s';
  s.style.color=['#c73e54','#e4572e','#f2c14e','#7d9b76'][i%4];
  document.body.appendChild(s);setTimeout(()=>s.remove(),3600)}}
const _confetti=confetti;confetti=function(){_confetti();confettiHearts(18)};
if(finePointer&&!reducedMotion){
 document.addEventListener('pointermove',e=>{
  const m=e.target.closest&&e.target.closest('.magnetic');
  $$('.magnetic').forEach(b=>{if(b!==m)b.style.transform=''});
  if(m){const r=m.getBoundingClientRect();
   m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22}px) rotate(-.5deg)`}
  const card=e.target.closest&&e.target.closest('.place.tilt');
  if(card){const r=card.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   card.style.transform=`perspective(640px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-4px)`}});
 document.addEventListener('pointerout',e=>{
  const card=e.target.closest&&e.target.closest('.place.tilt');
  if(card&&!card.contains(e.relatedTarget))card.style.transform=''});
 let lastHeart=0;
 document.addEventListener('pointermove',e=>{
  if(!store.get('trail',true))return;const now=performance.now();
  if(now-lastHeart<90)return;lastHeart=now;
  const h=document.createElement('span');h.className='cursor-heart';h.textContent='♥';
  h.style.left=e.clientX+'px';h.style.top=e.clientY+'px';
  h.style.fontSize=(10+Math.random()*9)+'px';
  document.body.appendChild(h);setTimeout(()=>h.remove(),920)})}
(function(){const btn=document.createElement('button');btn.className='pill';btn.type='button';btn.id='trailBtn';
 const paint=()=>{btn.textContent='♥ '+(store.get('trail',true)?v3('trailOn'):v3('trailOff'));
  btn.setAttribute('aria-pressed',String(!!store.get('trail',true)))};
 btn.onclick=()=>{store.set('trail',!store.get('trail',true));paint()};
 paint();$('.top-actions').appendChild(btn);
 const sc=document.createElement('button');sc.className='pill';sc.type='button';sc.textContent='?';
 sc.setAttribute('aria-label',v3('shortcuts'));sc.onclick=showShortcuts;
 $('.top-actions').appendChild(sc)})();
document.addEventListener('click',e=>{
 if(e.target.closest&&e.target.closest('button')&&navigator.vibrate)navigator.vibrate(8)});

/* brief paper skeleton, then onboarding for first-timers */
(function(){const sk=document.createElement('div');sk.className='skeleton';sk.setAttribute('aria-hidden','true');
 sk.innerHTML='<div class="sk-card"><i></i><i></i><i></i><i></i></div>';
 document.body.appendChild(sk);
 setTimeout(()=>{sk.classList.add('gone');setTimeout(()=>sk.remove(),280);
  if(!store.get('onboarded',false)&&!location.hash&&(document.body.dataset.page||'home')==='home')showOnboarding(0)},reducedMotion?60:380)})();

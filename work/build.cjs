const fs=require('node:fs'),path=require('node:path');
const preview=process.argv.includes('--preview');
const base=preview?'https://dongjas2.github.io/unsemoa24/':'https://unsemoa24.com/';
const ext=preview?'.html':'';
const dir=preview?'_site':'public';
const measurementId='G-271YYBE92Z';
const siteVerification={'google-site-verification':'','naver-site-verification':'625055d69197c195456b1eae01262ac0171d8397'};
const naverByRoom={
 saju:'ea89fbebc14f6f2e93dedd07bdf1d82da2d053b6',
 tarot:'d5dc7bade2b63b2a13f435a94399fef1c059602e',
 match:'e844b20952a43dff52e32f72500977f88bde436f',
 love:'cc800e3e1ea14e8116cda8ee57257f7056a01a1f',
 money:'9b09e49b867ed3a46c4b95e09fcfca6d74bfa445',
 dream:'57d0b16b58085a7fe77e398c0fee71da2e71fb18',
 star:'ec3954a0d1d137ec41e5156a04113e36bc412b13',
 name:'88df5af264c61bf36e2075b3a426a4ecfa69f5dc',
 year:'2dc9ce96b23444701b5e3d4e2d9a4e77392324a8',
 today:'cdb5ba27c7e75508eb793e7996edf0d0665573e9',
};
function verificationTags(tool){
 const tags={...siteVerification};
 if(tool){
  const code=naverByRoom[tool.key];
  if(!/^[a-f0-9]{40}$/.test(code))throw Error('네이버 소유 확인 코드 누락 또는 형식 오류 '+tool.key);
  tags['naver-site-verification']=code;
 }
 return Object.entries(tags).filter(([,value])=>value).map(([name,value])=>{
  if(!/^[A-Za-z0-9_=-]+$/.test(value))throw Error('사이트 소유권 확인 코드 형식을 확인해 주세요.');
  return '<meta name="'+name+'" content="'+value+'">';
 }).join('\n');
}
const analytics=!preview && /^G-[A-Z0-9]{10}$/.test(measurementId);
const adsCode=preview?'':'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9264947296424606" crossorigin="anonymous"></script>';
const analyticsStyle=analytics?`<style>
#statsPrompt{background:#f8f2e7;border-block:1px solid var(--line);color:#58493b;font-size:14px}
#statsPrompt .wrap{display:flex;align-items:center;justify-content:center;gap:12px 20px;padding:13px 0;flex-wrap:wrap}
#statsPrompt p{margin:0;max-width:46em}
#statsPrompt strong{color:var(--ink);margin-right:7px}
#statsPrompt a,#statsSettings{text-decoration:underline;text-underline-offset:3px}
#statsPrompt .choices{display:flex;gap:9px}
#statsPrompt button{font-weight:600;background:#fffdf8;color:var(--ink);border:1px solid #bda98f;border-radius:10px;padding:7px 18px;min-height:42px}
#statsPrompt button:hover,#statsPrompt [aria-pressed=true]{border-color:var(--red);color:var(--red)}
#statsSettings{color:#635140;min-height:38px}
@media(max-width:760px){#statsPrompt{font-size:13px}#statsPrompt .choices{flex:1}#statsPrompt button{flex:1;white-space:nowrap}}
</style>`:'';
const statsPrompt=analytics?`<aside id="statsPrompt" aria-labelledby="statsTitle" hidden><div class="wrap"><p><strong id="statsTitle">방문 통계 쿠키</strong>동의하면 Google 애널리틱스로 페이지 방문을 집계해요. 입력값과 풀이 결과는 보내지 않아요. 거절해도 운세를 볼 수 있어요. 광고 쿠키와는 별도예요. <a href="https://unsemoa24.com/privacy">자세히 보기</a></p><div class="choices"><button type="button" id="statsNo">거절</button><button type="button" id="statsYes">동의</button></div></div></aside>`:'';
const statsSettings=analytics?'<button type="button" id="statsSettings" aria-controls="statsPrompt" aria-expanded="false" hidden>통계 쿠키 설정</button>':'';

// Execution is scoped to the production host. Keep analytics out of the form document.
function configureStats(id,canonical){
 if(location.origin!==new URL(canonical).origin)return;
 const get=name=>document.getElementById(name);
 const panel=get('statsPrompt'),settings=get('statsSettings'),yes=get('statsYes'),no=get('statsNo');
 const key='unsemoa24-stats-v1';
 let frame=null;
 function saved(){
  try{return localStorage.getItem(key)}catch{return null}
 }
 function show(open){
  panel.hidden=!open;
  settings.setAttribute('aria-expanded',String(open));
 }
 function start(){
  if(frame)return;
  // Isolate automatic event listeners from inputs, results, links and history changes.
  frame=document.createElement('iframe');
  frame.hidden=true;
  frame.title='페이지 방문 통계';
  frame.referrerPolicy='no-referrer';
  frame.dataset.canonical=canonical;
  frame.src='/visit';
  document.body.append(frame);
 }
 function stop(){
  if(frame){
   try{frame.contentWindow['ga-disable-'+id]=true}catch{}
   frame.remove();
   frame=null;
  }
  try{
   for(const name of ['_ga','_ga_'+id.slice(2)]){
    document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
   }
  }catch{}
 }
 function apply(choice){
  const agreed=choice==='yes',declined=choice==='no';
  yes.setAttribute('aria-pressed',String(agreed));
  no.setAttribute('aria-pressed',String(declined));
  settings.textContent='통계 쿠키 설정'+(agreed?' · 동의':declined?' · 거절':'');
  show(!agreed&&!declined);
  if(agreed)start();
  else if(frame||declined)stop();
 }
 function choose(choice){
  const editing=settings.dataset.editing==='true';
  try{localStorage.setItem(key,choice)}catch{}
  apply(choice);
  if(editing)settings.focus();
  settings.dataset.editing='';
 }
 yes.onclick=()=>choose('yes');
 no.onclick=()=>choose('no');
 settings.hidden=false;
 settings.onclick=()=>{
  show(true);
  settings.dataset.editing='true';
  no.focus();
 };
 addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(saved())});
 addEventListener('pageshow',e=>{if(e.persisted)apply(saved())});
 apply(saved());
}
// Only this same-origin document loads the tag. Its URL never carries page or form data.
function countVisit(id,origin,titles){
 const frame=window.frameElement;
 if(!origin.includes(location.origin)||location.search||location.hash||!frame||!frame.isConnected)return;
 if(frame.contentWindow!==window||parent.location.origin!==origin)return;
 if(parent.document.getElementById('statsYes')?.getAttribute('aria-pressed')!=='true')return;
 try{if(localStorage.getItem('unsemoa24-stats-v1')==='no')return}catch{}
 const canonical=frame.dataset.canonical;
 if(!Object.hasOwn(titles,canonical)||new URL(canonical).origin!==location.origin)return;
 const page={page_title:titles[canonical],page_location:canonical,page_referrer:'',ignore_referrer:true};
 window.dataLayer=[];
 const gtag=window.gtag=function(){window.dataLayer.push(arguments)};
 gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 gtag('set',{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
 gtag('js',new Date());
 gtag('config',id,{...page,send_page_view:false,cookie_domain:'none',cookie_path:'/',cookie_expires:15552000,cookie_update:false,cookie_flags:'SameSite=Lax;Secure'});
 gtag('event','page_view',{...page,send_to:id});
 const tag=document.createElement('script');
 tag.async=true;
 tag.referrerPolicy='no-referrer';
 tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
 document.head.append(tag);
}
const read=name=>fs.readFileSync('work/'+name+'.js','utf8');
const zodiac=new Function(read('zodiac')+';return ZODIACS')();
const put=(file,text)=>fs.writeFileSync(path.join(dir,file),text);
fs.mkdirSync(dir,{recursive:true});
fs.cpSync('site',dir,{recursive:true});
if(preview){const en=path.join(dir,'en/index.html');fs.writeFileSync(en,fs.readFileSync(en,'utf8').replace('<head>','<head><meta name="robots" content="noindex,nofollow">'));}
put('fortune.js','const PAGE_EXT='+JSON.stringify(ext)+';\n'+['calendar','year','months','zodiac','today','save','main'].map(read).join('\n;\n'));
const glyphs={
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
 next:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 arrow:'<path d="m9 6 6 6-6 6"/>'
};
const icon=key=>'<svg aria-hidden="true" class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+glyphs[key]+'</svg>';
const img=i=>'<span class="face" aria-hidden="true" style="background-position:'+(i%4)*100/3+'% '+Math.floor(i/4)*50+'%"></span>';
const flower='<img src="./plum.svg" alt="" width="22" height="22">';
const logo='<a class="brand" href="./">'+flower+'운세모아<span>24</span></a>';
const cardList=(chosen=-1)=>`<section class="wheel wrap" id="zodiac" aria-labelledby="animals"><div class="sectionTitle"><h2 id="animals">${flower}띠별 운세</h2><button type="button" class="find">내 띠 찾기 ${icon('arrow')}</button></div><div class="zoo">${zodiac.map((z,i)=>`<a class="animal" href="./${z.slug}${ext}" ${chosen===i?'aria-current="page"':''}>${img(i)}${z.animal}띠</a>`).join('')}</div></section>`;
const hours=['자시 (23:00 ~ 00:59)','축시 (01:00 ~ 02:59)','인시 (03:00 ~ 04:59)','묘시 (05:00 ~ 06:59)','진시 (07:00 ~ 08:59)','사시 (09:00 ~ 10:59)','오시 (11:00 ~ 12:59)','미시 (13:00 ~ 14:59)','신시 (15:00 ~ 16:59)','유시 (17:00 ~ 18:59)','술시 (19:00 ~ 20:59)','해시 (21:00 ~ 22:59)'];
const input=(find=false)=>`
<div class="rowLabel"><label for="birth">생년월일</label>
<div class="switch" role="group" aria-label="달력 선택"><button type="button" data-cal="solar" aria-pressed="true">양력</button><button type="button" data-cal="lunar" aria-pressed="false">음력</button><button type="button" data-cal="leap" aria-pressed="false">윤달</button></div></div>
<div class="field">${icon('calendar')}<input id="birth" required inputmode="numeric" maxlength="14" placeholder="예) 1998. 05. 21" autocomplete="off" aria-describedby="warning"></div>
${find?'':`<div class="rowLabel"><label for="hour">태어난 시간 <span>선택</span></label></div><div class="field time">${icon('clock')}<select id="hour"><option value="0">시간 모름</option>${hours.map((h,i)=>'<option value="'+(i+1)+'">'+h+'</option>').join('')}</select></div>`}
<div role="alert" id="warning"></div>`;
const dialog=`<dialog id="lookup" aria-labelledby="lookupTitle"><button class="close" aria-label="닫기" type="button">×</button><h2 id="lookupTitle">내 띠 찾기</h2><p>설날을 기준으로 태어난 해의 띠를 찾아드려요.</p><form method="post" autocomplete="off" novalidate>${input(true).replaceAll('birth','queryDate').replaceAll('warning','queryError')}<button type="submit" class="cta" disabled>내 띠 확인하기 ${icon('next')}</button></form><div id="found" role="status"></div></dialog>`;
const urls=[],pageTitles={};
const {listing,publish}=require('./rooms.cjs')({preview,ext,icon,flower,hours,put,base});

const guideData=require('./guides.cjs');
const reflection=require('./reflection-build.cjs')({page,put,ext});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const guideHref=url=>url==='.'?'./':url;
const guideLinks=()=>'<ul>'+guideData.pages.map(([key,title,desc])=>'<li><a href="./'+key+ext+'">'+esc(title)+'</a><p>'+esc(desc)+'</p></li>').join('')+'</ul>';
const guideIntro=()=>'<section class="article info"><h2>'+guideData.hub+'</h2><p>'+esc(guideData.intro)+'</p><p><a href="./guide'+ext+'">전체 가이드 보기</a></p>'+guideLinks()+'</section>';

function page(key,title,desc,body,category,tool=null){
 const url=tool&&!preview?tool.canonical:base+(key==='index'?'':key+ext);
 if(!tool||preview)urls.push(url);
 pageTitles[url]=title+' | 운세모아24';
 const root=tool&&!preview?base:'./';
 const nav=[[root,'신년운세'],[root+'today'+ext,'오늘의 운세'],[key==='index'?'#zodiac':root+'#zodiac','띠별 운세'],[key==='index'?'#services':root+'#services','전체 운세'],[root+'guide'+ext,'이용 가이드']];
 const homeLogo=logo.replace('href="./"','href="'+root+'"');
 put(key+'.html',`<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | 운세모아24</title>
<meta name="description" content="${desc}"><meta name="theme-color" content="#fffaf0">
${preview?'<meta name="robots" content="noindex,nofollow">':'<meta name="google-adsense-account" content="ca-pub-9264947296424606"><meta name="referrer" content="no-referrer">'+verificationTags(tool)}
${key==='about'||key==='privacy'?'':adsCode}
${analyticsStyle}
<link rel="canonical" href="${url}">${key==='index'&&!preview?'<link rel="alternate" hreflang="ko" href="https://unsemoa24.com/"><link rel="alternate" hreflang="en" href="https://unsemoa24.com/en/"><link rel="alternate" hreflang="x-default" href="https://unsemoa24.com/">':''}<meta property="og:locale" content="ko_KR"><meta property="og:type" content="website"><meta property="og:title" content="${title} | 운세모아24"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}sunrise.webp">
<link rel="icon" href="./plum.svg" type="image/svg+xml"><link rel="preload" href="./heading.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="./style.css">
<link rel="stylesheet" href="./rooms.css">
${tool?.css?'<style>'+tool.css+'</style>':''}
<script defer src="./fortune.js"></script>${tool?'<script defer src="./'+tool.script+'"></script>':''}</head>
<body data-page="${key}" data-root="${root}">
<a class="skip" href="#content">본문으로 건너뛰기</a>
<header><div class="wrap head">${homeLogo}<nav aria-label="주 메뉴">${nav.map(([href,name],i)=>`<a href="${href}" ${category===i?'aria-current="page"':''}>${name}</a>`).join('')}</nav><button type="button" class="share" aria-label="사이트 공유하기">${icon('share')}<span>공유하기</span></button></div></header>
${key==='index'?"<div aria-label=\"언어 선택 / Language\" role=\"navigation\" style=\"display:flex;justify-content:flex-end;align-items:center;gap:6px;padding:8px 4%;background:#fff;border-bottom:1px solid #dce3e9;font:14px/1.4 system-ui,sans-serif;color:#26384a\"><span lang=\"ko\" aria-current=\"page\" style=\"padding:6px 11px;border-radius:7px;background:#e9eef4;font-weight:700\">한국어</span><a lang=\"en\" hreflang=\"en\" href=\"https://unsemoa24.com/en/\" style=\"padding:5px 11px;border:1px solid #bac8d4;border-radius:7px;text-decoration:none;font-weight:700;color:#164d85;background:white\">English</a></div>":''}
<main id="content">${body}</main>
${key==='index'||key==='today'?'':statsPrompt}
<footer><div class="wrap"><div>${homeLogo}<a href="${root}guide-method${ext}">풀이 기준과 활용법</a><a href="${root}about${ext}">서비스 소개</a><a href="${root}privacy${ext}">개인정보 안내</a>${statsSettings}</div><p>운세는 재미와 자기 성찰을 위한 창작 콘텐츠예요. 중요한 결정은 충분한 정보를 바탕으로 내려 주세요.</p><small>© 운세모아24</small></div></footer>
${dialog}<dialog id="shareBox" aria-labelledby="shareTitle"><button class="close" aria-label="닫기">×</button><h2 id="shareTitle">공유하기</h2><p>아래 내용을 복사해 원하는 곳에 붙여 넣으세요.</p><textarea readonly aria-label="공유할 내용" rows="6"></textarea><button class="cta copy">복사하기</button></dialog>
<div id="toast" role="status"></div>
${analytics?'<script>('+configureStats.toString()+')('+JSON.stringify(measurementId)+','+JSON.stringify(url)+');</script>':''}</body></html>`);
}
const questions=[
 ['2027년은 무슨 띠의 해인가요?', '2027년은 정미년(丁未年), 붉은 양의 해예요. 이곳에서는 음력 설날인 2월 7일을 띠가 바뀌는 날로 정했어요. 2027년 2월 6일에 태어나면 말띠, 7일에 태어나면 양띠로 나와요. 입춘을 기준으로 보는 방식과 다를 수 있어요.'],
 ['양력과 음력 중 무엇을 선택해야 하나요?', '평소 사용하는 생일이 양력이면 양력을 선택하세요. 음력 생일은 평달이면 음력, 윤달에 태어났다면 윤달을 선택해요. 예를 들어 음력 2025년 윤6월 1일은 양력 2025년 7월 25일과 같아요. 생년월일은 1900년부터 오늘까지 입력할 수 있어요.'],
 ['태어난 시간을 몰라도 볼 수 있나요?', '네. 시간 모름으로 두면 생년월일만으로 풀이해요. 시간을 아는 경우에는 태어난 시각이 포함된 두 시간 단위를 골라 주세요. 밤 11시에 태어났어도 생일은 그대로 입력해요.'],
 ['운세는 어떻게 정해지나요?', '입력한 생일을 양력으로 통일하고 시간대와 함께 사용해 미리 쓴 이야기와 조언을 조합해요. 신년운세는 같은 정보로 다시 보면 같은 결과가 나오고, 오늘의 운세는 한국 시간 자정에 바뀌어요. 신년운세와 오늘의 운세는 창작 콘텐츠예요. 사주팔자 계산은 전체 운세에서 무료 사주를 선택해 주세요.'],
 ['친구에게 공유하면 생일도 보이나요?', '결과 공유에는 운세 제목과 짧은 풀이, 사이트 주소만 담겨요. 생년월일이나 태어난 시간은 주소와 공유 문구에 포함되지 않아요.']
];
const faq=`<section class="faq wrap"><h2>자주 묻는 질문</h2>${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`;
for (const today of [false,true]){
 const hero=`<section class="hero"><div class="wrap inner"><div class="intro"><div class="over"><span></span>${today?'<time id="dayLabel">하루의 시작</time>':'정미년 · 붉은 양의 해'}</div>
 <h1>${today?'오늘의 운세':'<em>2027</em> 신년운세'}<b aria-hidden="true">福</b></h1>
 <p>${today?'오늘 나를 기다리는 작은 행운은 무엇일까요?':'새해, 나에게 어떤 행운이 찾아올까요?'}</p></div>
 <div class="art"><img fetchpriority="high" src="./sunrise.webp" alt="해가 떠오르는 산에서 매화와 함께 새해를 맞이하는 양" width="1536" height="1024"></div>
 <form id="reader" method="post" autocomplete="off" novalidate>${input()}
 <p class="reading-context">생일과 시간이 이야기 선택에 사용됩니다. 재미와 자기 성찰을 위한 창작 풀이이며 미래를 예측하거나 진단하지 않아요. <a href="./guide-method${ext}">풀이 기준과 활용법</a></p><button type="submit" class="cta" disabled>${today?'오늘의 운세 보기':'무료 신년운세 보기'} ${icon('next')}</button>
 <div class="note">${icon('lock')}입력한 정보는 저장하지 않아요</div><noscript><p>운세를 계산하려면 JavaScript를 사용해야 해요. 아래 띠별 운세와 이용 가이드는 그대로 읽을 수 있습니다.</p></noscript></form></div></section>
 <section id="result" class="result wrap" hidden></section>${statsPrompt}`;
 page(today?'today':'index',today?'오늘의 운세 무료 보기 · 생년월일로 찾는 하루의 행운':'2027 무료 신년운세 · 정미년 월별 운세와 띠별 운세',today?'양력·음력 생년월일로 재미용 오늘의 운세를 찾아보세요. 한국 날짜 기준 하루의 조언, 행운의 색·숫자와 작은 실천을 함께 읽어요.':'2027년 정미년 신년운세를 무료로 만나보세요. 양력·음력 생일로 고르는 창작 운세, 월별 이야기와 열두 띠의 계절별 조언을 읽어 보세요.',hero+listing()+cardList()+faq+reflection.intro+guideIntro(),+today);
}
for(const [i,z] of zodiac.entries()){
 const years=Array.from({length:10},(_,j)=>2027-((2027-4-i)%12)-12*j);
 page(z.slug,'2027년 '+z.animal+'띠 운세 · '+z.title,'정미년 '+z.animal+'띠의 봄부터 겨울까지 계절별 운세와 올해의 조언을 만나보세요. '+z.summary.split('.')[0]+'.',
 `<article class="article"><div class="portrait">${img(i)}</div><div class="over">2027 정미년</div><h1>${z.animal}띠 운세</h1>
 <p class="reading-context">띠별 상징에서 출발하는 창작 이야기로, 한 해의 실제 사건을 예측하지 않아요.</p><p class="years">${years.map(n=>n+'년').join(' · ')}</p><button type="button" class="find">설날 무렵에 태어났다면 내 띠 찾기 ${icon('arrow')}</button>
 <section><h2>${z.title}</h2><p>${z.summary}</p></section>
 ${['spring','summer','autumn','winter'].map((season,j)=>`<section><h3>${['봄','여름','가을','겨울'][j]}의 운세</h3><p>${z[season]}</p></section>`).join('')}
 <aside>${flower}<b>올해의 한마디</b><p>${z.tip}</p></aside><a class="cta" href="./">내 생일로 신년운세 보기 ${icon('next')}</a></article>`+cardList(i)+listing(null,5),2);
}
publish(page);
page('about','서비스 소개와 운세 풀이 기준','운세모아24에서 제공하는 무료 신년운세와 오늘의 운세, 한국 음력과 설날을 기준으로 한 띠 계산 방식을 알아보세요.',`<article class="article info"><h1>운세모아24 소개</h1><section><h2>즐겁게 새해를 맞이하는 방법</h2><p>운세모아24는 다가오는 한 해를 상상하고 작은 계획을 세워 보는 무료 운세 사이트예요. 생일로 한 해의 이야기를 찾아보거나 열두 띠 중 내 띠를 골라 계절별 이야기를 읽어 보세요. <a href="./#services">전체 운세</a>에서는 사주의 오행 구성, 두 사람의 궁합, 상징을 고르는 타로와 꿈해몽 등 열 가지 풀이를 만날 수 있어요. 서비스마다 계산 방법과 풀이의 범위를 따로 적었어요.</p></section><section><h2>풀이 기준</h2><p><a href="./guide-method${ext}">운세 종류별 계산 및 해석 범위</a>에서 달력 계산과 창작 이야기를 구분해 볼 수 있습니다.</p><p>${questions[3][1]} 띠별 운세는 음력 1월 1일을 기준으로 열두 동물에 대응해요. 양력과 음력의 변환에는 <a href="https://github.com/usingsky/KoreanLunarCalendar">KoreanLunarCalendar</a>의 월별 일수 자료를 사용해요. 설과 윤달 날짜는 <a href="https://astro.kasi.re.kr/kor/life/post/calendarData?year=2027">한국천문연구원 달력자료</a>에서도 확인할 수 있어요.</p></section><section><h2>이용 안내</h2><p>공유할 때는 공개되는 내용을 미리 확인해 주세요. 운세는 가벼운 대화 소재로 즐기고 건강, 금전, 진로처럼 중요한 일은 전문가의 의견과 실제 상황에 따라 결정하세요.</p></section><a class="cta" href="./">신년운세 보러 가기</a></article>`+faq,-1);
const privacyAds=preview?'':`<section><h2>Google 애드센스 광고</h2><p>운세 페이지는 Google 애드센스 광고 코드를 사용합니다. 방문 통계 동의와 별도로 Google 및 광고 파트너는 광고 게재, 효과 측정, 부정 사용 방지 등을 위해 쿠키와 기기 식별자, 접속 IP 주소, 방문 페이지 등의 정보를 처리할 수 있습니다. 광고 쿠키는 이 사이트와 다른 사이트에서의 방문 기록에 따라 맞춤 광고를 표시하는 데 사용될 수 있습니다. 운세 입력값은 광고 요청의 매개변수로 제공하지 않습니다.</p><p><a href="https://policies.google.com/technologies/partner-sites?hl=ko">Google의 파트너 사이트 정보 사용 방법</a>과 <a href="https://myadcenter.google.com/?hl=ko">내 광고 센터</a>에서 자세한 내용과 맞춤 광고 설정을 확인할 수 있습니다. 브라우저 설정에서도 쿠키를 관리할 수 있습니다.</p></section>`;
const privacyStats=analytics?`<section><h2>방문 통계 이용 동의</h2><p>동의한 경우에만 Google 애널리틱스 4를 불러와 페이지별 방문 통계를 확인합니다. Google이 쿠키 식별자, 페이지의 대표 주소와 제목, 접속 시각, 기기와 브라우저 정보 등을 처리합니다. 접속 과정에서 Google에 IP 주소가 전달될 수 있습니다. 생년월일, 태어난 시간, 이름, 검색어, 운세 결과와 주소의 검색 매개변수는 통계에 넣지 않습니다. 애널리틱스의 Google 신호 데이터와 광고 개인 최적화는 사용하지 않도록 설정했습니다.</p><p>통계 쿠키의 만료 기간은 최대 180일입니다. 동의 또는 거절 여부는 접속한 하위 도메인별로 변경하거나 브라우저의 사이트 데이터를 지울 때까지 이 기기의 로컬 저장소에 기억합니다. 거절해도 모든 기능을 이용할 수 있습니다. 하단의 ‘통계 쿠키 설정’에서 ‘거절’을 누르면 이후 집계를 중단하고 이 사이트의 통계 쿠키를 삭제합니다. 이미 전송한 기록은 이 설정으로 삭제되지 않습니다. 자세한 내용은 <a href="https://policies.google.com/privacy?hl=ko">Google 개인정보처리방침</a>을 참고하세요.</p></section>`:'';
page('privacy','개인정보 안내','운세모아24에서 생년월일, 태어난 시간, 운세 결과와 공유 정보를 처리하는 방법을 안내합니다.',`<article class="article info"><h1>개인정보 안내</h1><section><h2>운세에 입력한 정보</h2><p>운세 풀이는 현재 기기의 브라우저에서 계산합니다. 이 안내는 운세모아24와 그 하위 도메인에 적용됩니다. 이름, 생년월일, 태어난 시간, 궁합을 볼 때 입력한 상대의 생일, 꿈 검색어를 운세모아24 서버로 보내거나 쿠키, 로컬 저장소에 기록하지 않습니다. 결과에서 ‘다시 보기’를 누르면 입력을 수정할 수 있고, ‘입력 지우기’를 누르면 화면의 입력과 결과를 지웁니다.</p></section><section><h2>저장과 공유</h2><p>성찰 카드의 기록은 브라우저에서 작성되며 서버로 제출하거나 자동 저장하지 않습니다. 사용자가 직접 기록 파일 저장을 누를 경우 작성한 기록이 기기에 텍스트 파일로 저장됩니다.</p><p>카드 저장을 선택하면 운세 요약 이미지가 기기에 저장됩니다. 공유를 선택하면 운세 문구와 사이트 주소를 공유하거나 복사할 수 있습니다. 입력한 생년월일과 태어난 시간은 이미지와 공유 문구에 담지 않습니다. 공유 대상 서비스에는 해당 서비스의 개인정보 처리방침이 적용됩니다.</p></section>${privacyStats}${privacyAds}<section><h2>웹사이트 접속</h2><p>정식 사이트는 Cloudflare, 미리보기는 GitHub Pages가 제공합니다. 각 호스팅 사업자는 서비스 제공과 보안을 위해 접속 IP 주소, 브라우저 정보, 방문 경로와 시각 등의 접속 기록을 처리할 수 있습니다. 자세한 내용은 <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>와 <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a>의 개인정보 처리방침에서 확인하세요.</p></section><a class="cta" href="./">홈으로 돌아가기</a></article>`,-1);

page('guide',guideData.hub,guideData.intro,'<article class="article info"><h1>'+esc(guideData.hub)+'</h1><p>'+esc(guideData.intro)+'</p>'+guideLinks()+'</article>',4);
for(const [key,title,desc,sections,links] of guideData.pages){
 const body='<article class="article info"><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>'+sections.map(([heading,copy])=>'<section><h2>'+esc(heading)+'</h2><p>'+esc(copy)+'</p></section>').join('')+'<section><h2>함께 이용하기</h2><ul>'+links.map(([url,label])=>'<li><a href="'+esc(guideHref(url))+'">'+esc(label)+'</a></li>').join('')+'</ul><p><a href="./guide'+ext+'">전체 이용 가이드</a></p></section></article>';
 page(key,title,desc,body,4);
}

reflection.publish();

if(analytics){
 const args=JSON.stringify([measurementId,[...new Set(Object.keys(pageTitles).map(url=>new URL(url).origin))],pageTitles]).replaceAll('<','\\u003c');
 put('visit.html',`<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer"><title>방문 통계 | 운세모아24</title></head>
<body><script>(${countVisit.toString()})(...${args});</script></body></html>`);
}
if(!preview){
 put('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
 put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...urls,base+'en/'].map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
 put('ads.txt','google.com, pub-9264947296424606, DIRECT, f08c47fec0942fa0\n');
}
console.log('Generated',Object.keys(pageTitles).length,'pages for',base);

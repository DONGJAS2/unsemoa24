(()=>{
'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const daily=document.body.dataset.page==='today', form=$('#reader'), answer=$('#result');
const colors=[['다홍색','#cc422b'],['하늘색','#8bc1dd'],['비취색','#3c8a78'],['살구색','#f8bd90'],['연보라색','#bda0d7'],['나뭇잎색','#7f9e58'],['장미색','#cb6077'],['꿀빛 노랑','#e8ac38'],['바다색','#4379a2'],['밤색','#925435'],['귤색','#f28933'],['매화색','#ea9ea6']];
const pretty=day=>iso(day).split('-').map((n,i)=>Number(n)+['년','월','일'][i]).join(' ');
const updateDay=()=>{ if (daily) $('#dayLabel').textContent=pretty(koreaDay()) };
updateDay();
let timer;
function notify(text){
  const toast=$('#toast');
  toast.textContent=text;
  clearTimeout(timer);
  timer=setTimeout(()=>{toast.textContent=''},3200);
}
for (const btn of $$('.find')) btn.addEventListener('click',()=>$('#lookup').showModal());
for (const btn of $$('.close')) btn.addEventListener('click',()=>btn.closest('dialog').close());
$('#lookup').addEventListener('close',()=>{
  const f=$('#lookup form'); f.reset(); f.querySelector('[data-cal=solar]').click();
});
for(const f of $$('#reader,#lookup form')){
  const field=f.querySelector('input'), msg=f.querySelector('[role=alert]');
  const clean=()=>{
    field.removeAttribute('aria-invalid'); msg.textContent='';
    if(f!==form) $('#found').replaceChildren();
  };
  for(const b of f.querySelectorAll('[data-cal]')){
    b.addEventListener('click',()=>{
      for(const c of f.querySelectorAll('[data-cal]'))c.setAttribute('aria-pressed',String(c===b));
      clean();
    });
  }
  field.addEventListener('input',()=>{
    clean();
    const pos=field.selectionStart;
    const digits=field.value.replace(/\D/g,'').slice(0,8);
    const before=field.value.slice(0,pos).replace(/\D/g,'').length;
    field.value=[digits.slice(0,4),digits.slice(4,6),digits.slice(6)].filter(Boolean).join('. ');
    const offset=before+(before>4?2:0)+(before>6?2:0);
    field.setSelectionRange(offset,offset);
  });
  f.addEventListener('submit',event=>{
    event.preventDefault();
    clean();
    const data=field.value.replace(/\D/g,'');
    const cal=f.querySelector('[aria-pressed=true]').dataset.cal;
    const year=+data.slice(0,4),month=+data.slice(4,6),day=+data.slice(6);
    const fail=text=>{ msg.textContent=text; field.setAttribute('aria-invalid','true'); field.focus() };
    if(data.length!==8)return fail('생년월일을 숫자 8자리로 입력해 주세요.');
    if(year<1900||year>Math.min(2027,+iso(koreaDay()).slice(0,4)))return fail('1900년부터 오늘까지의 생일을 입력해 주세요.');
    const dob=birthDay(year,month,day,cal);
    if(!dob)return fail(cal==='leap'?'해당 연도에 존재하는 윤달과 날짜인지 확인해 주세요.':'달력에 없는 날짜예요. 월과 일을 다시 확인해 주세요.');
    if(dob.serial>koreaDay())return fail('오늘 이후의 날짜는 입력할 수 없어요.');
    if(f===form) return showReading(dob,+$('#hour').value);
    const z=ZODIACS[dob.zodiac];
    $('#found').innerHTML='<a href="'+document.body.dataset.root+z.slug+PAGE_EXT+'">'+face(dob.zodiac)+'<strong>'+z.animal+'띠 운세 보기 →</strong></a>';
  });
  f.querySelector('button[type=submit]').disabled=false;
}
function face(i){
  return '<span class="face" aria-hidden="true" style="background-position:'+(i%4)*100/3+'% '+Math.floor(i/4)*50+'%"></span>';
}
function choose(seed,slot,range){
  let x=seed + Math.imul(0x9e3779b9,slot);
  x=Math.imul(x ^ (x>>>16),0x7feb352d);
  x=Math.imul(x ^ (x>>>15),0x846ca68b);
  return ((x ^ (x>>>16))>>>0)%range;
}
let active=null;
function showReading(dob,hour,refocus=true){
  const today=koreaDay();
  active={dob,hour,today};
  const seed=(dob.serial+30000)*13+hour;
  const base=daily?seed+today*8923:seed;
  const z=ZODIACS[dob.zodiac];
  const [color,hex]=colors[choose(base,10,colors.length)];
  const number=1+choose(base,11,99);
  const yr=YEAR_READINGS[choose(seed,1,YEAR_READINGS.length)];
  const day=TODAY_READINGS[(choose(seed,3,48)+today*17)%48];
  const title=daily?day.title:yr.title;
  const label=daily?pretty(today)+' 오늘의 운세':'2027 신년운세';
  const text=daily?day.text:yr.summary;
  const classic=()=>[['연애운','love'],['재물운','money'],['직장·학업운','work'],['인간관계','people'],['생활 습관','habit']].map(([name,k])=>`<section><h3>${name}</h3><p>${yr[k]}</p></section>`).join('');
  const months=()=>MONTH_READINGS.map((list,i)=>{
    const m=list[choose(seed,20+i,list.length)];
    return `<details ${i===0?'open':''}><summary><b>${i+1}월</b> ${m.title}</summary><p>${m.text}</p></details>`;
  }).join('');
  answer.innerHTML=`<article class="article"><div class="over">${label}</div><h1 tabindex="-1">${title}</h1>
    <p class="lead">${text}</p><p class="reading-context">재미용 창작 풀이 · ${daily?'한국 날짜 기준 매일 변경':'같은 생일과 시간에서 동일한 이야기'}. 실제 미래의 증거가 아니며 색과 숫자도 상징입니다. 중요한 결정은 실제 정보와 본인의 판단에 따라 주세요.</p><div class="lucky"><span>행운의 색 <b><i style="background:${hex}"></i>${color}</b></span><span>행운의 숫자 <b>${number}</b></span></div>
    <div class="actions"><button id="save">카드 저장</button><button id="send">결과 공유하기</button></div>
    ${daily?`<aside><b>오늘 해 볼 일</b><p>${day.tip}</p></aside>`:`<h2>올해의 운세</h2><div class="topics">${classic()}</div><h2>월별 운세</h2><div class="months">${months()}</div>`}
    <a class="more" href="./${z.slug}${PAGE_EXT}">${face(dob.zodiac)}<span>나의 띠<b>${z.animal}띠의 2027년 운세</b></span><span>→</span></a>
    <button class="cta" id="back">생년월일 바꿔 다시 보기</button>
    <div class="below"><button id="clear">입력 지우기</button><a href="${daily?'./':'./today'+PAGE_EXT}">${daily?'신년운세':'오늘의 운세'} 보러 가기 →</a></div>
    </article>`;
  if(!daily)for(const el of $$('.months details'))el.addEventListener('toggle',()=>{if(el.open)for(const d of $$('.months details'))if(d!==el)d.open=false;});
  $('#send').onclick=()=>share([label,title,text].join('\n'));
  $('#save').onclick=async e=>{
    const button=e.currentTarget;
    button.disabled=true;
    try {await saveFortuneCard({label,title,text,color,number});notify('카드 이미지를 만들었어요. 다운로드를 확인하세요.');}
    catch(error){ notify('저장이 어려워요. 결과 공유하기를 이용해 주세요.'); }
    finally {button.disabled=false;}
  };
  $('#back').onclick=()=>restore(false);
  $('#clear').onclick=()=>restore(true);
  $('.hero').hidden=true;answer.hidden=false;
  if(refocus){
    if(history.state?.reading!==true)history.pushState({reading:true},'',location.pathname);
    window.scrollTo(0,0); $('#result h1').focus({preventScroll:true});
  }
}
function restore(wipe){
  if(!form)return;
  active=null;
  $('.hero').hidden=false;answer.hidden=true;answer.replaceChildren();
  if(history.state?.reading)history.replaceState(null,'',location.pathname);
  if(wipe){form.reset();form.querySelector('[data-cal=solar]').click();notify('입력과 결과를 지웠어요.');}
  window.scrollTo(0,0);$('#birth').focus({preventScroll:true});
}
addEventListener('popstate',()=>{if(active&&!history.state?.reading)restore(false)});
if(daily){
  const tick=()=>{
    updateDay();
    if(active && active.today!==koreaDay())showReading(active.dob,active.hour,false);
  };
  setInterval(tick,30000);document.addEventListener('visibilitychange',tick);
}
const shareUrl=location.origin+location.pathname;
async function share(text){
  const full=text+'\n'+shareUrl;
  if(navigator.share)try{await navigator.share({title:'운세모아24',text,url:shareUrl});return;}catch(err){if(err.name==='AbortError')return;}
  try{await navigator.clipboard.writeText(full);notify('공유할 내용과 링크를 복사했어요.');}
  catch{
    const field=$('#shareBox textarea');
    field.value=full;$('#shareBox').showModal();field.select();
  }
}
$('.share').onclick=()=>share(document.title);
$('.copy').onclick=async()=>{
  const box=$('#shareBox textarea');box.select();
  try{await navigator.clipboard.writeText(box.value);}
  catch{if(!document.execCommand('copy')){ $('.copy').textContent='선택한 글을 직접 복사해 주세요';return; }}
  $('#shareBox').close();notify('클립보드에 복사했어요.');
};
})();

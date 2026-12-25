// The build pairs this function with only the active service's local reading code.
function startTool(key, service) {
  'use strict';
  const form=document.getElementById('toolForm');
  const panel=document.getElementById('toolAnswer');
  const error=document.getElementById('toolError');
  const blocks=[...form.querySelectorAll('.day-picker')];
  const clear=()=>{error.textContent='';panel.hidden=true;panel.replaceChildren();};
  for(const block of blocks) {
    const field=block.querySelector('input');
    const options=block.querySelectorAll('[data-cal]');
    for(const opt of options) opt.addEventListener('click',()=>{
      for(const item of options)item.setAttribute('aria-pressed',String(item===opt));
      clear(); field.removeAttribute('aria-invalid');
    });
    field.addEventListener('input',()=>{
      const before=field.value.slice(0,field.selectionStart).replace(/\D/g,'').length;
      const digits=field.value.replace(/\D/g,'').slice(0,8);
      field.value=[digits.slice(0,4),digits.slice(4,6),digits.slice(6)].filter(Boolean).join('. ');
      const pos=before+(before>4?2:0)+(before>6?2:0);
      field.setSelectionRange(pos,pos);
      field.removeAttribute('aria-invalid');
    });
  }
  function parse(block) {
    const input=block.querySelector('input'), digits=input.value.replace(/\D/g,'');
    const mode=block.querySelector('[aria-pressed=true]').dataset.cal;
    const date=birthDay(+digits.slice(0,4),+digits.slice(4,6),+digits.slice(6),mode);
    if(digits.length!==8||!date||date.serial>koreaDay()){
      input.setAttribute('aria-invalid','true');
      input.focus();
      throw new Error(digits.length!==8?'생년월일을 숫자 8자리로 적어 주세요.':mode==='leap'?'해당 연도에 윤달이 있는지, 오늘까지의 날짜인지 확인해 주세요.':'1900년부터 오늘까지 달력에 있는 날짜를 적어 주세요.');
    }
    return date;
  }
  form.addEventListener('input',clear);
  form.addEventListener('change',clear);
  form.addEventListener('submit',event=>{
    event.preventDefault(); clear();
    try{
      const [birth=null,second=null]=blocks.map(parse);
      const day=koreaDay(),hour=Number(form.elements.hour?.value||0);
      const dates=blocks.length===2?[birth.serial,second.serial].sort((a,b)=>a-b):[birth?.serial??0];
      if(['today','money','love','star'].includes(key)) dates.push(day);
      let seed=49;
      for(const n of dates) seed=(Math.imul(seed,65537)+n)>>>0;
      function pick(items,salt=0){
        let v=(seed+Math.imul(0x9e3779b9,salt+1))>>>0;
        v=Math.imul(v^(v>>>16),0x7feb352d);
        v=Math.imul(v^(v>>>15),0x846ca68b);
        return items[((v^(v>>>16))>>>0)%items.length];
      }
      const html=service.run({form,data:new FormData(form),birth,second,hour,day,seed,pick});
      panel.innerHTML=html;
      const note=document.createElement('p');
      note.className='reading-context';
      note.textContent=key==='saju'||key==='star'?'달력·전통 분류 계산과 재미용 창작 해석은 별개입니다. 표시된 유형을 성격이나 미래의 증거로 받아들이지 마세요.':'재미와 자기 성찰을 위한 창작 해석입니다. 중요한 결정의 근거로 사용하지 마세요.';
      panel.append(note);
      const controls=document.createElement('div');
      controls.className='tool-controls';
      for(const [title,wipe] of [['다시 보기',false],['입력 지우기',true]]) {
        const btn=document.createElement('button'); btn.type='button';btn.textContent=title;
        btn.onclick=()=>{
          if(wipe) {
            form.reset();
            for(const field of form.querySelectorAll('input'))field.value='';
            for(const block of blocks)block.querySelector('[data-cal=solar]').click();
          }
          clear(); form.scrollIntoView({block:'center'});(form.querySelector('input,select')||form.querySelector('button'))?.focus({preventScroll:true});
        };
        controls.append(btn);
      }
      panel.append(controls);panel.hidden=false;
      panel.focus({preventScroll:true});panel.scrollIntoView({block:'start'});
    }catch(e){error.textContent=e.message;error.scrollIntoView({block:'nearest'});}
  });
  if(service.init)service.init(form);
  form.querySelector('.tool-submit').disabled=false;
}

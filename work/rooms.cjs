'use strict';
const services=require('./catalogue.cjs');
const {readFileSync}=require('node:fs');
const runtime=readFileSync('work/tool.js','utf8');
function buildRooms({preview,ext,icon,flower,hours,put,base}){
  const urlFor=key=>preview?'./service-'+key+ext:'https://'+key+'.unsemoa24.com/';
  const listing=(exclude,limit=10)=>{
    const i=services.findIndex(t=>t.key===exclude);
    const items=services.slice(i+1).concat(services.slice(0,Math.max(i,0))).slice(0,limit);
    const head=exclude?'다른 운세도 궁금하다면':'운세 모아보기';
    return `<section id="services" class="shelf wrap"><div class="sectionTitle"><h2>${flower}${head}</h2>${exclude?'<a class="all-tools" href="'+(preview?'./':base)+'#services">전체 보기 →</a>':''}</div>
    <div class="service-list">${items.map(t=>`<a href="${urlFor(t.key)}"><span class="cutout">${t.art}</span><b>${t.label}</b><span class="caption">${t.short}</span></a>`).join('')}</div></section>`
  };
  const birthday=(id,title)=>`<div class="day-picker"><div class="rowLabel">
    <label for="${id}Date">${title}</label><div class="switch" role="group" aria-label="${title} 달력">
    ${['solar','lunar','leap'].map((mode,i)=>`<button type="button" data-cal="${mode}" aria-pressed="${i===0}">${['양력','음력','윤달'][i]}</button>`).join('')}</div></div>
    <div class="field">${icon('calendar')}<input required autocomplete="off" id="${id}Date" inputmode="numeric" maxlength="14" placeholder="예) 1998. 05. 21" aria-describedby="toolError"></div></div>`;
  const birthHour=`<label class="tool-label" for="toolHour">태어난 시간 <small>선택</small></label><select name="hour" id="toolHour"><option value="0">시간 모름</option>${hours.map((h,i)=>`<option value="${i+1}">${h}</option>`).join('')}</select>`;
  function publish(page){
    for(const service of services){
      const {key,form,intro,art,heading,label,title,desc,button,run,init,css}=service;
      const needsBirth=!['name','tarot','dream'].includes(key);
      const script='service-'+key+'.js';
      const bundle=runtime+'\nstartTool('+JSON.stringify(key)+',{'+[run,init].filter(Boolean).map(fn=>fn.toString()).join(',\n')+'});\n';
      new Function(bundle);
      put(script,bundle);
      const body=`<div class="studio" data-tool="${key}"><div class="parlor"><div class="wrap tool-stage">
      <div class="tool-head"><a href="${preview?'./':base}#services" class="tool-home">← 운세 모아보기</a>
      <div class="sigil">${art}</div><h1>${heading}</h1><p>${desc}</p><p class="reading-context">${key==='saju'||key==='star'?'달력과 전통 분류를 계산하며 해석은 재미용 창작 풀이입니다.':'창작 상징과 이야기로, 미래·건강·금전·관계를 예측하거나 진단하지 않습니다.'} <a href="${preview?'./':base}guide-method${ext}">풀이 기준 보기</a></p></div>
      <form autocomplete="off" novalidate id="toolForm" method="post">
      ${needsBirth?birthday('one',key==='match'?'나의 생년월일':'생년월일'):''}
      ${key==='match'?birthday('two','상대 생년월일'):''}
      ${['saju','year'].includes(key)?birthHour:''}
      ${form}
      <div id="toolError" role="alert"></div>
      <button type="submit" disabled class="cta tool-submit">${button} ${icon('next')}</button>
      <noscript>이 기능을 이용하려면 자바스크립트를 켜 주세요.</noscript>
      <div class="note">${icon('lock')} 입력한 내용은 이 기기에서만 풀이해요</div>
      </form></div></div>
      <article id="toolAnswer" class="reading" tabindex="-1" hidden aria-label="${label} 결과"></article>
      <article class="reading guide">${intro}</article></div>${listing(key,5)}`;
      page('service-'+key,title,desc,body,3,{key,canonical:urlFor(key),script,css});
    }
  }
  return {listing,publish};
}
module.exports=buildRooms;

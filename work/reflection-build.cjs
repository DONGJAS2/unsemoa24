const fs=require('node:fs');
const cards=require('./reflections.cjs');
module.exports=({page,put,ext,root='./'})=>{
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const categories=[...new Set(cards.map(c=>c.category))];
const url=k=>root+k+ext;
const script='<script defer src="./reflection.js"></script>';
const style='<style>.reflection{max-width:900px}.reflection-filter{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.reflection-filter button,.card-choice button{font:inherit;color:#793d38;background:#fffdf8;border:1px solid #c9a9a4;border-radius:12px;padding:10px 14px}.reflection-filter button[aria-pressed=true],.card-choice button[aria-pressed=true]{background:#a4353e;color:white}.reflection input,.reflection textarea{display:block;font:inherit;width:100%;padding:12px;border:1px solid #c9b9aa;border-radius:10px;background:white}.reflection textarea{min-height:84px;resize:vertical;margin:7px 0 14px}.reflection label{font-weight:700}.reflection-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr));gap:10px}.reflection-list article{border:1px solid #e2d9c9;border-radius:14px;padding:13px;background:white}.reflection-list h3{margin:0 0 4px;font-size:17px}.reflection-list p{margin:0;font-size:14px}.card-choice{display:grid;gap:9px;margin:14px 0}.reflect-result{border:1px solid #e2c3bd;background:#fff6ee;padding:15px;border-radius:14px;margin:14px 0}.reflection-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.reflection-actions button{font:inherit;font-weight:700;border:1px solid #a4353e;background:#fffdf8;color:#a4353e;border-radius:10px;padding:10px 15px}.reflection [hidden]{display:none!important}</style>';
const intro='<section class="article info reflection"><h2>운세를 읽고 나를 돌아보는 카드 60개</h2><p>기존 운세 서비스 10종과 함께, 계획·관계·일과 배움·창작·꿈 기록·상징을 주제로 한 선택형 활동을 이용해 보세요. 미래를 단정하지 않는 오락용 콘텐츠입니다.</p><p><a class="cta" href="'+url('reflection')+'">60개 성찰 카드 모아보기</a></p></section>';
function publish(){
 put('reflection.js',fs.readFileSync('work/reflection.js','utf8'));
 const list=cards.map(c=>'<article data-reflection data-category="'+esc(c.category)+'"><p>'+esc(c.category)+'</p><h3><a href="'+url(c.key)+'">'+esc(c.title)+'</a></h3><p>'+esc(c.description)+'</p></article>').join('');
 const filters=['전체',...categories].map(c=>'<button type="button" data-reflection-filter="'+esc(c)+'" aria-pressed="'+(c==='전체')+'">'+esc(c)+'</button>').join('');
 page('reflection','상징·꿈·오늘의 성찰 카드 60개','운세모아24의 여섯 분야 60개 창작 카드에서 상황에 맞는 질문과 작은 행동을 선택하고 자신의 기록을 남겨 보세요.',style+'<article class="article info reflection"><h1>성찰 카드 60개</h1><p>운세의 상징을 오늘의 생각 정리와 작은 계획에 활용하는 선택형 창작 콘텐츠입니다. 미래 예측이나 진단이 아닙니다.</p><label for="reflectionSearch">카드 검색</label><input id="reflectionSearch" type="search" placeholder="꿈, 기다림, 감사 등"><div class="reflection-filter">'+filters+'</div><p id="reflectionCount" aria-live="polite">60개</p><div class="reflection-list">'+list+'</div></article>'+script,4);
 for(const c of cards){
   const options=c.options.map(([name,action])=>'<button type="button" data-card="'+esc(action)+'" aria-pressed="false">'+esc(name)+'</button>').join('');
   const preview=c.options.map(([name,action])=>'<li><strong>'+esc(name)+'</strong> · '+esc(action)+'</li>').join('');
   const siblings=cards.filter(d=>d.category===c.category&&d.key!==c.key);
   const offset=cards.indexOf(c)%siblings.length;
   const related=[siblings[offset],siblings[(offset+1)%siblings.length]].map(d=>'<li><a href="'+url(d.key)+'">'+esc(d.title)+'</a></li>').join('');
   const body=style+'<article class="article info reflection"><p class="over">'+esc(c.category)+'</p><h1>'+esc(c.title)+'</h1><p>'+esc(c.description)+'</p><section id="reflectionForm"><h2>마음에 드는 카드 선택</h2><p>정해진 행운이나 불운을 판정하지 않습니다. 지금 마음에 드는 상징을 선택하세요.</p><div class="card-choice">'+options+'</div><div class="reflect-result" id="reflectionResult" aria-live="polite" hidden><h3 id="choiceTitle"></h3><p id="choiceAction"></p></div><h2>나만의 기록</h2><p>'+esc(c.prompt)+'</p><label for="reflectionFact">실제로 확인한 사실 또는 기억</label><textarea id="reflectionFact" maxlength="800" placeholder="기억나는 장면이나 사실을 적어 보세요."></textarea><label for="reflectionMemo">나의 생각과 느낌</label><textarea id="reflectionMemo" maxlength="800" placeholder="정답은 없어요."></textarea><label for="reflectionAction">직접 할 수 있는 다음 행동</label><textarea id="reflectionAction" maxlength="800" placeholder="작게 실행할 수 있는 행동 하나"></textarea><div class="reflection-actions"><button type="button" id="reflectionSave">내 기록 파일 저장</button><button type="button" id="reflectionClear">기록 지우기</button></div><p id="reflectionStatus" role="status"></p><p>입력한 기록은 브라우저에서 처리되며 서버에 제출하거나 자동 저장하지 않습니다. 화면을 새로 고치면 사라집니다.</p></section><section><h2>각 카드가 제안하는 관점</h2><ul>'+preview+'</ul><p>창작된 상징과 질문을 참고할 수 있지만 실제 미래, 건강, 금전, 상대의 마음을 판단하는 근거로 삼지 마세요.</p></section><section><h2>다른 카드도 살펴보기</h2><ul>'+related+'</ul><p><a href="'+url('reflection')+'">전체 성찰 카드 목록</a></p></section></article>'+script;
   page(c.key,c.title,c.description,body,4);
 }
};
return {intro,publish};
};

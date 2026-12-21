'use strict';

// Both run methods are serialized into the client bundle. No form data is sent.
module.exports = {
  saju: {
    form: '',
    intro: `<h2>내 사주에서 일주는 어떻게 읽을까요?</h2>
      <p>사주는 태어난 해와 달, 날, 시간을 두 글자씩 적은 네 기둥이에요. 각 기둥의 첫 글자가 천간, 뒤 글자가 지지예요. 그중 태어난 날을 나타내는 일주가 ‘갑자’라면 첫 글자인 갑(甲)이 나의 일간이에요. 갑은 오행 중 나무에 해당해요.</p>
      <h3>띠와 연주가 다르게 나올 때</h3>
      <p>여기서는 입춘에 연주를 바꾸고, 입춘·경칩·청명 등 열두 절기의 시작에 맞춰 월주를 바꿔요. 운세모아24의 띠 찾기는 설날에 띠가 바뀌므로 두 날 사이에 태어나면 결과가 다를 수 있어요.</p>
      <h3>태어난 시간을 모른다면</h3>
      <p>시간 모름을 선택하면 시주를 비워 두고 여섯 글자만 읽어요. 날짜는 자정에 바뀌며, 밤 11시와 새벽 0시는 각각 입력한 날짜의 자시로 봐요. 모든 시각은 한국 표준시(UTC+9)를 기준으로 하며, 과거 표준시와 서머타임, 출생지에 따른 시차는 보정하지 않아요.</p>
      <details><summary>절기 경계와 오행 계산 기준</summary>
        <p>태양의 황경을 근사 계산해 입춘을 315도로 잡고 이후 30도마다 월주를 바꿔요. 선택한 시간 범위 양쪽에 두 시간의 여유를 두고, 절기를 지날 가능성이 있으면 두 경우를 함께 보여 줘요. 자시나 시간 모름은 그날 전체를 확인해요.</p>
        <p>오행은 겉에 드러난 각 글자의 대표 속성만 한 번씩 세어요. 지장간과 계절에 따른 가중치는 적용하지 않아요. 숫자가 적어도 해당 성향이나 운이 부족하다는 뜻은 아니에요.</p>
        <p>계산에 참고한 자료는 <a href="https://astro.kasi.re.kr/life/pageView/5" rel="noreferrer">한국천문연구원 월별 음양력</a>, <a href="https://encykorea.aks.ac.kr/Article/E0025957" rel="noreferrer">한국민족문화대백과사전 사주</a>, <a href="https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm" rel="noreferrer">홍콩천문대 간지표</a>, <a href="https://aa.usno.navy.mil/faq/sun_approx" rel="noreferrer">미국 해군천문대 태양 좌표 근사식</a>이에요. 성향과 생활 제안은 재미로 읽는 창작 풀이예요.</p>
      </details>`,
    css: `
      .pj-stems{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(4px,1.5vw,12px);text-align:center;margin:16px 0}
      .pj-stems>div{background:#fffdf8;border:1px solid var(--line);border-radius:14px;padding:10px 1px 12px;display:grid;gap:5px;align-items:center}
      .pj-stems>div:nth-child(3){border-color:#bc7150;background:#fff5e8}
      .pj-stems .pj-caption{font-size:13px;color:#756051}
      .pj-stems .pj-pair{font-size:clamp(14px,4vw,19px);font-weight:700;color:#362a1f}
      .pj-stems .pj-hanja{display:block;font:600 clamp(23px,5.5vw,32px)/1.3 "Noto Serif CJK KR",serif}
      .pj-stems .pj-0{color:#206850}.pj-stems .pj-1{color:#ae3828}.pj-stems .pj-2{color:#8d5b17}.pj-stems .pj-3{color:#526277}.pj-stems .pj-4{color:#214f7a}
      .pj-tally{display:flex;gap:5px 16px;flex-wrap:wrap;padding:0 0 10px;font-size:15px}
    `,
    run(ctx) {
      const {serial}=ctx.birth;
      const hour=Number(ctx.hour||0);
      if(!Number.isInteger(serial)||!Number.isInteger(hour)||hour<0||hour>12)throw Error('태어난 날짜와 시간을 확인해 주세요.');
      const stems='갑을병정무기경신임계', branches='자축인묘진사오미신유술해';
      const stemH='甲乙丙丁戊己庚辛壬癸', branchH='子丑寅卯辰巳午未申酉戌亥';
      const elements='목화토금수', branchElements=[4,2,0,0,2,1,1,2,3,3,2,4];
      const mod=(n,d)=>((n%d)+d)%d;
      // KASI places 甲子 on 2026-12-16. The shared calendar counts civil days from 1970-01-01.
      const cycle=mod(serial-Date.UTC(2026,11,16)/86400000,60);
      const d=cycle%10;
      const time=hour ? [((d%5)*2+hour-1)%10,hour-1] : null;
      // Unwrapped apparent solar longitude, relative to the Feb 2000 start of spring.
      // USNO sun_approx, HKO 24 Solar Terms. Epoch 2000-01-01 12:00 UTC = 10957.5.
      function ordinal(h){
        const t=serial+(h-9)/24-10957.5;
        const g=(357.529+0.98560028*t)*Math.PI/180;
        const longitude=280.459+0.98564736*t+1.915*Math.sin(g)+0.020*Math.sin(2*g);
        return Math.floor((longitude-315)/30);
      }
      const a=ordinal(hour>1?hour*2-5:-2);
      const b=ordinal(hour>1?hour*2+1:26);
      function chart(n){
        const year=2000+Math.floor(n/12),month=mod(n,12);
        const y=(year-4)%10;
        const pairs=[
          [y,(year-4)%12],
          [((y%5)*2+2+month)%10,(month+2)%12],
          [d,cycle%12],
          time
        ];
        const tally=[0,0,0,0,0];
        const cells=pairs.map((p,i)=>{
          const label='<span class="pj-caption">'+['연주','월주','일주','시주'][i]+'</span>';
          if(!p)return '<div>'+label+'<span class="pj-pair">미상</span><span class="pj-hanja">―</span></div>';
          const [s,j]=p, wood=Math.floor(s/2),earth=branchElements[j];
          tally[wood]++;tally[earth]++;
          return `<div>${label}<span class="pj-pair">${stems[s]}${branches[j]}</span><span class="pj-hanja"><span class="pj-${wood}">${stemH[s]}</span><span class="pj-${earth}">${branchH[j]}</span></span><span class="pj-caption">${elements[wood]} · ${elements[earth]}</span></div>`;
        });
        return '<div class="pj-stems">'+cells.join('')+'</div><div class="pj-tally" aria-label="오행 개수">'+tally.map((v,i)=>'<span>'+elements[i]+' <b>'+v+'</b></span>').join('')+'</div>';
      }
      const term=['입춘','경칩','청명','입하','망종','소서','입추','백로','한로','입동','대설','소한'][mod(b,12)];
      const map=a===b ? chart(a) : `<p>${term} 무렵이에요. 절기가 바뀌는 순간과 가까워 두 가지 가능성이 있어요.</p><h3>${term} 전</h3>${chart(a)}<h3>${term} 후</h3>${chart(b)}`;
      const [image,story,action]=[
        ['곧게 자라는 나무','누구도 손대지 않은 일에 먼저 줄기를 세우는 모습이 떠올라요. 의견이 많을수록 목적을 한 문장으로 말해 주는 게 힘이 돼요.','하던 일 하나를 골라 처음 시작한 이유를 손으로 써 보세요.'],
        ['볕을 찾아가는 덩굴','길이 막히면 옆에 붙잡을 곳부터 찾아보는 유연함이 돋보여요. 서로 다른 두 사람의 장점을 잇는 역할도 잘 어울려요.','예정이 틀어졌을 때도 할 수 있는 두 번째 방법을 하나 정해 두세요.'],
        ['마당에 드는 햇빛','반가운 마음이 얼굴에 먼저 드러나 주변을 편하게 하는 모습이에요. 웃음이 잦아들 때쯤 조용한 사람에게도 자리를 내어 줄 수 있어요.','사람들이 모인 자리에서 아직 말하지 않은 사람의 취향을 한번 물어보세요.'],
        ['책상 위의 등불','어두운 방 한구석을 환히 비추듯, 사소한 변화를 알아보고 챙기는 손길이 따뜻해요.','오늘 고마웠던 일 하나를 구체적으로 말해 보세요. 상대도 그 장면을 오래 기억할 거예요.'],
        ['한자리를 지키는 산','이야기가 길어질 때 중심을 잡아 주는 역할이 어울려요. 작은 약속을 잊지 않는 모습이 신뢰를 쌓아 줘요.','약속을 하나 덜어 내고 비워 둔 시간도 약속처럼 지켜 보세요.'],
        ['정성 들여 고른 흙','시작한 일을 매일 조금씩 돌보며 다른 사람도 자랄 자리를 만드는 모습이에요. 작은 성장을 일찍 알아봐요.','어제보다 쉬워진 일 한 가지를 적고 거기에 들어간 수고도 함께 기록해 보세요.'],
        ['단단한 무쇠','복잡하게 얽힌 일에서 먼저 내려야 할 결정을 잘 가려내는 모습이에요. 분명한 기준이 주변의 고민을 덜어 줄 때가 있어요.','제안하기 전에 함께하는 사람에게 가장 중요한 조건 한 가지를 물어보세요.'],
        ['정교하게 다듬은 은빛','작은 차이가 전체의 인상을 바꾸는 순간을 잘 포착해요. 마지막 손질에서 취향이 드러나는 모습이에요.','고치고 싶은 부분을 세 군데만 정해 놓고 나머지는 다음번에 살펴보세요.'],
        ['큰 물길이 만나는 강','서로 다른 이야기를 듣고 멀리 있는 두 생각을 잇는 감각이 돋보여요. 낯선 곳에서 새로운 관심사를 발견하기도 해요.','최근 알게 된 것 중 하나를 골라 지금 하는 일에 어떻게 쓸지 적어 보세요.'],
        ['아침에 맺힌 이슬','바쁜 하루에도 목소리의 작은 변화나 말 사이의 망설임이 들리는 모습이에요. 상대에게 생각할 시간을 주는 일이 잘 어울려요.','조용히 짐작하고 있던 게 있다면 부담 없는 질문 하나로 확인해 보세요.']
      ][d];
      const prompt=[
        '혼자 생각을 정리할 때 유난히 잘 풀리는 일은 무엇인가요?',
        '시간이 걸려도 지키고 싶은 나만의 방식은 무엇인가요?',
        '준비가 완벽하지 않아도 첫발을 떼고 싶은 곳이 있나요?',
        '대화를 부드럽게 시작해 준 사람의 첫마디를 기억하나요?',
        '크게 그린 계획에서 오늘 안에 끝낼 수 있는 부분은 어디까지인가요?',
        '평소 지나쳤던 신호 중 다시 살펴보고 싶은 것이 있나요?',
        '나를 신나게 하는 일에 누구를 초대하고 싶나요?',
        '서로 속도가 다른 사람과 어떻게 보폭을 맞추면 좋을까요?',
        '두 가지 도구를 조합해 더 쉽게 만들 수 있는 일이 있나요?',
        '이미 충분히 잘 해낸 일에 덧붙이려던 것은 무엇인가요?',
        '내가 꼭 지키려는 기준을 다른 사람에게도 설명한 적이 있나요?',
        '아무 계획도 없는 오후가 주어진다면 어떻게 보내고 싶나요?'
      ][cycle%12];
      return `<h2>${stems[d]}${branches[cycle%12]}일주 · ${image}</h2>
        <p>나의 일간은 ${stems[d]}(${stemH[d]})이에요. 오행으로는 ${['나무','불','흙','쇠','물'][Math.floor(d/2)]}에 속해요.</p>
        ${map}<small>${hour?'선택한 시간대 기준으로 여덟 글자를 세었어요.':'태어난 시간을 몰라 시주를 제외한 여섯 글자를 세었어요.'} 절기와 자정 기준을 사용한 간이 계산이에요.</small>
        <h3>일간에서 떠올린 장면</h3><p>${story}</p>
        <h3>오늘의 작은 실천</h3><p>${action}</p>
        <h3>일지 ${branches[cycle%12]}(${branchH[cycle%12]})가 건네는 질문</h3><p>${prompt}</p>`;
    }
  },
  year: {
    form: '',
    intro: `<h2>2027년 정미년, 음력 한 해는 언제부터일까요?</h2>
      <p>한국 음력으로 정미년 정월 초하루는 양력 2027년 2월 7일이에요. 섣달그믐은 양력 2028년 1월 26일이에요. 여기서는 음력 열두 달을 기준으로 이야기를 펼치고 각 달에 해당하는 양력 날짜도 나란히 표시해요.</p>
      <h3>토정비결과 어떤 관계가 있나요?</h3>
      <p>전통 토정비결은 생년월일 등을 바탕으로 괘를 구하고 한 해를 열두 달로 나눠 풀이해요. 여기서는 그 월별 구성에서 영감을 얻어 새 이야기를 썼어요. 전통 괘를 산출하거나 원문을 번역하지 않아요. 입력한 생일과 선택한 시간대에 맞춰 같은 문안을 다시 볼 수 있어요.</p>
      <h3>달력을 활용하는 방법</h3>
      <p>올해 꼭 하고 싶은 일이 하나 있다면 먼저 그 시기를 골라 보세요. 예를 들어 양력 9월 15일에 할 일은 음력 8월을 펼치면 돼요. 마음에 드는 제안은 일정에 적어 두고, 달이 지나면 실제로 어떤 일이 있었는지 돌아보세요.</p>
      <p>참고 자료 · <a href="https://encykorea.aks.ac.kr/Article/E0059207" rel="noreferrer">한국민족문화대백과사전 토정비결</a> · <a href="https://astro.kasi.re.kr/life/pageView/5" rel="noreferrer">한국천문연구원 월별 음양력</a></p>`,
    css: `
      .pj-months summary{cursor:pointer;line-height:1.55}
      .pj-months .pj-range{margin-top:10px;color:#80502b;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}
      .pj-months .pj-try{padding:10px 14px;background:#fcf2e1;color:#5b3d29;border-radius:9px;margin:12px 0}
    `,
    run(ctx) {
      const serial=ctx.birth.serial,hour=Number(ctx.hour||0);
      if(!Number.isInteger(serial)||!Number.isInteger(hour)||hour<0||hour>12)throw Error('태어난 날짜와 시간을 확인해 주세요.');
      const seed=(serial+30000)*13+hour;
      // Independent monthly choices, with the same input always giving the same story.
      function choice(slot,count){
        const x=(seed+slot*104729)>>>0;
        return ((Math.imul(x^(x>>>11),0x9e3779b1)>>>0)>>>8)%count;
      }
      const themes=[
        ['사람을 잇는 해','서로 다른 모임에서 알게 된 두 사람이 같은 취미를 가지고 있다는 걸 발견하겠어요. 모두에게 편한 짧은 만남부터 만들어 보세요.'],
        ['한 가지를 끝까지 즐기는 해','서랍에 잠자던 도구를 꺼낼 기회가 와요. 솜씨가 늘었다는 걸 느끼려면 처음 만든 작품을 사진으로 남겨 두세요.'],
        ['발견을 기록하는 해','익숙한 동네에서 새로 눈에 띄는 게 많아져요. 달마다 한 장면씩 모아 두면 연말에는 나만의 지도가 돼요.'],
        ['여유를 되찾는 해','꼭 내 손으로 할 필요가 없었던 일이 보이기 시작해요. 그렇게 생긴 오후 한때를 좋아하는 일로 채워 보세요.'],
        ['오래된 약속을 꺼내는 해','다음에 꼭 같이 가자고 말했던 곳이 떠오르겠어요. 달력에 후보 날짜를 두 개만 표시하고 먼저 연락해 보세요.'],
        ['내 방식이 자라는 해','여러 사람의 조언을 하나씩 시도하면서 나와 잘 맞는 방법이 선명해져요. 편했던 순간이 무엇이었는지 기억해 두세요.']
      ];
      const [heading,scene]=themes[choice(0,themes.length)];
      // Three original readings per lunar month, all independent of the homepage's Gregorian text.
      const stories=[
        [
          ['반가운 초대','새해 인사를 나누다 오랜만에 얼굴을 볼 일이 생길 수 있어요.','둘 다 좋아하던 음식을 떠올려 약속 장소를 정해 보세요.'],
          ['작은 출발','올해 계획 중 제일 만만해 보이는 일에서 예상 밖의 재미가 시작돼요.','다음 사흘 동안 매일 할 수 있을 만큼 첫 단계를 줄여 보세요.'],
          ['설날의 손맛','가족이나 친구가 무심코 건넨 생활 요령이 일 년 내내 요긴하겠어요.','자주 먹는 음식 한 가지의 비법부터 물어보세요.']
        ],
        [
          ['틈이 생기는 달','밀리던 일정 하나에 숨통이 트이고 관심만 두던 일에 눈길이 가요.','이번 주 빈칸에 한 시간짜리 체험을 넣어 보세요.'],
          ['봄날의 동행','평소 걷는 길의 속도를 맞춰 줄 좋은 벗이 생길 수 있어요.','혼자 걷던 산책길의 좋은 구간을 한 사람에게 소개해 보세요.'],
          ['책상 위 새싹','늘 같은 자리에 둔 물건 하나를 바꾸면 흐트러진 집중력이 돌아올 수 있어요.','내일 제일 먼저 쓸 물건만 책상 가운데 놓아두세요.']
        ],
        [
          ['다시 돌아온 질문','예전에 답하지 못한 질문을 이번에는 쉽게 풀 실마리가 보여요.','오래된 메모를 열어 마지막에 막혔던 부분을 찾아보세요.'],
          ['소풍의 여백','벚꽃처럼 잠깐 찾아오는 기쁨을 잡기 좋은 달이에요.','주말 약속 사이에 방향을 정하지 않고 걷는 시간을 남겨 두세요.'],
          ['말 한마디의 온도','먼저 건넨 칭찬이 낯선 자리의 어색함을 풀어 줄 수 있어요.','눈에 띄었던 작은 배려를 그 자리에서 말해 주세요.']
        ],
        [
          ['주고받는 도움','선뜻 부탁한 일이 오히려 서로의 특기를 발견하는 계기가 돼요.','도움이 필요한 부분을 딱 한 문장으로 설명해 보세요.'],
          ['내가 고른 휴일','남들의 근사한 계획을 듣다 보니 내가 정말 원하는 하루가 또렷해져요.','한나절을 온전히 쓸 수 있다면 무엇을 할지 적어 보세요.'],
          ['오래 쓰는 즐거움','손에 익은 물건 하나를 고치면서 절약하는 즐거움을 느낄 수 있어요.','바꾸려던 물건의 부품이나 수선 방법을 먼저 찾아보세요.']
        ],
        [
          ['상반기의 쉼표','힘을 많이 쓴 일과 보람이 컸던 일이 서로 다르게 보이는 달이에요.','최근 즐거웠던 일 세 가지에 공통으로 있던 사람이나 장소를 찾아보세요.'],
          ['마음을 나누는 저녁','하루가 길어지면서 느긋하게 이야기할 기회가 찾아와요.','해가 지기 전 가까운 사람과 나란히 걸어 보세요.'],
          ['뜻밖의 발견','익숙한 경로에서 한 번 벗어나면 자주 들르고 싶은 장소가 생기겠어요.','늘 다니는 길 옆의 골목에 어떤 가게가 있는지 살펴보세요.']
        ],
        [
          ['비 오는 날의 수확','예정이 바뀐 덕분에 오래 미룬 숙제를 마무리할 틈이 생길 수 있어요.','집에서 십 분 안에 끝낼 일을 하나 적어 두세요.'],
          ['시원한 정리','복잡하던 일이 누구의 몫인지 정리되면서 여유가 돌아와요.','함께하는 일은 각자 끝낼 날짜를 적어 공유해 보세요.'],
          ['취향을 찾는 시간','더운 날 유난히 마음이 편해지는 작은 일상이 생기겠어요.','새 음악을 한 곡 골라 하루 중 쉬는 시간에 틀어 보세요.']
        ],
        [
          ['여름의 배움','잘하는 사람의 손동작을 한 번 보는 것만으로도 감이 잡힐 수 있어요.','배우고 싶은 기술 하나를 처음부터 천천히 보여 달라고 부탁해 보세요.'],
          ['가까운 피서지','멀리 가지 않아도 익숙한 장소가 특별해질 수 있어요.','좋아하는 책을 들고 동네 도서관의 낯선 자리에 앉아 보세요.'],
          ['기다린 소식','끊어진 듯하던 대화를 자연스럽게 다시 열 기회가 와요.','전에 나눈 이야기에서 기억나는 한 가지를 짧은 안부에 담아 보세요.']
        ],
        [
          ['함께 나누는 결실','올봄에 시작했던 일이 누군가에게 작은 도움이 되겠어요.','시행착오를 줄여 준 방법을 세 줄로 정리해 전해 보세요.'],
          ['보름달 같은 식탁','여럿이 모인 자리에서 처음 듣는 옛이야기가 나올 수 있어요.','추억의 음식과 얽힌 기억을 각자 한 가지씩 말해 보세요.'],
          ['더 또렷한 선택','비슷하게 끌리던 두 가지 중 오래 곁에 둘 것이 분명해져요.','나중에도 써 볼 장면이 떠오르는 쪽부터 시험해 보세요.']
        ],
        [
          ['가을의 속도','미뤘던 계획을 손보면서 지금의 생활에 맞는 속도를 찾겠어요.','이번 달에 끝낼 수 있는 분량부터 달력에 나눠 적어 보세요.'],
          ['익숙한 사람의 새 얼굴','아는 사람의 뜻밖의 관심사를 발견해 대화가 더 즐거워져요.','요즘 제일 재미있는 일이 무엇인지 물어보세요.'],
          ['한 번 더 보는 힘','무심코 지나친 작은 차이를 발견해 마음이 놓이는 달이에요.','정기적으로 결제하는 서비스에서 마지막 사용일을 확인해 보세요.']
        ],
        [
          ['단단해지는 약속','관계를 이어 주는 건 화려한 계획보다 편안한 반복일 수 있어요.','다음에 함께할 소소한 일 하나를 구체적으로 잡아 보세요.'],
          ['늦가을의 집중','집중이 잘 되는 시간대를 발견하고 쓰던 시간을 알차게 보낼 수 있어요.','집중하기 쉬웠던 순간에 주변 소리와 밝기가 어땠는지 기록해 보세요.'],
          ['쓸모를 되찾는 물건','자리만 차지하던 것이 필요한 사람을 만나 가볍게 정리되겠어요.','상태가 좋은 물건 하나를 골라 나눌 방법을 찾아보세요.']
        ],
        [
          ['돌아보는 재미','사진 속 작은 장면에서 올해 가장 고마웠던 사람을 떠올리게 돼요.','함께 웃었던 일을 짧게 적어 안부와 함께 보내 보세요.'],
          ['아껴 둔 휴식','한동안 마음에 걸렸던 일이 정리되고 쉬고 싶던 이유가 보여요.','바쁜 일정 사이에 이동 없는 저녁을 남겨 두세요.'],
          ['겨울의 연습장','서툴렀던 일이 부쩍 편해졌다는 걸 확인할 기회가 와요.','올해 초 기록을 열어 걸렸던 시간이나 어려웠던 점을 비교해 보세요.']
        ],
        [
          ['새로 이어질 한 줄','이제 그만둘 것과 다음 해에도 이어 가고 싶은 습관이 보이는 때예요.','앞으로도 지키고 싶은 한 가지에 작은 이름을 붙여 보세요.'],
          ['고마움의 답장','미처 전하지 못한 마음을 표현하며 홀가분하게 한 해를 마감하겠어요.','기억에 남은 도움 하나를 골라 짧은 편지를 써 보세요.'],
          ['다음 장을 위한 자리','작은 마무리가 다가오는 새해를 한결 편하게 만들어 줘요.','한 해의 기록을 모아 다음번에 찾기 쉬운 곳에 보관하세요.']
        ]
      ];
      const records=monthTable.get(2027);
      const first=birthDay(2027,1,1,'lunar').serial;
      const dateText=n=>{const [y,m,d]=iso(n).split('-');return (y==='2027'?'':y+'년 ')+Number(m)+'월 '+Number(d)+'일';};
      const current=records.findIndex(s=>ctx.day>=first+s.offset-records[0].offset&&ctx.day<first+s.offset-records[0].offset+s.len);
      const months=records.map((s,i)=>{
        const from=first+s.offset-records[0].offset;
        const [title,text,action]=stories[i][choice(i+1,stories[i].length)];
        const label=i===0?'정월':i===11?'섣달':(i+1)+'월';
        return `<details${i===Math.max(current,0)?' open':''}><summary><b>${label}</b> · ${title}</summary><p class="pj-range">양력 ${dateText(from)} ~ ${dateText(from+s.len-1)} · ${s.len}일</p><p>${text}</p><p class="pj-try"><b>해 볼 일</b> · ${action}</p></details>`;
      });
      return `<h2>${heading}</h2><p>${scene}</p><h3>정미년 음력 달력</h3><p>양력 2027년 2월 7일부터 2028년 1월 26일까지예요. 궁금한 달을 펼쳐 보세요.</p><div class="pj-months">${months.join('')}</div><small>토정비결의 월별 구성에서 착안한 창작 운세예요.</small>`;
    }
  }
};

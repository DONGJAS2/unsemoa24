'use strict'

// Original short readings. The face of each card is drawn on a 64 × 64 grid.
const arcana = [
  ['바보','첫걸음','M7 48h20l5-16 5 16h20M21 28l21-14-8 16-3-6zM31 24l11-10M21 19l-3-5m-2 11-7-1',
   '새 구두를 신고 첫 산책을 나서는 날이에요. 아직 길을 잘 모른다는 게 구경할 곳이 많다는 뜻일 수도 있죠.',
   '완벽한 첫인사를 생각하느라 때를 놓쳤나요? 방금 같이 본 장면에 관해 한마디 건네 보세요.',
   '준비물 목록에 한 줄 더 쓰기 전에 가진 것으로 작은 시제품을 만들어 보세요.',
   '오늘 한 번만 가 보고 싶은 낯선 길은 어디인가요?'],
  ['마법사','손재주','M15 49l30-30 5 5-30 30zM37 27l5 5M24 9l2 9 9 2-9 3-2 9-3-9-9-3 9-2zM49 34v14m-7-7h14',
   '서랍에 묵혀 둔 도구가 제 몫을 하는 때예요. 예전에 익힌 솜씨 두 가지를 이어 보면 지금 필요한 답이 나올 수 있어요.',
   '상대가 흘리듯 말한 취향 하나를 기억해 뒀다가 다음 약속에 슬쩍 담아 보세요.',
   '매번 새로 쓰던 문장이 있다면 오늘 한 번 손질해서 다시 쓸 수 있게 남겨 보세요.',
   '친구들이 유독 나에게 자주 부탁하는 일은 뭔가요?'],
  ['여사제','고요','M10 15h6v35h-6zM48 15h6v35h-6zM36 10a12 12 0 1 0 6 17 11 11 0 0 1-6-17M21 38q7-1 11 4 4-5 11-4v13q-7-1-11 3-4-4-11-3zM32 42v12',
   '책 한 장을 덮고 여백에 남는 생각을 들어 볼 시간이에요. 바로 대답하기 어려운 데는 그만한 이유가 있을 거예요.',
   '답장이 늦은 까닭을 혼자 상상하면 작은 공백이 길어져요. 다음에 차분히 물어볼 말 하나만 정해 두세요.',
   '비슷해 보이는 자료를 나란히 놓고 단위와 날짜부터 읽어 보세요. 첫인상에서 놓친 차이가 보일 수 있어요.',
   '잠깐 조용해지면 가장 먼저 떠오르는 말은 무엇인가요?'],
  ['여황제','돌봄','M11 15l8 5 5-9 7 9 8-5-3 12H15zM31 54q0-20-15-19 1 14 15 14m0 0q0-19 20-22-2 18-20 22M14 54h36',
   '화분에 새잎이 나면 그동안 물 준 날들이 생각나요. 눈에 띄지 않던 작은 수고를 한 번 세어 보세요.',
   '편히 앉을 자리나 따뜻한 한 끼처럼 함께 있는 시간을 부드럽게 만드는 일을 골라 보세요.',
   '진행 중인 작업에서 가장 마음에 드는 부분을 골라 조금 더 다듬어 보세요. 잘된 이유도 적어 두면 좋아요.',
   '나에게도 기꺼이 해 주고 싶은 작은 친절은 뭔가요?'],
  ['황제','기준','M10 52h44M16 46V16h8v9h5V12h6v13h5v-9h8v30zM27 46V36a5 5 0 0 1 10 0v10M12 46h40',
   '담장을 세울 때는 문을 낼 곳도 함께 정해요. 내 시간을 지키면서도 누군가와 만날 수 있게 기준을 세워 봐요.',
   '서로 다른 약속 방식부터 맞춰 보세요. 언제까지 시간을 확정할지 정해 두면 기다림이 덜 막막해요.',
   '오늘 작업을 어디까지 하면 마칠지 한 문장으로 써 보세요. 일이 끝나는 지점을 먼저 그려 보는 거예요.',
   '이번 주에 꼭 지키고 싶은 내 시간은 언제인가요?'],
  ['교황','전수','M8 22q12-4 24 4 12-8 24-4v27q-12-4-24 4-12-8-24-4zM32 26v27M14 30l11 2m-11 5 11 2m14-7 11-2m-11 9 11-2M32 8v9m-6-4h12',
   '낡은 요리책의 손때 묻은 쪽처럼 먼저 길을 걸은 사람의 경험이 눈에 들어와요. 그 방법이 생겨난 사연까지 들어 보세요.',
   '우리 집에서는 늘 그랬다는 말 뒤에 숨은 추억을 서로 들려주세요. 익숙한 규칙을 이해하는 데 도움이 돼요.',
   '능숙한 동료에게 처음에 가장 많이 틀렸던 게 무엇인지 물어보세요. 나만의 점검표에 한 줄이 생길 거예요.',
   '배운 것 중 지금 다른 사람에게 전해 주고 싶은 건 뭔가요?'],
  ['연인','선택','M32 51 12 31C0 13 23 5 32 21 42 5 64 13 52 31zM21 34l8-7 7 6 8-8M32 8v4',
   '두 갈래 길 사이에서 내 마음이 어디를 보고 있는지 확인하는 카드예요. 누가 봐도 좋은 이유보다 나를 웃게 하는 이유에 귀 기울여요.',
   '하고 싶은 일 두 가지를 먼저 나누고 상대의 바람도 물어보세요. 둘 다 반가운 약속이 될 수 있어요.',
   '선택지마다 하루 일과가 어떻게 달라지는지 아침부터 저녁까지 따라가 보세요.',
   '다른 사람이 내 선택을 모른다면 어느 쪽을 택할까요?'],
  ['전차','방향','M8 16h7l5 24h29l6-18H17M23 40v5a5 5 0 1 0 5 5 5 5 0 0 0-5-5m21-5v5a5 5 0 1 0 5 5 5 5 0 0 0-5-5M26 12h22l-5-5m5 5-5 5',
   '바퀴가 힘껏 굴러가도 방향이 다르면 금세 지쳐요. 오늘 도착할 곳 하나를 정확히 짚으면 발걸음이 가벼워질 거예요.',
   '함께 가기로 한 곳이 있다면 장소 하나와 시간 하나를 정해 먼저 제안해 보세요.',
   '두 가지를 번갈아 붙잡고 있다면 하나가 끝날 때까지 다른 창을 잠시 닫아 보세요.',
   '지금 속도를 조금 줄이면 어떤 표지판이 보일까요?'],
  ['힘','다정한 끈기','M13 41q-10-8-2-20 7-14 21-8 15-6 21 8 8 12-2 20-1 15-19 15t-19-15M19 32l-1-10 8 4h12l8-4-1 10q-3 15-13 15T19 32M25 32h1m12 0h1m-9 6h4l-2 3z',
   '꽉 묶인 매듭을 풀려면 손끝의 힘부터 살짝 빼야 할 때가 있어요. 같은 자리에 다시 앉을 수 있는 여유도 힘이에요.',
   '하고 싶은 말이 쌓여 있다면 가장 부드럽게 전할 수 있는 한 문장부터 꺼내 보세요.',
   '어려운 일을 잘게 나눠 가장 짧은 한 조각만 끝내 보세요. 내일 이어 할 자리도 표시해 둬요.',
   '한 번 더 시도할 여유를 어디에서 얻을 수 있을까요?'],
  ['은둔자','혼자만의 빛','M25 18a7 7 0 1 1 14 0M14 25l9-7h18l9 7zM19 25l3 23h20l3-23M16 53h32M32 29l2 6 5 2-5 2-2 6-2-6-5-2 5-2z',
   '등불은 발 앞의 한두 걸음만 비춰도 충분해요. 여러 사람의 조언을 잠깐 내려놓고 방금 내가 직접 본 사실부터 살펴요.',
   '혼자 쉬고 싶은 날이라면 다시 이야기하고 싶은 시간도 함께 알려 주세요.',
   '남의 완성본을 더 찾아보기 전에 내 초안에 마음에 드는 점 세 가지를 표시해 보세요.',
   '십 분 동안 방해받지 않는다면 제일 보고 싶은 것은 무엇인가요?'],
  ['운명의 수레바퀴','전환','M32 10a22 22 0 1 0 .1 0M32 25a7 7 0 1 0 .1 0M32 10v15m0 14v15M10 32h15m14 0h15M16 16l11 11m10 10 11 11M16 48l11-11m10-10 11-11',
   '늘 타던 차를 놓쳐 처음 보는 풍경을 만나는 날처럼, 순서가 달라지면 기회가 생기기도 해요. 계획에 작은 여백을 남겨 보세요.',
   '익숙한 대화가 제자리로 돌아온다면 이번에는 산책하면서 이야기를 이어 가 보세요.',
   '다음 단계로 넘어가려면 누군가의 답이 필요한가요? 기다리는 동안 혼자 할 수 있는 일을 하나 준비해 둬요.',
   '예상 밖의 변화 덕분에 즐거웠던 순간은 언제였나요?'],
  ['정의','균형','M32 8v44M21 53h22M9 18h46M16 18L6 38h20zM48 18 38 38h20zM6 38q10 13 20 0m12 0q10 13 20 0',
   '저울의 양쪽을 천천히 들여다봐요. 같은 기준을 내 일과 다른 사람의 일에 모두 적용하고 있는지 돌아볼 만해요.',
   '누가 더 애썼는지 셈하기 전에 각자 맡은 일과 들인 시간을 하나씩 적어 봐요.',
   '중요한 판단 앞에서는 직접 확인한 사실과 아직 짐작인 부분을 나눠 써 보세요.',
   '가까운 친구가 같은 고민을 한다면 어떤 기준을 권하고 싶나요?'],
  ['매달린 사람','다른 시선','M8 10h48M32 10v11l-9 9h18l-9-9M32 30v10m-10-5 10 5 10-5M32 42a6 6 0 1 0 .1 0M18 46l-4 2m32-2 4 2',
   '거꾸로 걸린 그림에서 수평선이 먼저 보이네요. 답이 막힌 질문이라면 잠깐 순서를 바꿔 봐요.',
   '상대가 내 말을 어떻게 들었을지 상상하고, 마음에 걸리는 부분은 직접 확인해 보세요.',
   '결과물을 처음 보는 사람의 입장에서 첫 문장이나 첫 화면을 다시 읽어 보세요.',
   '꼭 지금 정해야 한다고 여긴 이유는 무엇인가요?'],
  ['죽음','마무리와 새 출발','M32 55V26M32 29C14 29 15 13 16 10q10 1 16 8 6-7 16-8 2 18-16 19M32 50Q12 50 9 34q17 0 23 16m0-7q4-10 19-11-2 10-19 11',
   '이 카드에서 죽음은 한 시기의 마무리를 상징해요. 새 공책을 펼치기 전에 지난 장에서 오래 간직하고 싶은 딱 한 줄을 골라 보세요.',
   '이미 예전에 풀어낸 오해를 다시 꺼내고 있다면 지금 필요한 대화가 무엇인지 먼저 적어 보세요.',
   '더는 쓰지 않는 작업 방식을 하나 찾고, 없애기 전에 누가 쓰고 있는지 확인해 보세요.',
   '새로운 것을 들이려면 무엇을 먼저 내려놓을까요?'],
  ['절제','알맞은 비율','M9 12h21l-3 12q-7 9-15 0zM20 28v9m-7 0h14M34 31h21l-3 12q-7 9-15 0zM45 47v7m-7 0h14M29 15q14 0 14 10m-5-4 5 4 4-5',
   '따뜻한 물과 찬물을 한 모금씩 섞듯 오늘의 리듬을 맞춰 보세요. 조금 덜어내거나 보태는 것만으로도 느낌이 달라져요.',
   '둘의 연락 속도가 다를 때는 서로 편하게 답할 수 있는 시간을 물어보세요.',
   '집중이 필요한 일과 가벼운 정리 작업을 번갈아 해 보세요. 어느 쪽을 먼저 했을 때 편한지도 살펴요.',
   '최근 나에게 딱 알맞았던 하루는 어떤 모습이었나요?'],
  ['악마','익숙한 유혹','M15 35l-4 4a10 10 0 0 0 14 14l9-9q9-10-1-16M49 29l4-4A10 10 0 0 0 39 11l-9 9q-9 10 1 16M11 20l8 2m-1-12 5 6m30 28-8-2m1 12-5-6',
   '무심코 또 누른 버튼, 자꾸 확인하는 알림처럼 습관에 마음이 붙들릴 때가 있어요. 나를 끌어당기는 게 무엇인지 바라봐요.',
   '상대의 반응을 확인하느라 휴대폰을 놓지 못한다면 좋아하는 노래 한 곡이 끝날 때까지만 화면을 덮어 두세요.',
   '일을 시작할 때 제일 먼저 열어 버리는 딴짓 거리가 있다면 바로 가기를 한 칸 옮겨 보세요.',
   '반복하는 습관에서 내가 얻는 즐거움은 무엇인가요?'],
  ['탑','뜻밖의 발견','M14 54h36M20 54l4-28h16l4 28M28 33v5m8-5v5m-4 16v-9M41 5 27 16h9l-7 10M8 26l7 5m33 0 8-5',
   '갑작스러운 변화가 오래된 가정을 비춰 주는 장면이에요. 잠시 멈추고 여전히 튼튼하게 남아 있는 부분부터 찾아보세요.',
   '놀라운 이야기를 들었을 때는 바로 결론 내리기보다 이해한 내용을 상대에게 되물어 봐요.',
   '갑자기 계획이 바뀌었다면 이미 끝낸 작업 중 그대로 쓸 수 있는 것을 추려 보세요.',
   '당연하다고 생각해 한 번도 확인하지 않았던 조건은 무엇인가요?'],
  ['별','작은 희망','M32 7l6 18 18 1-15 11 5 18-14-11-14 11 5-18L8 26l18-1zM11 10v9m-5-5h10m36-3v8m-4-4h8',
   '멀리 보이는 별이 방향을 짚어 주듯 한동안 미뤄 둔 소망을 떠올려 보세요. 지금도 설렌다면 작게 다시 시작해도 좋아요.',
   '함께 해 보고 싶었던 일을 꺼내 보세요. 날짜를 정하지 않아도 같은 풍경을 상상해 보는 즐거움이 있어요.',
   '예전의 내가 지금의 나를 보면 신기해할 능력 하나를 찾아보세요. 그걸 다음 과제에 써 봐요.',
   '언젠가 해 보고 싶다는 말 뒤에 자주 붙는 일은 무엇인가요?'],
  ['달','희미한 단서','M39 8A22 22 0 1 0 55 41 23 23 0 0 1 39 8M48 14l2 7 6 2-6 2-2 7-2-7-6-2 6-2zM14 55h34',
   '달빛 아래서는 익숙한 물건도 모양이 달라 보여요. 마음에 걸리는 일을 밝은 시간에 한 번 더 살펴보세요.',
   '짧은 메시지에 표정을 붙여 상상했다면 다른 말투로도 읽어 보세요. 중요한 건 목소리로 듣는 게 좋아요.',
   '선명한 자료가 더 필요해요. 모호한 요청을 받았다면 예시를 하나만 보여 달라고 부탁해 봐요.',
   '아직 빈칸인데 내가 미리 채워 넣은 내용은 뭔가요?'],
  ['태양','기쁨','M32 18a14 14 0 1 0 .1 0M32 6v7m0 38v7M6 32h7m38 0h7M13 13l6 6m26 26 6 6m-38 0 6-6m26-26 6-6M26 35q6 6 12 0',
   '햇빛 아래 선명해진 색처럼 좋아하는 마음을 분명하게 표현해 봐요. 오늘 잘된 일 하나는 그냥 지나치기 아까워요.',
   '함께해서 좋았던 장면을 구체적으로 말해 주세요. 그날의 웃음이 한 번 더 이어질 수 있어요.',
   '최근 끝낸 일의 전후를 나란히 놓아 보세요. 달라진 점 하나를 뽑아 함께한 사람에게 알려 줘요.',
   '오늘 정말 신나게 이야기할 수 있는 주제는 무엇인가요?'],
  ['심판','다시 부르는 소리','M10 31h13l26-16v34L23 37H10zM23 31v6M18 38l4 12h7l-4-11M54 25l4-4m-4 11h6m-6 7 4 4M23 11v9m-4-5h8',
   '잊고 지내던 마음이 문을 두드리는 장면이에요. 예전의 선택을 지금의 눈으로 다시 바라보면 새로 알게 된 것이 보일 거예요.',
   '한동안 말하지 못한 감사가 있다면 한 문장으로 써 보세요. 전할지 말지는 천천히 정해도 돼요.',
   '미뤄 둔 제안이나 중단한 작업을 다시 읽어 보세요. 그때 없던 조건이 지금은 갖춰졌을 수 있어요.',
   '다시 도전한다면 첫 시도에서 무엇을 바꿀까요?'],
  ['세계','완성','M32 11a21 21 0 1 0 .1 0M32 11q-20 21 0 42 20-21 0-42M11 32h42M15 21q17 6 34 0M15 43q17-6 34 0M8 7v8m-4-4h8m44 38v8m-4-4h8',
   '흩어져 있던 조각이 하나의 그림으로 모이는 카드예요. 끝나자마자 다음 일로 건너가기 전에 돌아온 길을 잠시 바라봐요.',
   '함께 해낸 일을 하나 꼽아 서로 가장 기억에 남는 순간을 이야기해 보세요.',
   '작업물을 정리하면서 다음에 쓸 수 있는 자료는 따로 남겨 보세요. 마침표까지가 이번 일의 일부예요.',
   '여기까지 오는 길에 고마웠던 사람은 누구인가요?']
]

const back = `<svg viewBox="0 0 72 120" aria-hidden="true" fill="none">
  <rect x="4" y="4" width="64" height="112" rx="5" stroke="#e4ba79" stroke-width="1.2"/>
  <g stroke="#e4ba79" stroke-width="1"><path d="M36 11 60 60 36 109 12 60ZM12 19l48 82m-48 0 48-82" opacity=".7"/>
  <circle cx="36" cy="60" r="21" fill="#173e3d"/><circle cx="36" cy="60" r="17" stroke-dasharray="1.5 2.4"/>
  <path d="M36 46q2 12 13 14-11 2-13 14-2-12-13-14 11-2 13-14Z" fill="#ffdf95"/>
  <path d="M12 10v10m-5-5h10m43-5v10m-5-5h10M12 100v10m-5-5h10m43-5v10m-5-5h10"/></g>
  <g fill="#ffe2a7"><circle cx="36" cy="25" r="2"/><circle cx="36" cy="95" r="2"/></g>
</svg>`

const tarot = {
  form:`<label class="tool-label" for="arc-topic">어떤 이야기가 궁금하세요?</label>
    <select id="arc-topic" name="topic"><option value="life">오늘의 마음</option><option value="love">사랑과 관계</option><option value="work">일과 공부</option></select>
    <div class="arc-head"><strong>마음이 가는 한 장을 골라요</strong><button type="button" class="arc-shuffle">다시 섞기</button></div>
    <div class="arc-row" role="group" aria-label="타로 카드 다섯 장">${[1,2,3,4,5].map(n=>`<button type="button" aria-pressed="false" aria-label="${n}번 카드" style="--r:${(n-3)*4}deg;--y:${(n-3)**2*1.4}px">${back}</button>`).join('')}</div>
    <p class="arc-status" role="status">22장을 섞어 그중 다섯 장을 펼쳤어요.</p>
    <template class="arc-pack">${arcana.map(([name,meaning,shape,story,love,work,question],i)=>`<div>
      <div class="arc-front">
        <div class="arc-art" aria-hidden="true"><b>${String(i).padStart(2,'0')}</b><svg viewBox="0 0 64 64" fill="none"><path d="${shape}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg><span>✦</span></div>
        <div><small>메이저 아르카나 ${i}번</small><h2>${name}</h2><strong>${meaning}</strong></div>
      </div>
      <p>${story}</p>
      <section class="arc-love"><h3>사랑과 관계</h3><p>${love}</p></section>
      <section class="arc-work"><h3>일과 공부</h3><p>${work}</p></section>
      <section class="arc-question"><h3>나에게 건네는 질문</h3><p>${question}</p></section>
      </div>`).join('')}</template>`,
  intro:`<h2>타로 한 장으로 질문을 바꿔 보세요</h2><p>약속을 앞두고 자꾸 휴대폰을 열어 보게 되는 날이 있죠. “연락이 올까?”를 “기다리는 동안 나는 뭘 하면 좋을까?”로 바꾸고 카드를 뽑아 보세요. 같은 그림도 오늘 마음에 따라 다르게 읽힐 수 있어요.</p>
    <h3>카드는 어떻게 고르나요?</h3><p>0번 바보부터 21번 세계까지 메이저 아르카나 22장을 매번 무작위로 섞어요. 펼친 다섯 장의 자리는 선택하기 전에 정해져요. 같은 자리에서 주제만 바꾸면 한 카드를 다른 관점으로 볼 수 있어요. 이곳에서는 모두 똑바로 세운 방향으로 읽어요.</p>
    <details><summary>22장의 카드와 상징 한눈에 보기</summary><dl class="arc-list">${arcana.map(([name,keyword],i)=>`<div><dt>${i}. ${name}</dt><dd>${keyword}</dd></div>`).join('')}</dl></details>
    <h3>낯설거나 무서운 카드가 나왔다면</h3><p>죽음은 끝내고 싶은 습관, 탑은 갑자기 달라진 계획으로 읽을 수 있어요. 그림이 미래의 사건을 예고한다고 여길 필요는 없어요. 카드마다 붙인 마지막 질문에 내 말로 답해 보는 것만으로도 충분해요.</p>`,
  css:`
.studio .arc-head,.studio .arc-row,.studio .arc-front{display:flex;align-items:center;justify-content:space-between}
.studio .arc-head{margin:19px 0 0;font-size:15px;gap:5px}
.studio .arc-shuffle{color:#9a3427;font-size:14px;font-weight:700;white-space:nowrap;padding:9px 0;text-decoration:underline;text-underline-offset:4px}
.studio .arc-row{padding:15px 3% 13px;gap:2.1%}
.studio .arc-row button{display:block;position:relative;flex:1;min-width:0;border-radius:8%;aspect-ratio:3/5;transform:translateY(var(--y)) rotate(var(--r));box-shadow:0 4px 7px #51331628;background:linear-gradient(150deg,#245558,#103536);transition:transform .2s,box-shadow .2s}
.studio .arc-row svg{display:block;width:100%;height:100%}
.studio .arc-row button:focus-visible{outline-offset:2px}
@media(hover:hover){.studio .arc-row button:hover{transform:translateY(-3px)}}
.studio .arc-row button[aria-pressed=true]{transform:translateY(-8px);box-shadow:0 0 0 2px #fffbeb,0 0 0 4px #ac392b,0 9px 13px #90261238;background:#942f28}
.studio .arc-row button[aria-pressed=true]:after{position:absolute;content:"✓";display:grid;place-items:center;left:50%;transform:translateX(-50%);bottom:-11px;background:#a93421;color:white;font:bold 15px/1 sans-serif;border-radius:50%;height:23px;width:23px;border:1px solid #fff}
.studio .arc-status{text-align:center;color:#605748;font-size:14px;margin:8px 0}
.studio .arc-front{justify-content:flex-start;gap:20px;margin:8px 0 22px}
.studio .arc-front .arc-art{flex-shrink:0;display:grid;place-items:center;aspect-ratio:3/5;width:clamp(76px,22%,110px);color:#ffdc97;background:#184544;border:4px solid #184544;border-radius:8px;box-shadow:inset 0 0 0 1px #e7c680,0 4px 12px #533b241c;font:16px Georgia,serif}
.studio .arc-art svg{width:86%}
.studio .arc-front h2{margin:3px 0 5px}
.studio .arc-front strong{color:#9a3427}
.studio .arc-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:0 20px;margin:12px 0}
.studio .arc-list div{display:flex;justify-content:space-between;gap:8px;padding:5px;border-bottom:1px solid #eee4d5;font-size:14px}
.studio .arc-list dd{margin:0;color:#996340}
@media(prefers-reduced-motion:reduce){.studio .arc-row button{transition:none}}
`,
  init(form){
    const cards=Array.from(form.querySelectorAll('.arc-row button'))
    const status=form.querySelector('.arc-status')
    const deal=()=>{
      const pack=Array.from(form.querySelector('.arc-pack').content.children,(_,i)=>i)
      for(const card of cards){
        card.dataset.index=String(pack.splice(Math.floor(Math.random()*pack.length),1)[0])
        card.setAttribute('aria-pressed','false')
      }
      status.textContent='22장을 섞어 그중 다섯 장을 펼쳤어요.'
    }
    deal()
    cards.forEach((card,i)=>card.addEventListener('click',()=>{
      for (const item of cards) item.setAttribute('aria-pressed', String(item===card))
      status.textContent=(i+1)+'번 카드를 골랐어요.'
      card.dispatchEvent(new Event('input',{bubbles:true}))
    }))
    form.querySelector('.arc-shuffle').addEventListener('click',()=>{
      deal()
      status.textContent='다시 섞었어요. 새로운 한 장을 골라 보세요.'
      form.dispatchEvent(new Event('input',{bubbles:true}))
    })
    form.addEventListener('reset',deal)
  },
  run({form,data}){
    const selected=form.querySelector('.arc-row [aria-pressed=true]')
    if(!selected)throw Error('먼저 카드 다섯 장 중 한 장을 골라 주세요.')
    const result=form.querySelector('.arc-pack').content.children[+selected.dataset.index].cloneNode(true)
    const topic=data.get('topic')
    if(topic!=='love')result.querySelector('.arc-love').remove()
    if(topic!=='work')result.querySelector('.arc-work').remove()
    return result.innerHTML
  }
}

// Each entry includes two distinct scenes and a question for reflection.
const symbols = `
뱀|구렁이 독사 뱀한테 뱀에게 뱀이|동물|뱀이 허물을 벗는 꿈|벗어 둔 허물에 눈길이 갔다면 오래 맡아 온 역할에서 벗어날 때의 가벼움을 떠올려 보세요.|뱀에게 물리는 꿈|물린 순간 깜짝 놀랐다면 대수롭지 않게 넘겼던 말 한마디가 유난히 마음에 남은 날과 닮았어요.|요즘 누가 한 말이 자꾸 생각나나요?
돼지|돼지꿈 돼지가 새끼돼지 멧돼지|동물|새끼 돼지를 품에 안는 꿈|품 안에서 꼬물대는 새끼 돼지는 이제 막 내 손으로 돌보기 시작한 작은 즐거움을 떠올리게 해요.|돼지 떼가 마당에 들어오는 꿈|북적이는 마당이 반가웠는지 버거웠는지에 따라 사람들과 어울리는 요즘의 기분을 읽어 볼 수 있어요.|내 일상에 조금 더 들이고 싶은 건 무엇인가요?
강아지|개 개가 개한테 멍멍이 반려견 강아지가|동물|강아지가 꼬리를 흔들며 반기는 꿈|문을 열자마자 달려오는 강아지에게서 하루를 설명할 필요 없이 환영받는 기쁨을 느꼈을 수 있어요.|잃어버린 강아지를 찾는 꿈|익숙한 골목을 돌며 이름을 부르는 장면에는 한동안 멀어진 친밀함을 되찾고 싶은 마음이 묻어나요.|어떤 순간에 집에 돌아온 기분이 드나요?
용|용꿈 용이 청룡 황룡 이무기|동물|용이 구름 사이로 솟는 꿈|시선을 따라 턱을 한껏 들었다면 지금껏 상상으로만 그리던 큰 무대가 마음에 자리했을 수 있어요.|작은 용이 손바닥에 앉는 꿈|커다랄 것 같던 용이 손안에 쏙 들어오는 장면은 막막한 일도 작게 시작해 보고 싶은 마음과 닮았어요.|크기 때문에 망설였던 일은 무엇인가요?
고양이|고양이가 냥이 길고양이 반려묘|동물|고양이가 무릎에서 잠드는 꿈|움직이면 깰까 봐 가만히 있던 그 시간에는 조용히 곁을 내주는 친밀함이 담겨 있어요.|고양이가 담을 넘어 사라지는 꿈|가볍게 담을 넘는 뒷모습에 마음이 끌렸다면 누구에게도 일정을 설명하지 않는 하루가 그리울 수 있어요.|혼자 보내는 시간과 함께하는 시간 중 어느 쪽이 더 그리운가요?
호랑이|호랑이가 호랭이 백호 범 호랑이한테|동물|호랑이와 눈이 마주치는 꿈|시선을 피하지 않고 서 있었다면 평소 어렵게 느끼던 사람 앞에서 내 말을 끝까지 해 보는 장면과 닮았어요.|호랑이 등을 타고 달리는 꿈|등에 올라탄 채 바람을 맞는 기분은 든든한 동료와 힘을 합쳤을 때의 자신감을 떠올리게 해요.|누구와 함께할 때 목소리에 힘이 실리나요?
가족|부모님 엄마 아빠 어머니 아버지 형제 자매 동생|사람|가족이 한 상에 모이는 꿈|식탁에서 들리던 말소리나 반찬 냄새는 다시 누리고 싶은 평범한 저녁의 한 조각일 수 있어요.|가족과 길이 엇갈리는 꿈|같은 곳으로 가면서도 서로 다른 길을 고른 장면에서 요즘 가족과 나의 속도 차이를 떠올려 볼 수 있어요.|가족에게 요즘 내 하루를 어떻게 설명하고 싶나요?
친구|친구가 옛친구 동창 절친 단짝|사람|오랜 친구와 다시 만나는 꿈|그 친구 앞에서만 쓰던 말투가 돌아왔다면 그 시절 편하게 웃던 내 모습도 그리웠을 수 있어요.|친구와 크게 다투는 꿈|꿈속에서 유난히 또렷하게 들린 내 말에 귀를 기울여 보세요. 평소 삼킨 부탁이 섞여 있을지도 몰라요.|친한 사이라서 오히려 꺼내기 어려운 말이 있나요?
연인|남친 여친 남자친구 여자친구 애인 배우자 남편 아내|사람|연인과 나란히 걷는 꿈|발걸음을 맞추는 일이 자연스러웠다면 같은 속도로 하루를 보내는 소박한 즐거움이 그리웠을 수 있어요.|연인의 연락을 기다리는 꿈|자꾸 화면을 들여다본 장면에는 상대의 속마음보다 내가 듣고 싶었던 한마디가 더 선명하게 담겨 있어요.|어떤 말을 들으면 오래 기다린 마음이 풀릴까요?
전 연인|전남친 전여친 전남자친구 전여자친구 옛애인 첫사랑 헤어진|사람|전 연인과 웃으며 대화하는 꿈|다시 만난 장면에서 가장 좋았던 것이 익숙한 농담이라면 그때의 편안한 대화가 그리웠을 수 있어요.|전 연인에게 작별을 고하는 꿈|끝내 하지 못한 말을 꿈에서 건넸다면 지나간 장면에 내 방식으로 마침표를 찍어 보는 경험일 수 있어요.|그 시절의 나에게 지금 해 주고 싶은 말은 무엇인가요?
조상|조상님 할머니 할아버지 돌아가신 고인 선조|사람|돌아가신 어른이 음식을 차려 주는 꿈|익숙한 손맛이나 그릇이 떠올랐다면 한때 정성껏 보살핌을 받았던 기억을 잠시 다시 만난 셈이에요.|조상과 말없이 마주 앉는 꿈|대화 없이 곁에 머무는 장면은 보고 싶은 얼굴을 조금 더 오래 바라보고 싶은 마음과 닮았어요.|그분에게서 배운 것 중 지금도 내게 남은 습관이 있나요?
아기|아기꿈 아기가 애기 신생아 갓난아기 아기안는|사람|아기를 안아 재우는 꿈|조심스레 등을 토닥이는 손길에는 아직 서툴러도 오래 돌보고 싶은 일이 비쳐 보일 수 있어요.|아기가 처음 걷는 꿈|아슬아슬한 첫걸음에 저절로 박수가 나왔다면 작은 진전도 기쁘게 지켜보던 마음을 떠올려 보세요.|최근에 처음으로 혼자 해낸 일은 무엇인가요?
돈|현금 지폐 동전 돈을 돈다발 돈줍는 지갑|물건|길에서 동전을 줍는 꿈|작은 동전을 하나씩 주워 담는 장면은 바쁜 날에는 지나치기 쉬운 소소한 보람을 떠올리게 해요.|지갑 속 돈이 사라지는 꿈|빈 지갑을 거듭 확인했다면 시간이나 수고를 어디에 썼는지 잘 보이지 않아 아쉬웠던 날과 닮았어요.|최근 들인 수고를 어떤 방식으로 인정받고 싶나요?
자동차|차 운전 차가 승용차 차를 운전하는|물건|내가 직접 운전하는 꿈|어디서 방향을 틀었는지 떠올려 보세요. 내가 골라 가는 길에서 느낀 설렘이나 책임감이 단서가 돼요.|주차한 차를 찾지 못하는 꿈|비슷한 자리를 계속 맴돌았다면 잠시 멈춰 둔 일을 어디서부터 다시 시작할지 고민했던 순간과 닮았어요.|요즘 내 손으로 방향을 정하고 싶은 일은 무엇인가요?
신발|운동화 구두 슬리퍼 신발을 맨발|물건|새 신발을 신는 꿈|발에 꼭 맞았는지 뒤꿈치가 쓸렸는지에 따라 새로운 자리에 적응하는 기분을 떠올려 볼 수 있어요.|신발 한 짝을 잃어버리는 꿈|한쪽 발만 맨발인 채 서성였다면 출발하기 전에 꼭 챙기고 싶은 한 가지가 마음에 걸렸을 수 있어요.|한 가지만 더 준비하면 마음 놓일 일은 무엇인가요?
반지|금반지 결혼반지 반지를 커플링 보석반지|물건|반지를 선물 받는 꿈|손가락에 반지를 끼워 준 순간에는 누군가와 말로 나눈 약속을 눈에 보이게 남기고 싶은 마음이 담길 수 있어요.|반지가 손가락에서 빠지는 꿈|헐거워진 반지를 붙들고 있었다면 예전에 정한 약속이 지금의 나에게도 잘 맞는지 돌아볼 만해요.|지금 다시 정한다면 어떤 약속을 조금 바꾸고 싶나요?
휴대폰|핸드폰 휴대전화 스마트폰 폰 액정 전화기|물건|휴대폰 화면이 깨지는 꿈|갈라진 화면 너머로 읽으려던 문장이 있었다면 제대로 전달됐는지 마음 쓰이는 대화가 떠오를 수 있어요.|전화가 연결되지 않는 꿈|신호음만 오래 들리는 장면에는 지금 당장 누군가와 나누고 싶은 소식이 담겨 있을 수 있어요.|지금 전화가 연결된다면 누구에게 무슨 말을 하고 싶나요?
집|우리집 새집 이사 집에 집이 방 아파트|물건|집에서 낯선 방을 발견하는 꿈|매일 지나던 복도 끝에 새 방이 열렸다면 익숙한 생활 속에서 아직 써 보지 않은 내 모습을 상상해 보세요.|빈집에 이사하는 꿈|텅 빈 바닥을 보고 가장 먼저 놓고 싶었던 물건은 새로운 생활에서 내가 중요하게 여기는 것을 보여 줘요.|나만의 방을 꾸민다면 가장 먼저 무엇을 들일까요?
물|강물 바다 강 호수 파도 홍수 맑은물 물에|자연|맑은 물에 발을 담그는 꿈|발끝에서 느껴진 물의 온도는 새로운 경험에 한 발만 살짝 들여놓을 때의 호기심과 닮았어요.|큰 파도가 밀려오는 꿈|파도를 기다렸는지 피하고 싶었는지에 따라 한꺼번에 다가오는 변화에 대한 마음을 헤아려 볼 수 있어요.|요즘 내게 알맞은 변화의 속도는 어느 정도인가요?
불|화재 불길 불이 불나는 불타는 불끄는|자연|멀리서 불길을 바라보는 꿈|타오르는 불 앞에서 한참 눈을 떼지 못했다면 멀리서 지켜보기만 했던 열정이 떠오를 수 있어요.|불을 끄는 꿈|바삐 불씨를 찾아다닌 장면에는 작은 소란까지 내 손으로 정리해야 마음이 놓이는 모습이 비칠 수 있어요.|최근에 내가 유독 신경 써서 지켜 낸 것은 무엇인가요?
비|비오는 비가 소나기 폭우 빗물 우산|자연|우산 없이 비를 맞는 꿈|옷이 젖어도 시원했다면 한동안 단정하게 유지하려 애쓴 모습을 잠시 내려놓는 즐거움과 닮았어요.|누군가와 우산을 나눠 쓰는 꿈|어깨가 젖지 않게 우산을 기울이던 장면은 서로의 사정을 살피며 거리를 좁히는 순간을 떠올리게 해요.|최근 누군가가 내게 보여 준 작은 배려는 무엇인가요?
산|등산 산에 산을 산길 정상 산봉우리|자연|산 정상에 오르는 꿈|정상에서 무엇부터 내려다봤는지 떠올려 보세요. 긴 과정을 지나며 달라진 시야가 거기에 담겨 있을 수 있어요.|산길에서 방향을 잃는 꿈|갈림길마다 멈춰 섰다면 목적지보다 지금 걷는 방식에 더 많은 물음이 생긴 때와 닮았어요.|한참 걸어온 뒤에야 보이기 시작한 것은 무엇인가요?
꽃|꽃다발 꽃이 꽃밭 벚꽃 장미 꽃피는|자연|꽃봉오리가 활짝 피어나는 꿈|꽃잎이 열리는 짧은 순간을 지켜봤다면 오래 기다리던 변화의 첫 장면을 보고 싶은 마음일 수 있어요.|꽃다발을 건네는 꿈|어떤 꽃을 골라 누구에게 주었는지 떠올리면 말 대신 전하고 싶었던 감정에 가까워질 수 있어요.|지금 고마움을 전한다면 어떤 색의 꽃을 고를까요?
하늘|구름 무지개 밤하늘 별 달 해돋이|자연|구름이 걷힌 하늘을 보는 꿈|시야가 한순간 탁 트였다면 복잡한 이야기가 몇 마디로 정리됐을 때 느끼는 후련함을 떠올려 보세요.|밤하늘의 별을 세는 꿈|수많은 별 가운데 유독 눈에 들어온 하나가 있다면 여러 가능성 사이에서 조용히 품은 바람과 닮았어요.|누구에게도 말하지 않고 간직한 작은 소원이 있나요?
이 빠짐|이가 이빨 이빨빠지는 치아 앞니 어금니 빠지는|일상|앞니가 빠지는 꿈|다른 사람의 시선부터 살폈다면 사람들 앞에서 내 표정이나 말투가 어떻게 보였을지 신경 쓴 날과 닮았어요.|빠진 이를 손에 쥐는 꿈|손바닥 위의 이를 오래 들여다봤다면 익숙하던 것이 달라졌다는 사실을 천천히 실감하는 장면일 수 있어요.|요즘 남들 눈에 어떻게 보일지 마음 쓰이는 순간은 언제인가요?
떨어짐|떨어지는 떨어진 추락 낙하 절벽 높은곳|일상|높은 곳에서 떨어지는 꿈|발을 디딜 자리가 갑자기 사라진 장면은 당연하게 여기던 계획이 바뀌었을 때의 당혹감과 닮았어요.|떨어지다 사뿐히 착지하는 꿈|바닥에 닿은 순간의 안도감은 걱정했던 일을 막상 겪어 보니 해낼 만했던 기억을 떠올리게 해요.|예상과 달랐지만 무사히 마친 일이 있나요?
시험|시험보는 시험장 수능 면접 지각 시험치는|일상|시험 시간에 늦는 꿈|시계를 보며 뛰는 장면에는 남들이 정한 속도에 맞추느라 내 준비가 모자란 듯했던 기분이 담길 수 있어요.|시험 문제를 술술 푸는 꿈|다음 답이 자연스레 떠오르는 기분은 그동안 익힌 것을 마음껏 보여 주고 싶은 바람과 닮았어요.|점수와 관계없이 내가 늘었다고 느끼는 부분은 무엇인가요?
쫓김|쫓기는 쫒기는 도망 도망치는 추격 쫓아오는|일상|누군가에게 쫓겨 달아나는 꿈|뒤를 돌아볼 틈도 없이 달렸다면 하루가 끝나도 다음 할 일이 바짝 따라붙던 느낌을 떠올려 보세요.|쫓기다가 몸을 숨기는 꿈|숨을 고를 수 있는 곳을 찾았다면 아무도 나를 부르지 않는 짧은 쉼이 소중하게 느껴졌을 수 있어요.|하루 중 온전히 내 속도로 보낼 수 있는 시간은 언제인가요?
똥|대변 배변 똥을 똥싸는 화장실 변기|일상|화장실에서 시원하게 볼일을 보는 꿈|개운한 느낌이 오래 남았다면 마음에 쌓아 둔 이야기를 겨우 꺼낸 뒤의 후련함과 닮았어요.|옷에 똥이 묻는 꿈|얼룩을 가리느라 정신이 없었다면 예상 밖의 실수를 남들이 알아챌까 신경 쓰였던 순간이 떠오를 수 있어요.|지금은 웃을 수 있는 예전의 작은 실수가 있나요?
비행|나는꿈 날아가는 하늘을나는 날다 날아다니는 비행기|일상|두 팔을 펴고 하늘을 나는 꿈|지붕 위로 가볍게 떠오른 기분은 늘 지키던 순서에서 벗어나 내 방식대로 움직이고 싶은 마음과 닮았어요.|날아오르려 해도 발이 땅에 붙는 꿈|몇 번이나 발을 굴렀다면 시작하고 싶은 마음과 아직 남겨 둔 일이 서로 다른 방향으로 당기는 듯했을 수 있어요.|아무런 일정도 없는 하루가 주어진다면 어디로 가고 싶나요?
`.trim().split('\n').map(row=>row.split('|'))
const groups=Array.from(new Set(symbols.map(row=>row[2])))
if(arcana.length!==22||symbols.length!==30||groups.length!==5||symbols.some(r=>r.length!==8))throw Error('운세 사전 항목을 확인하세요.')

const dream = {
  form:`<label class="tool-label" for="dream-key">가장 기억나는 건 무엇인가요?</label>
    <input type="text" id="dream-key" autocomplete="off" maxlength="60" placeholder="예) 돼지꿈, 이가 빠지는 꿈" aria-describedby="dream-state">
    <div class="dream-scope" role="group" aria-label="꿈의 소재">${groups.map((g,i)=>`<button type="button" aria-pressed="${i===0}">${g}</button>`).join('')}</div>
    <div class="dream-bank" role="group" aria-label="꿈의 낱말">${symbols.map(([name,aliases,group],i)=>`<button type="button" aria-pressed="false" data-group="${group}" data-alias="${aliases}" data-index="${i}" ${group===groups[0]?'':'hidden'}>${name}</button>`).join('')}</div>
    <p role="status" id="dream-state">낱말을 직접 입력하거나 위에서 골라 보세요.</p>
    <template class="dream-pack">${symbols.map(([name,aliases,group,a,aa,b,bb,q])=>`<div><small>${group}의 꿈 · 두 장면</small><h2>${name} 꿈풀이</h2><div class="reading-grid">
      <section><h3>${a}</h3><p>${aa}</p></section>
      <section><h3>${b}</h3><p>${bb}</p></section></div>
      <h3>장면을 떠올리며</h3><p>${q}</p></div>`).join('')}</template>`,
  intro:`<h2>꿈해몽 사전에서 내 장면 찾기</h2>
    <p>눈을 뜨자마자 떠오른 대상을 한 가지 골라 보세요. 뱀이 허물을 벗는 꿈과 뱀에게 물린 꿈은 남는 감각이 무척 다르죠. 여기서는 30개 낱말에 두 장면씩, 모두 60가지 이야기를 준비했어요. 일어난 직후의 기분과 가까운 쪽을 읽어 보세요.</p>
    <h3>어떤 꿈을 찾을 수 있나요?</h3>
    <p>‘구렁이’로 검색하면 뱀, ‘전남친’으로 검색하면 전 연인을 찾아요. 여러 소재가 함께 나오면 검색 결과에서 하나를 고르거나 낱말을 따로 입력해 보세요.</p>
    ${groups.map(group=>`<details><summary>${group} · ${symbols.filter(r=>r[2]===group).map(r=>r[0]).join(', ')}</summary>${symbols.filter(r=>r[2]===group).map(([,,,a,aa])=>`<p><strong>${a}</strong><br>${aa}</p>`).join('')}</details>`).join('')}
    <h3>꿈을 기억하고 싶다면</h3><p>‘어디에서 무엇을 했다. 그때 어떤 기분이 들었다.’ 두 문장만 남겨 보세요. 같은 꿈을 다시 꾸면 달라진 부분부터 찾기 쉬워요. 이 사전은 꿈을 소재로 쓴 창작 해석이에요. 미래를 예측하거나 마음 상태를 진단하지 않아요.</p>`,
  css:`
.studio .dream-scope,.studio .dream-bank{display:grid;gap:6px}
.studio .dream-scope{grid-template-columns:repeat(5,1fr);margin:13px 0 12px;border-bottom:1px solid #eadfce;gap:0}
.studio .dream-bank{grid-template-columns:repeat(3,minmax(0,1fr))}
.studio .dream-scope button,.studio .dream-bank button{font-size:15px;font-weight:600;padding:9px 1px;min-height:43px;text-align:center}
.studio .dream-scope button{border-bottom:3px solid transparent;color:#716052}
.studio .dream-scope button[aria-pressed=true]{color:#a63421;border-color:#b8422a}
.studio .dream-bank button{border:1px solid #dfd3be;border-radius:9px;background:#fffdf7}
.studio .dream-bank button[aria-pressed=true]{color:white;background:#21594f;border-color:#21594f}
.studio .dream-bank button[aria-pressed=true]::before{content:'✓ ';font-size:13px}
.studio #dream-state{font-size:14px;color:#69584a;line-height:1.6;margin:10px 0 6px}
@media(hover:hover){.studio .dream-bank button:hover{border-color:#276959}}
`,
  init(form){
    const search=form.querySelector('#dream-key')
    const msg=form.querySelector('#dream-state')
    const tabs=Array.from(form.querySelectorAll('.dream-scope button'))
    const options=Array.from(form.querySelectorAll('.dream-bank button'))
    const clean=s=>s.normalize('NFC').replace(/\s/g,'').replace(/(?:꿈해몽|꿈풀이|해몽|꿈)$/,'')
    const rank=(query,item)=>{
      if(!query)return 0
      let rank=0
      for(const phrase of [item.textContent,...item.dataset.alias.split(' ')]){
        const w=clean(phrase)
        if(!w)continue
        if(query===w)return 100
        if(query.length>1&&w.startsWith(query))rank=Math.max(rank,2)
        if(query.includes(w)&&(w.length>1||query.startsWith(w)))rank=Math.max(rank,w.length*5+(query.startsWith(w)?1:0))
      }
      return rank
    }
    const display=(group='',selected=null)=>{
      const q=clean(search.value)
      const searching=search.value.trim()!==''
      const weights=options.map(b=>rank(q,b))
      const best=Math.max(...weights)
      if(searching&&best&&weights.filter(w=>w===best).length===1)selected=options[weights.indexOf(best)]
      for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.textContent===group))
      let matches=0
      options.forEach((button,i)=>{
        button.hidden=searching?!weights[i]:button.dataset.group!==group
        button.setAttribute('aria-pressed',String(selected===button))
        if(!button.hidden)matches++
      })
      msg.textContent=selected?'선택한 낱말은 ‘'+selected.textContent+'’예요. 두 장면을 함께 볼 수 있어요.':
        !matches?'아직 찾지 못한 꿈이에요. 다른 낱말을 쓰거나 위에서 분류를 골라 주세요.':
        searching?'가장 가까운 낱말 한 개를 골라 주세요.':'낱말을 직접 입력하거나 위에서 골라 보세요.'
    }
    const choose=(group,button)=>{
      search.value=''
      display(group,button)
      form.dispatchEvent(new Event('input',{bubbles:true}))
    }
    tabs.forEach(tab=>tab.addEventListener('click',()=>choose(tab.textContent)))
    options.forEach(button=>button.addEventListener('click',()=>choose(button.dataset.group,button)))
    const filter=()=>display(search.value.trim()?'':tabs[0].textContent)
    search.addEventListener('input',filter)
    form.addEventListener('reset',()=>queueMicrotask(filter))
    filter()
  },
  run({form}){
    const choice=form.querySelector('.dream-bank button[aria-pressed=true]')
    if(!choice)throw Error('꿈에서 본 낱말을 검색하거나 목록에서 하나를 골라 주세요.')
    return form.querySelector('.dream-pack').content.children[+choice.dataset.index].innerHTML
  }
}

module.exports = {tarot,dream}

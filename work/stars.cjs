// 기준 날짜는 고정된 서양 12궁 관례를 사용한다. https://www.astrology.com/zodiac-signs
// 모든 해석은 이 사이트에서 즐기는 창작 읽을거리다.
const periods = [
  ['물병자리', '1.20', '2.18'], ['물고기자리', '2.19', '3.20'],
  ['양자리', '3.21', '4.19'], ['황소자리', '4.20', '5.20'],
  ['쌍둥이자리', '5.21', '6.20'], ['게자리', '6.21', '7.22'],
  ['사자자리', '7.23', '8.22'], ['처녀자리', '8.23', '9.22'],
  ['천칭자리', '9.23', '10.22'], ['전갈자리', '10.23', '11.21'],
  ['사수자리', '11.22', '12.21'], ['염소자리', '12.22', '1.19']
];
module.exports = {
  star: {
    form: `<label for="skyFocus" class="tool-label">오늘 가장 궁금한 일</label>
      <select name="skyFocus" id="skyFocus"><option value="people">사람과 대화</option><option value="work">일과 공부</option><option value="rest">나만의 휴식</option></select>`,
    intro: `<h2>생일로 찾는 별자리 날짜표</h2>
      <p>별자리는 양력 생일의 월과 일로 정해요. 음력으로 입력했다면 해당 연도의 양력 생일로 바꾼 뒤 아래 표에서 찾아요. 1월 1일처럼 해를 넘기는 날짜는 마지막 줄의 염소자리에 해당해요.</p>
      <dl class="sky-dates">${periods.map(([s,a,b])=>`<div><dt>${s}</dt><dd>${a} ~ ${b}</dd></div>`).join('')}</dl>
      <details><summary>다른 곳에서 본 별자리와 달라요</summary><p>예를 들어 여기서는 3월 20일까지 물고기자리, 21일부터 양자리로 봐요. 경계일은 자료마다 조금씩 다를 수 있어요. 출생 시각에 따른 태양의 위치까지 계산하는 방식은 쓰지 않아요.</p></details>
      <details><summary>오늘의 이야기는 언제 바뀌나요?</summary><p>한국 날짜가 바뀐 뒤 다시 조회하면 실천할 일과 질문이 바뀌어요. 별자리마다 어울리는 풍경은 그대로 남아요. 같은 별자리라도 대화, 일과 공부, 휴식 중 무엇을 골랐는지에 따라 제안이 달라져요. 하루에 한 가지씩 시도해 볼 수 있도록 만든 창작 풀이예요.</p></details>`,
    css: `.sky-dates{margin:20px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:0 28px;font-size:15px;font-variant-numeric:tabular-nums}
      .sky-dates div{display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid #eadfce;gap:5px}
      .sky-dates dt{font-weight:700;color:#874431}.sky-dates dd{margin:0;color:#56493d}`,
    run({birth, data, day}) {
      // Date comparison is performed on the converted Gregorian day, including leap day.
      const when = iso(birth.serial);
      const md = Number(when.slice(5,7)) * 100 + Number(when.slice(8,10));
      const ends = [119,218,320,419,520,620,722,822,922,1022,1121,1221,1231];
      const s = ends.findIndex(end => md <= end) % 12;
      const [sign, image, line] = [
        ['염소자리','돌계단 위의 작은 쉼터','오른 계단을 한 번 돌아보세요. 잘 버텨 온 나에게 오늘 필요한 건 잠시 배낭을 내려놓을 자리일 수 있어요.'],
        ['물병자리','낡은 컵에 꽂은 들꽃','익숙한 것을 엉뚱하게 쓰는 데서 좋은 생각이 나올 수 있어요. 늘 쓰던 물건 하나에 다른 쓰임을 상상해 봐요.'],
        ['물고기자리','수면에 번지는 불빛','지금 마음에 가장 오래 남는 장면을 떠올려 보세요. 그 안에서 내가 아끼는 것이 또렷해질 수 있어요.'],
        ['양자리','문틈으로 비치는 아침빛','기대와 망설임이 함께 찾아올 때예요. 가볍게 해 보고 마음이 가는 쪽으로 한 걸음 더 나아가 봐요.'],
        ['황소자리','두 손에 감싼 찻잔','잠시 속도를 늦추면 평소에는 지나치던 즐거움이 보여요. 익숙한 향이나 손에 닿는 감촉부터 살펴봐요.'],
        ['쌍둥이자리','서로 다른 색의 책갈피','오래전에 읽었던 한 줄이 전혀 다른 대화와 만날 수 있어요. 최근에 들은 재미있는 이야기를 간직해 둬요.'],
        ['게자리','늦은 저녁의 창가','내가 편하게 숨 돌릴 수 있는 곳을 먼저 챙겨요. 그래야 반가운 사람을 초대할 여유도 생겨요.'],
        ['사자자리','객석까지 닿는 박수','오늘은 무대 뒤에서 애쓴 사람까지 눈에 들어오는 날이에요. 누가 어떤 수고를 했는지 가만히 떠올려 보세요.'],
        ['처녀자리','반듯하게 접은 지도','세세한 부분을 다듬기 전에 목적지를 한 번 더 짚어 봐요. 어디로 가려는지 분명하면 지름길도 찾기 쉬워요.'],
        ['천칭자리','두 의자 사이의 빈자리','누군가의 취향을 헤아릴 때 내 취향도 한 자리 남겨 둬요. 둘 다 만족하는 뜻밖의 선택지가 보일 수 있어요.'],
        ['전갈자리','우물 속에 뜬 달','한 가지 생각에 깊이 빠져들기 좋은 날이에요. 마음에 걸리는 일이 있다면 직접 확인한 사실부터 짚어 보세요.'],
        ['사수자리','한 정거장 너머의 풍경','호기심이 가는 방향에 작은 모험이 기다려요. 늘 가는 길에서도 낯선 간판 하나를 눈여겨봐요.']
      ][s];
      const topics = {
        people:['사람과 대화', [
          '안부를 물을 때 지난번에 들은 일 하나를 덧붙여 봐요. “그때 심은 화분은 잘 자라?”처럼 쉽게 답할 수 있는 질문이면 좋아요.',
          '오해가 생길 듯하면 내가 이해한 말을 한 번 되풀이해 보세요. 표현이 조금씩 달랐을 뿐인 부분도 보일 거예요.',
          '오늘 고마웠던 순간 한 가지를 구체적으로 말해 봐요. “먼저 자리를 맡아 줘서 편했어”처럼 작은 일도 좋아요.',
          '오늘은 내가 먼저 골라 봐요. 두 곳만 추려서 상대에게 어느 쪽이 편한지 물어보면 약속 잡기가 한결 가벼워져요.',
          '상대가 속상한 얘기를 꺼낸다면 같이 방법을 찾아볼지, 잠깐 들어주면 좋을지 먼저 물어보세요.',
          '친구가 추천해 준 노래를 들어 보고 마음에 든 대목을 알려 주세요. 어제 들은 추천이 오늘의 대화가 될 수 있어요.',
          '뜸했던 사람에게 같이 웃었던 기억 하나를 건네 봐요. 답장은 상대의 속도에 맡겨 두세요.',
          '말을 고르느라 대화가 잠깐 멈춰도 괜찮아요. 상대가 끝까지 이야기할 수 있게 한 호흡 더 기다려 봐요.'
        ]],
        work:['일과 공부', [
          '일을 멈출 때 다음에 시작할 동작을 하나만 적어 둬요. “사진 두 장 고르기”처럼 손이 바로 움직일 만큼 작게요.',
          '헷갈리는 대목을 처음 배우는 친구에게 설명하듯 세 문장으로 줄여 봐요. 어디에서 막히는지 알 수 있어요.',
          '처음부터 어려운 부분과 씨름하고 있다면 아는 부분부터 옮겨 적어 봐요. 빈칸이 작아질수록 질문하기도 쉬워져요.',
          '반복해서 찾아보는 정보 한 가지를 손 닿는 곳에 두세요. 그때그때 찾는 수고가 줄어들 거예요.',
          '지난번에 잘됐던 순서를 짧게 적어 두세요. 다음 작업의 첫 열 분을 아껴 줄 나만의 안내서가 돼요.',
          '수정하기 전에 오늘 끝낼 범위를 한 줄로 써 보세요. 내일 다듬을 일까지 오늘 끌어안지 않아도 돼요.',
          '방해받지 않을 짧은 시간을 정하고 한 가지만 만져 봐요. 십 분 뒤에 어디까지 왔는지 확인하면 충분해요.',
          '끝난 일 하나에 표시를 하고 전과 달라진 점을 찾아보세요. 별것 아닌 것 같던 변화도 쌓인 걸 보면 꽤 뿌듯해요.'
        ]],
        rest:['나만의 휴식', [
          '좋아하는 곡 한 곡이 끝날 때까지 다른 일을 잠시 내려놓아요. 늘 놓쳤던 악기 소리가 들릴지도 몰라요.',
          '오늘 찍은 사진 한 장에 제목을 붙여 보세요. 유난히 오래 눈이 가는 부분이 있다면 그걸 제목으로 삼아도 좋아요.',
          '자주 앉는 자리에서 시선을 조금 높여 보세요. 햇빛이 벽을 지나가는 모양을 잠시 따라가 보는 거예요.',
          '조용한 곳에 앉아 가장 가까운 소리와 가장 먼 소리를 하나씩 찾아보세요. 익숙한 공간이 다르게 들려요.',
          '따뜻한 음료를 한 잔 준비하고 첫 세 모금은 화면을 내려놓고 천천히 마셔 봐요.',
          '딱 한 칸만 비워 보세요. 탁자 위에 컵 하나 놓을 만큼의 여백이 생기면 거기서 멈춰도 좋아요.',
          '한때 즐겼던 취미의 첫 장면으로 돌아가 봐요. 색연필을 몇 개 고르거나 악보 한 장을 펼쳐 보는 것만으로 충분해요.',
          '다음 쉬는 날 가장 하고 싶은 일을 정해 봐요. 약속을 잡기 전에 그 시간부터 비워 두세요.'
        ]]
      };
      const key = data.get('skyFocus');
      if (!Object.hasOwn(topics,key)) throw Error('오늘 궁금한 일을 선택해 주세요.');
      const [focus,ideas] = topics[key];
      const moments = ['첫 길모퉁이를 돌 때','일과를 마치고 신발을 벗을 때','시계를 보며 약속을 기다릴 때','잠깐 바람을 쐴 때','첫 끼를 먹고 나서','문을 열고 밖으로 나설 때','좋아하는 노래를 들을 때'];
      const questions = ['오늘 한 번 더 하고 싶었던 일은 뭐였나요?', '누구의 말에 나도 모르게 웃었나요?', '아무도 재촉하지 않는다면 뭘 고르고 싶나요?', '어제보다 오늘 조금 덜 어려워진 일은 뭔가요?', '내일의 나에게 남기고 싶은 한마디는 뭔가요?', '작지만 꼭 지키고 싶은 습관이 있나요?', '아직 한 번도 해 보지 않은 일 중 무엇이 궁금한가요?', '오늘 내 선택을 내가 좋아했던 순간은 언제였나요?', '기다리던 소식이 온다면 누구에게 먼저 알려 주고 싶나요?'];
      const ix = day + 100000 + s * 13;
      const date = iso(day).split('-').map(Number);
      const headlines = {
        people:['기억해 둔 이야기로 안부를','다시 물어보면 풀리는 일','작은 고마움에 이름 붙이기','두 가지 선택지를 건네는 날','먼저 물어보는 다정함','한 곡에서 시작되는 대화','오래된 웃음 한 조각','말 사이의 짧은 쉼표'],
        work:['다음 시작을 위한 메모','세 문장으로 풀리는 실마리','빈칸을 줄이는 첫걸음','자주 찾는 것부터 가까이','잘된 일의 순서를 돌아봐요','오늘 몫만큼 마무리하는 날','십 분 동안 한 가지에만','끝낸 일에도 눈길을'],
        rest:['한 곡이 끝날 때까지','한 장의 사진에 붙이는 제목','조금 다른 높이에서','가까운 소리와 먼 소리','따뜻한 첫 세 모금','한 칸만 비워 두는 여유','오랜 취미와 다시 만나는 날','다음 휴일에 남겨 둘 시간']
      };
      const index=(ix*5+Math.floor(ix/8)*2)%ideas.length;
      return `<div class="tags"><span>${date[0]}년 ${date[1]}월 ${date[2]}일</span><span>${sign}</span><span>${focus}</span></div>
        <h2>${headlines[key][index]}</h2><p>${ideas[index]}</p>
        <div class="reading-grid"><section><h3>${image}</h3><p>${line}</p></section>
        <section><h3>${moments[ix%moments.length]}</h3><p>${questions[(ix*4)%questions.length]}</p></section></div>`;
    }
  },
  name: {
    form: `<label class="tool-label" for="hangul">풀이할 이름</label>
      <input type="text" id="hangul" name="hangul" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="예) 가온" aria-describedby="hangulHint" required>
      <p id="hangulHint" class="hangul-hint">한글 1~12자. 이름이나 별명을 띄어쓰기 없이 적어 주세요.</p>`,
    css: `.studio[data-tool=name] .hangul-hint{font-size:14px;color:#746456;margin:9px 0 0;line-height:1.65}
      .studio[data-tool=name] .sound-line{display:flex;flex-wrap:wrap;align-items:flex-end;gap:4px;margin:12px 0}
      .studio[data-tool=name] .sound-line i{display:block;width:clamp(12px,3vw,24px);height:14px;background:#be8869;border-radius:4px}
      .studio[data-tool=name] .sound-line i.stop{height:28px;background:#337064}`,
    intro: `<h2>한글 이름을 소리 내어 읽어 보면</h2>
      <p>‘가온’에서 첫소리 ㄱ은 이야기의 주인공을, 첫 모음 ㅏ는 풍경의 빛깔을 정해요. ‘가’는 받침 없이 열리고 ‘온’은 ㄴ으로 닫혀서 두 글자의 높이가 다르게 그려져요. 소리 내어 불러 보며 내 귀에는 어떤 느낌이 드는지 비교해 보세요.</p>
      <details><summary>성을 빼고 입력해도 되나요?</summary><p>평소 가장 자주 불리는 이름으로 시작해 보세요. 성을 붙이면 첫소리와 모음, 글자 수가 달라져서 다른 풍경을 만날 수도 있어요. 외자 이름과 한글 별명도 풀이할 수 있어요.</p></details>
      <details><summary>이름의 뜻이나 실제 발음을 알려 주나요?</summary><p>적힌 글자의 초성, 중성, 종성에 상상 속 풍경을 연결한 놀이예요. 연음 같은 발음 변화나 한자 뜻, 획수는 따로 계산하지 않아요. 이름으로 성격이나 운명을 판단할 수는 없어요.</p></details>`,
    run({data}) {
      const raw = data.get('hangul');
      if (typeof raw !== 'string' || !raw.trim()) throw Error('이름이나 별명을 적어 주세요.');
      const value = raw.trim().normalize('NFC');
      if (!/^[가-힣]{1,12}$/.test(value)) throw Error('완성된 한글 1~12자만 띄어쓰기 없이 입력해 주세요.');
      // Unicode Standard §3.12.2. No name is interpolated into the markup.
      const units = [...value].map(ch => {
        const x = ch.charCodeAt(0) - 0xAC00;
        return {
          lead:'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(x/588)],
          vowel:'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'[Math.floor(x/28)%21],
          closed:x%28 !== 0
        };
      });
      const {lead,vowel} = units[0];
      const [,object,story] = [
        ['ㄱㄲㅋ','나무 문','문고리를 돌리는 순간처럼 짧은 시작에 귀를 기울여 봐요. 오래 궁금했던 곳의 문을 처음 열어 보는 장면이에요.'],
        ['ㄴㄹ','실개천','구불구불한 길을 따라 흐르는 물을 떠올렸어요. 가만히 걷다 보면 생각지 못한 풍경과 만나는 길이에요.'],
        ['ㄷㄸㅌ','징검다리','첫 돌에 발을 놓으면 물 위에 둥근 파문이 퍼져요. 한 걸음씩 내 속도를 찾아가는 모습이 어울려요.'],
        ['ㅁㅂㅃㅍ','종이배','입술을 모았다가 살짝 떼는 순간, 손에 쥐고 있던 작은 배가 물살을 타고 나아가는 장면을 그렸어요.'],
        ['ㅅㅆ','솔숲','바늘처럼 가느다란 잎이 스치며 바스락거려요. 가까이 귀 기울여야 들리는 작은 이야기를 품은 숲이에요.'],
        ['ㅇ','호수','첫머리의 ㅇ은 모음에게 자리를 내어 줘요. 둥근 물 위에 하늘이 가득 내려앉은 풍경을 닮았어요.'],
        ['ㅈㅉㅊ','풍경종','처마 끝을 스친 바람이 맑은 소리를 남겨요. 지나치려던 걸음을 잠깐 멈추게 하는 작은 종이에요.'],
        ['ㅎ','민들레','첫 숨에 하얀 씨앗들이 가볍게 떠오르는 모습이 생각나요. 씨앗들은 저마다 다른 곳에 내려앉을 거예요.']
      ].find(([set])=>set.includes(lead));
      const [,light,palette] = [
        ['ㅏㅑㅘ','봄볕을 머금은','살구빛이 담장을 넘어오는 아침을 골랐어요.'],
        ['ㅐㅒㅔㅖㅙㅚㅞ','이슬이 맺힌','연둣빛 잎 끝에 맺힌 물방울을 떠올렸어요.'],
        ['ㅓㅕㅝ','노을에 잠긴','해 질 무렵 벽돌색 지붕이 짙어지는 시간을 골랐어요.'],
        ['ㅗㅛ','보름달 아래의','따뜻한 금빛 달이 언덕 위로 떠오르는 밤이에요.'],
        ['ㅜㅠㅟ','비가 그친 뒤의','씻긴 하늘이 맑은 쪽빛을 되찾는 오후예요.'],
        ['ㅡㅢㅣ','새벽 안개 속의','고운 은회색 안개 사이로 해가 얼굴을 내미는 순간이에요.']
      ].find(([set])=>set.includes(vowel));
      const n = units.length, stops = units.filter(u=>u.closed).length;
      const alternates = units.slice(1).filter((u,i)=>u.closed!==units[i].closed).length;
      const rhythm = n===1 ? '한 음절에 마음을 다 담는 짧은 인사 같아요.'
        : !stops ? '모든 글자가 모음으로 끝나요. 길게 그은 붓 자국처럼 이어지는 모양이에요.'
        : stops===n ? '한 글자마다 받침이 놓여 있어요. 나란히 줄을 선 돌담처럼 고른 모양이에요.'
        : alternates===n-1 ? '받침이 있는 글자와 없는 글자가 번갈아 나타나요. 발을 바꿔 가며 추는 두 박자 춤 같아요.'
        : units[n-1].closed ? '마지막에 받침이 놓여 그림을 마무리하듯 한 점을 찍어요.'
        : '마지막 글자가 모음으로 열려 다음 이야기를 위한 작은 여백을 남겨요.';
      const bars=units.map(u=>u.closed?'<i class="stop"></i>':'<i></i>').join('');
      return `<div class="tags"><span>${n}글자</span><span>받침 있는 글자 ${stops}개</span></div>
        <h2>${light} ${object}</h2><p>${story}</p>
        <div class="reading-grid"><section><h3>첫 글자의 빛깔</h3><p>첫소리 ${lead}에 어울리는 풍경은 ${object}. 첫 모음 ${vowel}에서 색을 가져왔어요. ${palette}</p></section>
        <section><h3>이름의 리듬</h3><div class="sound-line" aria-hidden="true">${bars}</div><p>${rhythm}</p><small>높은 막대는 받침이 있는 글자예요.</small></section></div>`;
    }
  }
};

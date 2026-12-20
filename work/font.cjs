const fs=require('fs'), read=f=>fs.readFileSync('work/'+f+'.js','utf8');
const all=new Function(['year','today','months','zodiac'].map(read).join('\n')+'\nreturn [...YEAR_READINGS,...TODAY_READINGS,...MONTH_READINGS.flat(),...ZODIACS]')()
console.log(all.map(x=>x.title+(x.animal||'')).join('')+'0123456789.띠별운세모아정미년붉은양의해신년운세오늘의운세달라지는하루내띠찾기자주묻는질문올해의한마디복福나의총운봄여름가을겨울관계연애재물직장일과공부인간생활습관희망월별행운색숫자특별흐름이야기날짜새롭게다시보기서비스소개개인정보안내입력과시간저장과공유웹사이트접속생일풀이기준이용방법즐겁게새를맞하는법')

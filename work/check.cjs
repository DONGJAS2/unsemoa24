const fs = require('node:fs'), assert=require('node:assert/strict')
const read = name=>fs.readFileSync('work/'+name+'.js','utf8')
const {birthDay,iso,monthTable}=new Function(read('calendar')+'\nreturn {birthDay,iso,monthTable}')()
for(const [y,m,d,l,s] of [[2025,1,1,0,'2025-01-29'],[2025,6,1,1,'2025-07-25'],[2027,1,1,0,'2027-02-07'],[2027,8,15,0,'2027-09-15'],[2026,1,1,0,'2026-02-17'],[2000,1,1,0,'2000-02-05'],[1900,1,1,0,'1900-01-31']]) assert.equal(iso(birthDay(y,m,d,l?'leap':'lunar').serial),s)
assert.equal(birthDay(2027,2,6,'solar').zodiac,6)
assert.equal(birthDay(2027,2,7,'solar').zodiac,7)
assert.equal(birthDay(2025,6,30,'leap'),null)
assert.equal(birthDay(2025,7,1,'leap'),null)
assert.equal(birthDay(1900,2,29,'solar'),null)
assert.equal(birthDay(2026,4,31,'solar'),null)
assert.ok(birthDay(2000,2,29,'solar'))
let prev, days=0
for(let y=1900;y<=2027;y++){
 for(const s of monthTable.get(y)) for(let d=1;d<=s.len;d++){
  const rec=birthDay(y,s.n,d,s.leap?'leap':'lunar')
  if(prev) assert.equal(rec.serial,prev+1)
  const [Y,M,D]=iso(rec.serial).split('-').map(Number)
  if(Y<=2027)assert.deepEqual(birthDay(Y,M,D,'solar'),rec)
  prev=rec.serial; days++
 }
}
console.log(days,'lunar dates checked, calendar tests passed')
const [zodiacs,annual,months,daily] = new Function(['zodiac','year','months','today'].map(read).join('\n')+'\nreturn [ZODIACS,YEAR_READINGS,MONTH_READINGS,TODAY_READINGS]')()
assert.equal(zodiacs.length,12)
assert.equal(new Set(zodiacs.map(z=>z.slug)).size,12)
assert.equal(months.length,12)
months.forEach(month=>assert.equal(month.length,8))
assert.equal(annual.length,24)
assert.equal(daily.length,48)
for (const [list,keys] of [[annual,'title summary love money work people habit'],[zodiacs,'animal slug title summary spring summer autumn winter tip'],[months.flat(),'title text'],[daily,'title text tip']]){
 for(const item of list) for(const k of keys.split(' '))assert.ok(typeof item[k]==='string'&&item[k].trim()&&!/[<>]/.test(item[k]))
 assert.equal(new Set(list.map(t=>t.title)).size,list.length)
}
console.log('Content checks passed.')

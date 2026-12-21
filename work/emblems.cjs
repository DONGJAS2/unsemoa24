// Small paper-cut illustrations. The marks use no IDs and can repeat on the same page.
const red='#d8482e', coral='#f48b68', ink='#463328', jade='#246461', pine='#174745', sage='#6f9d82', mint='#c2d9b9', gold='#dfa441', sun='#ffdb82', paper='#fff4d9', plum='#922d20'
const mark=body=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 112 112" fill="none" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
const path=(d,f='none',s='none',w=1.4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(d,s,w)=>path(d,'none',s,w)
const group=(t,...children)=>`<g transform="${t}">${children.join('')}</g>`
const around=(n,cb)=>Array.from({length:n},(_,i)=>group('rotate('+i*360/n+')',cb(i))).join('')
const sparkle=(x,y,r=1,f=gold)=>group(`translate(${x} ${y}) scale(${r})`,path('M0-8Q1-1 6 0Q1 1 0 8Q-1 1-6 0Q-1-1 0-8',f))
const sprig=(x,y,r=1,color=red)=>group(`translate(${x} ${y}) scale(${r})`,
  dot(0,0,7,color),
  around(5,()=>path('M-2 0Q-11-11-5-15Q-2-17 0-14Q4-17 7-13Q10-9 2 0',color,color===red?plum:gold,.75)+line('M0-2V-8',color===paper?coral:sun,1.2)+dot(0,-8,1.2,color===paper?red:paper)),
  dot(0,0,4,gold),dot(0,0,2,sun))
const cloud=(x,y,k=1,f=paper)=>group(`translate(${x} ${y}) scale(${k})`,
  path('M-23 0Q-19-3-13-3C-11-7-7-7-5-6C-1-14 8-10 9-6C17-7 18-1 14 1Q17 2 25 1C15 6 10 1 5 3C0 6-6 4-8 1Q-14-3-23 0Z',f,gold,1.3),
  line('M-8 1C-8-3-2-4-2-1C-2 2 3 1 4 0C6-3 3-6 0-5',gold,1.1))
const ripples=path('M11 81Q24 85 35 81Q52 76 63 82Q76 86 101 80Q91 87 70 89Q54 94 30 88Z',mint)+
 line('M15 84Q28 90 46 85T73 85Q84 88 99 83M28 92H42M65 92H82M45 96H62',jade,1.7)

const today=mark(
  dot(57,45,35,'#faeac1')+dot(57,45,29,red)+path('M28 45Q34 20 62 18Q35 14 28 45',coral)+
  cloud(30,34,.97)+cloud(86,50,.85)+
  path('M7 73Q25 67 42 48Q46 43 50 48Q57 55 64 63Q76 57 83 60Q93 66 106 72Z',sage)+
  path('M22 70L42 48Q46 43 50 48L61 59L49 53L48 58L43 52Z',mint)+
  path('M8 77Q17 61 29 62Q42 62 53 73Q65 67 75 56Q80 52 84 56Q92 66 105 77Z',jade)+
  path('M34 77Q47 62 63 71Q86 59 101 77Z',pine)+line('M20 70Q26 63 34 67M66 70L79 58M76 67L81 62',mint,1.5)+ripples+
  line('M53 78H65M48 82H61M53 86H65M57 90H61',gold,2.4)+sparkle(15,54,.65)+sparkle(93,26,.9))
const love=mark(
  path('M55 94C46 85 13 68 13 42C13 15 41 9 55 29C69 9 99 16 99 42C99 65 68 86 55 94Z',red,plum,1.7)+
  path('M18 49C10 23 41 8 54 34Q40 25 30 31Q19 37 18 49',coral)+
  line('M25 36C32 23 47 29 54 39Q70 12 88 33M31 67L55 87L66 78',sun,1.9)+
  path('M68 70Q94 79 101 53Q83 51 68 70M74 74Q96 67 101 88Q82 93 74 74M63 72Q59 91 39 85Q45 72 63 72',jade)+
  line('M41 84Q58 82 77 68L96 57M93 84L77 75',mint,1.4)+
  sprig(68,65,1.38,paper)+sprig(89,47,.53,coral)+dot(89,47,1.7,red)+sparkle(35,53,1.35,sun)+sparkle(45,43,.6,paper)+sparkle(61,13,.75)+sparkle(11,65,.55))
const money=mark(
  path('M33 39L22 19Q34 11 43 21Q55 2 68 20Q77 13 91 19L78 40Z',red,plum)+
  path('M43 20Q48 29 48 35L58 35L66 19Q53 7 43 20',coral)+
  path('M34 36Q19 47 14 67Q9 91 30 95Q52 99 81 95C111 92 97 55 78 36Z',red,plum,1.8)+
  path('M42 40Q22 74 41 95C9 94 11 71 21 57Q26 49 35 40Z',plum)+
  path('M71 40Q84 57 82 77C81 90 76 93 72 95C99 94 99 76 90 59L77 39Z','#b22e21')+
  line('M26 21Q35 16 43 24Q54 10 68 23Q78 17 86 21M26 85Q54 97 87 85',sun,2)+
  path('M32 32Q55 37 80 32L79 40Q56 44 33 40Z',sun,gold)+
  line('M55 38C24 13 24 55 55 38C92 14 86 56 55 38ZM56 38Q78 43 86 63',gold,3.9)+
  dot(56,37,5,jade)+path('M85 60L83 78L97 74L90 58Z',jade,pine)+dot(87,59,4,sun)+
  dot(53,67,19,plum)+dot(53,65,18,sun)+dot(53,65,14,gold)+dot(53,65,12,sun)+path('M48 60H58V70H48Z',plum,gold,2)+
  sparkle(15,42,1)+sparkle(96,32,.85)+dot(97,44,2,gold))
const duck=(body,wing,crest)=>path('M51 43L57 46L49 49Z',gold)+
 path('M47 55C57 36 40 26 22 32L29 36Q23 36 21 39L29 41Q26 54 17 54L7 50Q9 78 32 79C54 82 59 68 47 55Z',body,pine,1.45)+
 path('M24 33Q44 27 50 42L34 39L27 43L30 36Z',crest)+
 path('M49 43Q43 34 31 42Q35 47 40 48Q45 54 50 59Q45 50 49 43',paper)+dot(41,42,2,ink)+
 path('M14 54Q21 61 30 59C46 55 49 73 35 73Q20 73 14 54Z',wing)+
 line('M23 63Q27 69 37 68M31 63L38 64',sun,1.6)
const match=mark(
  dot(56,51,38,'#f8eac8')+ripples+duck(red,jade,pine)+group('translate(112 0) scale(-1 1)',duck(jade,red,pine))+
  path('M56 33C27 14 52 6 56 18C62 5 84 15 56 33',red)+sparkle(37,21,.83)+sparkle(75,21,.83)+sparkle(56,41,.47))
const saju=mark(
  dot(56,56,47,gold)+dot(56,56,45,paper)+
  group('translate(56 56)',around(8,i=>[0,1,2].map(j=>line(i&(1<<j)?'M-8 -'+(34+j*4)+'h6m4 0h6':'M-8 -'+(34+j*4)+'h16',pine,2.45)).join('')+dot(15,-36,1.7,gold)))+
  dot(56,56,31,gold)+dot(56,56,29,paper)+dot(56,56,27,jade)+
  group('rotate(23 56 56)',path('M29 56A27 27 0 0 1 83 56A13.5 13.5 0 0 0 56 56A13.5 13.5 0 0 1 29 56',red))+
  sparkle(15,20,1)+sparkle(98,91,1)+sparkle(15,90,.6)+sparkle(94,16,.6))
const card=c=>`<rect x="32" y="18" width="48" height="75" rx="5" fill="${c}" stroke="${ink}" stroke-width="1.5"/>`+
  line('M41 22H71Q71 27 76 27V84Q71 84 71 89H41Q41 84 36 84V27Q41 27 41 22Z',sun)+
  dot(41,31,1.7,sun)+dot(71,31,1.7,sun)+dot(41,80,1.7,sun)+dot(71,80,1.7,sun)
const tarot=mark(
  group('rotate(-25 56 87)',card(red),sparkle(44,49,1,sun))+
  group('rotate(25 56 87)',card(jade),sparkle(68,49,1,sun))+
  group('translate(0 -4)',card(pine),dot(56,53,15,gold),dot(56,53,14,pine),
  group('translate(56 53)',around(8,i=>path('M0 0L-3-6L0-'+(i%2?11:21)+'L3-6Z',i%2?gold:sun))),
  dot(56,53,5,red),dot(56,53,2,sun),path('M49 76Q56 83 63 76Q56 90 49 76',sun))+
  sparkle(14,20,1.1)+sparkle(97,19,.72)+sparkle(91,91,.8))
const dream=mark(
  path('M64 11A41 41 0 1 0 98 62C80 72 57 64 52 48C45 30 54 17 64 11',sun,gold,1.55)+
  path('M60 13C34 17 18 43 29 66Q12 34 44 16Z',paper)+
  path('M47 24C27 70 78 88 95 65C72 76 39 61 47 24Z',gold)+
  sparkles()+cloud(80,54,.85)+cloud(25,64,.8)+
  path('M22 91C15 79 24 72 34 75Q39 55 54 69Q71 57 79 73Q95 66 98 83Q105 95 84 95H35Z',jade,pine)+
  line('M13 93H52Q62 93 57 85Q54 81 50 85M32 81Q42 78 46 85M64 87C61 78 77 76 74 85Q74 90 85 88H102M54 75Q65 65 71 75',mint,2)+
  line('M30 98H58M74 99H91',gold,1.8))
function sparkles(){return sparkle(72,30,1.7)+sparkle(94,32,.64)+sparkle(57,45,.55)+dot(80,15,2,gold)+dot(15,29,1.8,gold)}
const star=mark(
  path('M48 82L6 46Q18 14 54 13Q91 12 106 46L64 83Z',pine,pine,1.8)+
  path('M55 82L19 26L34 18ZM56 82L55 14Q66 14 76 18ZM56 82L93 27L105 46Z',jade)+
  line('M10 44Q55-11 102 44M10 49Q55-7 102 49',gold,1.6)+
  path('M51 85L29 66Q56 51 83 66L61 85Z',paper)+
  line('M55 86L28 65M56 86L41 62M56 86V59M56 86L71 62M57 86L85 65',gold,2.2)+
  line('M9 48L60 91M103 48L52 91',ink,4)+dot(56,86,3,sun)+
  line('M56 89Q52 102 67 96',red,2.7)+path('M65 96Q73 86 83 90L84 101L66 98',red)+dot(68,96,3,gold)+
  line('M25 46L40 36L56 49L75 30L82 47L56 49',sun,1.65)+
  [[25,46],[40,36],[56,49],[75,30],[82,47]].map(([x,y],i)=>dot(x,y,2.5,paper)+sparkle(x,y,i===2?1.34:.86,sun)).join('')+
  sparkle(13,23,.8)+sparkle(98,18,.94)+dot(64,28,1.5,paper))
const name=mark(
  dot(56,57,39,'#f5e4bd')+
  path('M57 25C11 21 7 67 27 82C55 108 106 79 94 48Q97 70 77 80Q94 67 86 49C87 95 24 91 30 52Q31 32 57 25',jade)+
  line('M45 24Q11 31 17 62M65 92Q83 90 93 73',sage,1.6)+
  path('M20 96Q27 90 30 79Q30 70 42 62L55 73Q51 90 20 96Z',ink)+
  path('M23 94Q37 81 34 75Q42 70 45 76Q38 89 23 94',pine)+
  path('M33 72Q35 66 43 61L57 72L49 81Q39 84 41 75L37 76Z',paper)+
  group('translate(49 69) rotate(41)',path('M-9 0L-6-68Q0-71 6-68L9 0Z',gold,ink,1.5),
    line('M-3-20V-55',sun,2),path('M-8-18H8L9 0H-9Z',pine),line('M-8-4H8M-8-14H8',gold,2),
    path('M-6-68H6V-58H-6Z',red),line('M0-69Q6-81 0-81Q-6-81 0-69',plum,2.4))+
  sprig(32,36,.89)+sprig(16,47,.5,coral)+sparkle(49,17,.9)+sparkle(92,76,.7)+dot(48,92,2,pine)+dot(20,79,2,ink))
const year=mark(
  path('M16 30Q16 23 23 23H89Q96 23 96 30V85Q96 93 89 93H23Q16 93 16 85Z',jade,pine,2)+
  path('M16 29H96V74Q96 88 73 88H16Z',paper,ink,1.7)+
  path('M16 43V29Q16 21 24 21H88Q96 21 96 29V43Z',red,plum,1.6)+
  line('M20 39H92',sun,1.6)+
  [34,56,78].map(x=>dot(x,30,5,plum)+line('M'+x+' 29V14',ink,6)+line('M'+(x-1)+' 27V15',sun,2.4)).join('')+
  [28,41,54].map(x=>[54,66,78].map(y=>dot(x,y,3.5,y===78?gold:jade)).join('')).join('')+
  path('M73 88Q78 83 77 75Q88 76 96 71Q97 84 73 88Z',sun,gold)+
  sprig(76,59,.95)+sparkle(10,16,.7)+sparkle(103,58,.95)+dot(102,46,1.7,gold))
module.exports={today,love,money,match,saju,tarot,dream,star,name,year}

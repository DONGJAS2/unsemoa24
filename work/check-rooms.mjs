import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import handler from '../worker.mjs';
import items from './catalogue.cjs';
const env={ASSETS:{async fetch(request){
 const path=new URL(request.url).pathname;
 const file=path==='/'?'index.html':path.slice(1)+(path.includes('.')?'':'.html');
 const bytes=read('public/'+file);
 return new Response(request.method==='HEAD'?null:bytes);
}}};
const get=(url,method='GET')=>handler.fetch(new Request(url,{method}),env);
const main='https://unsemoa24.com/';
const home=await (await get(main)).text();
const visit=await (await get(main+'visit')).text();
const data=new Function(read('work/calendar.js','utf8')+'\nreturn {birthDay,iso,monthTable}')();
const config=read('wrangler.toml','utf8');
const titles=new Set();
assert.equal(items.length,10);
for(const {key,run,init} of items){
 const url='https://'+key+'.unsemoa24.com/';
 const file='service-'+key;
 assert.ok(config.includes('pattern = "'+key+'.unsemoa24.com"'));
 assert.ok(home.includes('href="'+url+'"'));
 assert.ok(visit.includes('"'+url+'"'));
 const page=await (await get(url)).text();
 assert.ok(page.includes('rel="canonical" href="'+url+'"'));
 assert.ok(page.includes('id="toolForm"')&&page.includes('guide-method')&&page.includes('창작'));
 assert.ok(page.includes('src="./'+file+'.js"'));
 assert.ok(!page.includes('noindex'));
 assert.ok(page.includes('adsbygoogle.js'));
 assert.ok((await (await get(url+'robots.txt')).text()).includes(url+'sitemap.xml'));
 assert.ok((await (await get(url+'sitemap.xml')).text()).includes('<loc>'+url+'</loc>'));
 assert.equal((await get(url,'HEAD')).status,200);
 assert.equal((await get(url,'POST')).status,405);
 assert.equal((await get(url+'privacy')).headers.get('Location'),main+'privacy');
 assert.equal((await get(main+file)).headers.get('Location'),url);
 titles.add(page.match(/<title>(.+?)<\/title>/)[1]);
 const preview=read('_site/'+file+'.html','utf8');
 assert.ok(preview.includes('noindex')&&!preview.includes('adsbygoogle.js')&&!preview.includes('googletagmanager'));
 const js=await (await get(url+file+'.js')).text();
 new Function(js);
 assert.ok(!/(localStorage|sessionStorage|\.sendBeacon\(|\bfetch\(|XMLHttpRequest)/.test(js));
 if(!init){
   const service=new Function(read('work/calendar.js','utf8')+'\n'+read('work/today.js','utf8')+'\n'+read('work/zodiac.js','utf8')+'\n'+read('work/months.js','utf8')+'\nreturn {'+run.toString()+'}')();
   const inputs=new FormData();
   inputs.set('hangul','소나무');inputs.set('skyFocus','people');
   for(const select of page.split('id="toolForm"').at(-1).split('</form>')[0].matchAll(/<select[^>]*name="(\w+)"[^>]*>\s*<option value="([^"]+)"/g))inputs.set(select[1],select[2]);
   const result=service.run({birth:data.birthDay(1998,8,29,'solar'),second:data.birthDay(1999,1,13,'solar'),form:{elements:{moment:{selectedIndex:1}}},data:inputs,day:20808,hour:2,seed:7,pick:a=>a[0]});
   assert.ok(typeof result==='string'&&result.length>100&&!/undefined|NaN/.test(result),key);
 }
}
assert.equal(titles.size,10);
assert.ok((await (await get(main+'today')).text()).includes('id="reader"'));
const guideKeys=['guide',...(await import('./guides.cjs')).default.pages.map(x=>x[0])];
const sitemap=await (await get(main+'sitemap.xml')).text();
const reflectionKeys=['reflection',...(await import('./reflections.cjs')).default.map(x=>x.key)];
assert.equal(reflectionKeys.length,61);
assert.equal(sitemap.split('<loc>').length,18+guideKeys.length+reflectionKeys.length);
assert.ok(sitemap.includes('<loc>'+main+'en/</loc>'));
for(const key of [...guideKeys,...reflectionKeys]){
 const url=main+key;
 const page=await (await get(url)).text();
 assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
 assert.ok(page.includes('rel="canonical" href="'+url+'"')&&page.includes('<h1>'));
 assert.ok(visit.includes('"'+url+'"'));
 assert.equal((await get('https://tarot.unsemoa24.com/'+key)).headers.get('Location'),url);
 const preview=read('_site/'+key+'.html','utf8');
 assert.ok(preview.includes('noindex')&&!preview.includes('adsbygoogle.js'));
}
assert.ok(home.includes('href="./guide"'));
assert.ok(home.includes('href="./guide-method"')&&home.includes('창작 풀이'));
assert.ok(home.includes('href="./reflection"'));
assert.ok(read('public/reflection.js','utf8').includes('reflectionSave'));
console.log('Validated 10 service hosts, existing sitemap, privacy markers and service scripts.');

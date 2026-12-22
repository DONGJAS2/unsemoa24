// Each public origin gets exactly one landing page and one sitemap.
// The main site keeps all previously published paths, including /today.
const domain='unsemoa24.com';
const services=['today','love','money','match','saju','tarot','dream','star','name','year'];
const origins=new Map(services.map(key=>[key+'.'+domain,key]));
function textResponse(request,body,type) {
  return new Response(request.method==='HEAD'?null:body,{headers:{'Content-Type':type+'; charset=utf-8','Cache-Control':'public, max-age=300'}});
}
export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    if(request.method!=='GET'&&request.method!=='HEAD')return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
    const key=origins.get(url.hostname);
    const path=url.pathname;
    const servicePath=path.match(/^\/service-([a-z]+)(?:\.html|\/)?$/);
    if(servicePath&&services.includes(servicePath[1]))return Response.redirect('https://'+servicePath[1]+'.'+domain+'/',301);
    if(!key)return env.ASSETS.fetch(request);
    const home='https://'+key+'.'+domain+'/';
    if(path==='/'){
      // Don't forward search parameters to the static lookup.
      url.pathname='/service-'+key;
      url.search='';
      return env.ASSETS.fetch(new Request(url,request));
    }
    if(path==='/sitemap.xml')return textResponse(request,'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+home+'</loc></url></urlset>\n','application/xml');
    if(path==='/robots.txt')return textResponse(request,'User-agent: *\nAllow: /\nSitemap: '+home+'sitemap.xml\n','text/plain');
    if(/^\/index(?:\.html|\/)?$/.test(path))return Response.redirect(home,301);
    if(/^\/(guide(?:-[a-z]+)?|reflection(?:-[a-z-]+)?|about|privacy|today|rat|ox|tiger|rabbit|dragon|snake|horse|sheep|monkey|rooster|dog|pig)(\.html|\/)?$/.test(path)){
      return Response.redirect('https://'+domain+path,301);
    }
    return env.ASSETS.fetch(request);
  }
};

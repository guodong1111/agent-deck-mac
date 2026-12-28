(function(root){
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function pick(o,lang){return o[lang]!=null?o[lang]:o["zh-Hant"]}
function html(data,lang){
 var ui=pick(data.ui,lang);var toc="",body="";
 data.sections.forEach(function(s,i){
  toc+='<a href="#'+esc(s.id)+'">'+(i+1)+". "+esc(pick(s.title,lang))+"</a>";
  body+='<section id="'+esc(s.id)+'"><h2>'+(i+1)+". "+esc(pick(s.title,lang))+'</h2><ol class="steps">';
  s.steps.forEach(function(st){body+="<li><b>"+esc(pick(st.t,lang))+"</b>"+esc(pick(st.d,lang))+(st.links||[]).map(function(l){return ' <a href="'+esc(l.url)+'">'+esc(l.name)+"</a>"}).join(" ·")+"</li>"});
  body+="</ol></section>";
 });
 return {head:'<h1 style="margin:40px 0 8px;font-size:clamp(28px,4.4vw,42px);letter-spacing:-.02em">'+esc(ui.title)+'</h1><p class="sub">'+esc(ui.sub)+"</p>",toc:'<div class="toc">'+toc+"</div>",body:body,back:ui.back};
}
if(typeof module!=="undefined")module.exports={html:html};else root.TutorialRender={html:html};
})(typeof window!=="undefined"?window:this);

(function(){
var root=document.documentElement;root.classList.add("js");
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
// remember a language the visitor picked by hand (used by the redirect on the root pages)
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-lang]");if(a)put("ad-lang",a.getAttribute("data-lang"))});
var th=get("ad-theme");if(th)root.setAttribute("data-theme",th);
var tb=document.getElementById("theme");
if(tb){tb.hidden=false;tb.addEventListener("click",function(){var cur=root.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");var nx=cur=="dark"?"light":"dark";root.setAttribute("data-theme",nx);put("ad-theme",nx)})}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll(".reveal").forEach(function(e){io.observe(e)})}else{document.querySelectorAll(".reveal").forEach(function(e){e.classList.add("in")})}
})();

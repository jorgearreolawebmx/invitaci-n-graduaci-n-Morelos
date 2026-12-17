(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var a=$("audio"),mb=$("music"),v=$("bgv"),intro=$("intro");

/* Aparece al bajar y vuelve a aparecer al subir */
var els=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var el=e.target;
    if(e.isIntersecting){var sib=Array.prototype.indexOf.call(el.parentNode.children,el);
      el.style.transitionDelay=Math.min(sib,5)*.08+"s";el.classList.add("in")}
    else{el.style.transitionDelay="0s";el.classList.remove("in")}})},{threshold:.18,rootMargin:"0px 0px -6% 0px"});
  els.forEach(function(el){io.observe(el)});
}else{els.forEach(function(el){el.classList.add("in")})}

/* Música */
function state(on){mb.setAttribute("aria-pressed",on);mb.setAttribute("aria-label",on?"Pausar música":"Reproducir música")}
function play(){var p=a.play();return p&&p.then?p.then(function(){state(true);return true}).catch(function(){state(false);return false}):Promise.resolve(false)}
mb.addEventListener("click",function(){if(a.paused){play()}else{a.pause();state(false)}});
a.addEventListener("pause",function(){state(false)});a.addEventListener("play",function(){state(true)});

/* Apertura: el navegador exige un toque para permitir el audio */
function enter(){intro.classList.add("out");document.body.classList.remove("locked");
  var pv=v.play();if(pv&&pv.catch)pv.catch(function(){})}
$("open").addEventListener("click",function(){play();enter()});
v.play&&v.play().catch(function(){});
play().then(function(ok){if(ok)enter()});

/* Cuenta regresiva: 17 jul 2027, 10:00 (hora centro de México, UTC-6) */
var target=new Date("2027-07-17T10:00:00-06:00").getTime();
var f={d:$("cd-d"),h:$("cd-h"),m:$("cd-m"),s:$("cd-s")},prev={};
function p(n,l){return String(n).padStart(l,"0")}
function set(k,x){if(prev[k]!==x){f[k].textContent=x;prev[k]=x;if(!reduce){f[k].classList.remove("tick");void f[k].offsetWidth;f[k].classList.add("tick")}}}
function tick(){
  var t=Math.max(0,target-Date.now()),s=Math.floor(t/1000);
  set("d",p(Math.floor(s/86400),3));set("h",p(Math.floor(s%86400/3600),2));
  set("m",p(Math.floor(s%3600/60),2));set("s",p(s%60,2));
  if(t===0){$("cd").hidden=true;$("cd-done").hidden=false}
}
tick();setInterval(tick,1000);

})();

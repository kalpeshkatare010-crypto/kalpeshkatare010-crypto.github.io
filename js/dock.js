(function(){
var B=document.body,pg=B.getAttribute('data-page')||'';
var I={
home:'<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
work:'<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17"/>',
about:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5"/>',
mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
more:'<path class="t" d="M5 7h14"/><path class="m" d="M5 12h14"/><path class="b" d="M5 17h14"/>'
};
var T=[['index.html','Home','home'],['projects.html','Work','work'],['about.html','About','about'],['contact.html','Contact','mail']];
var act={'Home':0,'Work':1,'About':2,'Contact':3};
var a=act[pg];if(a==null&&/^project-/.test(location.pathname.split('/').pop()))a=1;
var n=document.createElement('nav');n.className='dock';n.setAttribute('aria-label','Quick navigation');
var h='<span class="pl2"></span>';
T.forEach(function(t,i){h+='<a href="'+t[0]+'" data-to="'+t[1]+'" aria-label="'+t[1]+'"'+(i===a?' class="on" aria-current="page"':'')+'><svg viewBox="0 0 24 24">'+I[t[2]]+'</svg></a>'});
h+='<button type="button" class="mx" aria-label="More"><svg viewBox="0 0 24 24">'+I.more+'</svg></button>';
n.innerHTML=h;B.appendChild(n);
var p=n.querySelector('.pl2');
function mv(i){if(i==null)return;p.style.transform='translateX('+(i*60)+'px)';p.classList.add('v')}
mv(a);
n.querySelectorAll('a').forEach(function(x,i){x.addEventListener('click',function(){n.querySelectorAll('a').forEach(function(y){y.classList.remove('on')});x.classList.add('on');mv(i)})});
n.querySelector('.mx').addEventListener('click',function(){B.classList.toggle('menu-open')});
setTimeout(function(){n.classList.add('in')},900);

if(pg!=='Home')return;
var k='kk-new-nexus2';try{if(localStorage.getItem(k))return}catch(e){}
var c=document.createElement('a');c.className='nw';c.href='project-polycomm.html';c.setAttribute('data-to','Polycomm');
c.innerHTML='<button type="button" class="x" aria-label="Dismiss">&times;</button><span class="bd">New</span><b>Polymer Nexus · Issue 02</b><small>The weekly polymer newsletter is out</small>';
B.appendChild(c);
function hide(){c.classList.remove('in');try{localStorage.setItem(k,'1')}catch(e){}}
c.querySelector('.x').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();hide()});
c.addEventListener('click',function(){try{localStorage.setItem(k,'1')}catch(e){}});
setTimeout(function(){c.classList.add('in')},2200);
var sh=false;addEventListener('scroll',function(){if(!sh&&scrollY>window.innerHeight*.6){sh=true;c.classList.remove('in')}},{passive:true});
})();

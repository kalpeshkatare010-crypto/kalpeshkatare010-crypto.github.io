(function(){
var B=document.body,pg=B.getAttribute('data-page')||'';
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

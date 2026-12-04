/* Easter egg: tap the © in the logo 5 times (or type "pixel") → the site goes 8-bit for a few seconds. */
(function(){
  var D=document, H=D.documentElement, busy=false, on=false, taps=[], typed='';
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PX=6; // pixel size

  function setup(){
    if(D.getElementById('pxf')) return;
    var svg='<svg id="pxf" width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="pxl" x="0" y="0" width="100%" height="100%">'+
      '<feFlood x="'+(PX/2-1)+'" y="'+(PX/2-1)+'" height="2" width="2"/><feComposite width="'+PX+'" height="'+PX+'"/>'+
      '<feTile result="t"/><feComposite in="SourceGraphic" in2="t" operator="in"/><feMorphology operator="dilate" radius="'+(PX/2)+'"/></filter></svg>';
    D.body.insertAdjacentHTML('beforeend',svg);
    var l=D.createElement('link'); l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap'; D.head.appendChild(l);
    var st=D.createElement('style'); st.textContent=
      'html.px main,html.px footer{filter:url(#pxl)}'+
      'html.px body,html.px body *{font-family:"Press Start 2P",monospace!important;letter-spacing:0!important}'+
      'html.px h1,html.px h2,html.px .bh{font-size:.62em}'+
      'html.px img{image-rendering:pixelated}'+
      '#pxc{position:fixed;inset:0;z-index:10000;pointer-events:none;image-rendering:pixelated}'+
      '#pxa{position:fixed;right:18px;bottom:18px;z-index:10001;display:flex;align-items:flex-end;gap:10px;transform:translateY(140%);transition:transform .5s steps(6);cursor:pointer}'+
      '#pxa.in{transform:none}'+
      '#pxa img{width:96px;height:96px;image-rendering:pixelated;border:4px solid #0c0c12;background:#334BD3;box-shadow:6px 6px 0 #0c0c12}'+
      '#pxa .b{font:10px/1.7 "Press Start 2P",monospace;background:#fff;color:#0c0c12;border:4px solid #0c0c12;padding:10px 12px;margin-bottom:56px;box-shadow:4px 4px 0 #0c0c12;max-width:190px}'+
      '#pxa .b small{display:block;color:#334BD3;margin-top:6px;font-size:8px}';
    D.head.appendChild(st);
  }

  function beep(up){
    try{
      var A=window.AudioContext||window.webkitAudioContext; if(!A) return;
      var c=new A(), notes=up?[523,659,784,1047]:[784,659,523,392];
      notes.forEach(function(f,i){
        var o=c.createOscillator(), g=c.createGain(); o.type='square'; o.frequency.value=f;
        g.gain.setValueAtTime(.06,c.currentTime+i*.09); g.gain.exponentialRampToValueAtTime(.001,c.currentTime+i*.09+.085);
        o.connect(g); g.connect(c.destination); o.start(c.currentTime+i*.09); o.stop(c.currentTime+i*.09+.09);
      });
      setTimeout(function(){c.close()},800);
    }catch(e){}
  }

  // pixel dissolve: blocks cover the screen, swap mode, blocks clear
  function dissolve(mid,done){
    if(reduce){mid();done&&done();return}
    var cv=D.createElement('canvas'); cv.id='pxc'; var s=28;
    var w=Math.ceil(innerWidth/s), h=Math.ceil(innerHeight/s);
    cv.width=w; cv.height=h; cv.style.width='100%'; cv.style.height='100%'; D.body.appendChild(cv);
    var x=cv.getContext('2d'), cells=[], i;
    for(i=0;i<w*h;i++) cells.push(i);
    for(i=cells.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=cells[i];cells[i]=cells[j];cells[j]=t}
    var cols=['#334BD3','#1F8FFF','#1c1d20','#141517'], n=0, per=Math.ceil(cells.length/14), phase=0;
    (function step(){
      for(var k=0;k<per&&n<cells.length;k++,n++){
        var c=cells[n], cx=c%w, cy=c/w|0;
        if(phase===0){x.fillStyle=cols[(Math.random()*4)|0]; x.fillRect(cx,cy,1,1)} else x.clearRect(cx,cy,1,1);
      }
      if(n<cells.length) return requestAnimationFrame(step);
      if(phase===0){phase=1;n=0;mid();for(i=cells.length-1;i>0;i--){var j2=Math.random()*(i+1)|0,t2=cells[i];cells[i]=cells[j2];cells[j2]=t2}setTimeout(function(){requestAnimationFrame(step)},120)}
      else {cv.remove();done&&done()}
    })();
  }

  var timer;
  function enter(){
    if(busy||on) return; busy=true; setup(); beep(true);
    dissolve(function(){H.classList.add('px')},function(){
      on=true; busy=false;
      var a=D.getElementById('pxa');
      if(!a){a=D.createElement('div'); a.id='pxa'; a.setAttribute('role','button'); a.setAttribute('aria-label','Exit pixel mode');
        a.innerHTML='<div class="b">PIXEL MODE UNLOCKED! 👾<small>tap me to exit</small></div><img src="img/pixel-avatar.png" alt="">';
        a.addEventListener('click',exit); D.body.appendChild(a)}
      requestAnimationFrame(function(){a.classList.add('in')});
      timer=setTimeout(exit,9000);
    });
  }
  function exit(){
    if(!on||busy) return; busy=true; clearTimeout(timer); beep(false);
    var a=D.getElementById('pxa'); if(a) a.classList.remove('in');
    dissolve(function(){H.classList.remove('px')},function(){on=false;busy=false});
  }

  // trigger 1: tap the © five times within 2.5s
  D.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('.logo .c'); if(!c) return;
    e.preventDefault(); e.stopPropagation();
    var t=Date.now(); taps=taps.filter(function(x){return t-x<2500}); taps.push(t);
    c.style.transform='rotate('+(taps.length*72)+'deg)';
    if(taps.length>=5){taps=[]; c.style.transform=''; on?exit():enter()}
  },true);
  // trigger 2: type "pixel"
  D.addEventListener('keydown',function(e){
    if(/input|textarea/i.test((e.target.tagName||''))) return;
    typed=(typed+(e.key||'')).slice(-5).toLowerCase();
    if(typed==='pixel'){typed=''; on?exit():enter()}
    if(e.key==='Escape'&&on) exit();
  });
  try{console.log('%c👾 psst… tap the © in the logo 5 times','font:12px monospace;color:#1F8FFF')}catch(e){}
})();

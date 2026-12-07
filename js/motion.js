/* Animated backgrounds for project pages: [data-motion="vinyl"] and [data-motion="rfid"]. */
(function(){
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-motion]').forEach(function(host){
    var cv=document.createElement('canvas'); cv.setAttribute('aria-hidden','true'); host.appendChild(cv);
    var ctx=cv.getContext('2d'), dpr=Math.min(window.devicePixelRatio||1,2), W,H, raf=0, on=true, t0=performance.now();
    var kind=host.dataset.motion;
    function P(){var m=W<700, s=(m&&host.dataset.mpos)||host.dataset.pos||'.7,.42'; return {p:s.split(',').map(Number), k:+((m&&host.dataset.mscale)||host.dataset.scale||.42)}}
    function size(){W=host.clientWidth;H=host.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
    var LIME='200,240,60';
    function vinyl(t){
      var mob=W<700, q=P(), cx=W*q.p[0], cy=H*q.p[1], R=Math.min(W,H)*q.k, ang=t*0.9;
      // equaliser bars
      var n=mob?28:56, bw=W/n;
      for(var i=0;i<n;i++){var h=(.25+.75*Math.abs(Math.sin(t*2.1+i*.55)*Math.cos(t*1.3+i*.21)))*H*.16;
        ctx.fillStyle='rgba('+LIME+','+(.07+.1*(h/(H*.16)))+')'; ctx.fillRect(i*bw+bw*.25,H-h,bw*.5,h)}
      // glow
      var g=ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.5); g.addColorStop(0,'rgba('+LIME+',.10)'); g.addColorStop(1,'rgba('+LIME+',0)');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      // disc
      ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fillStyle='#0b0d09'; ctx.fill();
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(ang);
      for(var r=R*.36;r<R*.98;r+=R/70){ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.strokeStyle='rgba(255,255,255,'+(.03+.03*Math.sin(r*.7))+')'; ctx.lineWidth=1; ctx.stroke()}
      for(var k=0;k<3;k++){ctx.beginPath(); ctx.arc(0,0,R*(.5+k*.16),0,Math.PI*2); ctx.strokeStyle='rgba('+LIME+',.22)'; ctx.lineWidth=1.2; ctx.stroke()}
      // label
      var L=R*.3; ctx.beginPath(); ctx.arc(0,0,L,0,Math.PI*2); ctx.fillStyle='rgb('+LIME+')'; ctx.fill();
      ctx.fillStyle='#11140a'; var s=L/60;
      ctx.fillRect(-26*s,-24*s,10*s,48*s);
      ctx.beginPath(); ctx.moveTo(-10*s,0); ctx.lineTo(16*s,-24*s); ctx.lineTo(16*s,-12*s); ctx.lineTo(3*s,0); ctx.lineTo(16*s,12*s); ctx.lineTo(16*s,24*s); ctx.closePath(); ctx.fill();
      ctx.font='600 '+Math.max(9,9*s*1.3)+'px Arial'; ctx.textAlign='center';
      var txt='SIDE A · KAPSIFY · VOL 01 · ';
      for(var c=0;c<txt.length;c++){ctx.save(); ctx.rotate(c/txt.length*Math.PI*2); ctx.fillText(txt[c],0,-L*.8); ctx.restore()}
      ctx.beginPath(); ctx.arc(0,0,L*.07,0,Math.PI*2); ctx.fillStyle='#0b0d09'; ctx.fill();
      ctx.restore();
      // static sheen
      ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.clip();
      var sh=ctx.createLinearGradient(cx-R,cy-R,cx+R,cy+R); sh.addColorStop(.3,'rgba(255,255,255,0)'); sh.addColorStop(.45,'rgba(255,255,255,.07)'); sh.addColorStop(.6,'rgba(255,255,255,0)');
      ctx.fillStyle=sh; ctx.fillRect(cx-R,cy-R,2*R,2*R); ctx.restore();
      ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.strokeStyle='rgba(255,255,255,.12)'; ctx.lineWidth=1.5; ctx.stroke();
      // tonearm
      var px=cx+R*1.02, py=cy-R*.95; ctx.strokeStyle='rgba(170,175,165,.8)'; ctx.lineWidth=Math.max(3,R*.025); ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(cx+R*.62,cy+R*.05); ctx.stroke();
      ctx.beginPath(); ctx.arc(px,py,R*.06,0,Math.PI*2); ctx.fillStyle='rgba(120,125,115,.9)'; ctx.fill();
      ctx.save(); ctx.translate(cx+R*.62,cy+R*.05); ctx.rotate(.5); ctx.fillStyle='rgb('+LIME+')'; ctx.fillRect(-R*.04,-R*.06,R*.08,R*.12); ctx.restore();
    }
    function rfid(t){
      var mob=W<700, q=P(), cx=W*q.p[0], cy=H*q.p[1], M=Math.hypot(W,H);
      ctx.strokeStyle='rgba(80,140,230,.06)'; ctx.lineWidth=1;
      for(var x=(t*12)%48;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
      for(var y=0;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
      for(var k=0;k<5;k++){var p=((t*.35+k/5)%1), r=20+p*M*.55;
        ctx.beginPath(); ctx.arc(cx,cy,r,-Math.PI*.35,Math.PI*.35); ctx.strokeStyle='rgba(31,143,255,'+(1-p)*.55+')'; ctx.lineWidth=2.2; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx,cy,r,Math.PI*.65,Math.PI*1.35); ctx.stroke()}
      var g=ctx.createRadialGradient(cx,cy,0,cx,cy,90); g.addColorStop(0,'rgba(31,143,255,.45)'); g.addColorStop(1,'rgba(31,143,255,0)');
      ctx.fillStyle=g; ctx.fillRect(cx-90,cy-90,180,180);
      var cw=mob?54:72, ch=cw*1.4; ctx.strokeStyle='rgba(120,180,255,.9)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.roundRect?ctx.roundRect(cx-cw/2,cy-ch/2,cw,ch,10):ctx.rect(cx-cw/2,cy-ch/2,cw,ch); ctx.stroke();
      for(var j=1;j<=2;j++){ctx.beginPath(); ctx.arc(cx-cw*.15,cy,cw*.18*j,-Math.PI/2.6,Math.PI/2.6); ctx.stroke()}
    }
    function frame(now){var t=still?0:(now-t0)/1000; ctx.clearRect(0,0,W,H); (kind==='vinyl'?vinyl:rfid)(t); if(on&&!still) raf=requestAnimationFrame(frame)}
    function start(){if(!raf&&!still){on=true;raf=requestAnimationFrame(frame)}}
    function stop(){on=false;cancelAnimationFrame(raf);raf=0}
    size(); frame(performance.now());
    var rt; addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();frame(performance.now())},150)});
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){es[0].isIntersecting?start():stop()}).observe(host); else start();
    document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});
  });
})();

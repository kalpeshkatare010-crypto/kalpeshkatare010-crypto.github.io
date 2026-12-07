/* Latest-posts ticker: reads /posts.json (newest first) and scrolls it continuously. */
(function(){
  var box=document.querySelector('[data-feed]'); if(!box) return;
  var NAME={x:'X',linkedin:'LinkedIn'};
  var PROFILE={x:'https://x.com/KalpeshKat16670',linkedin:'https://www.linkedin.com/in/kalpesh-katare-253591279/'};
  var ICON={
    x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z"/></svg>'
  };
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function when(d){var t=new Date(d+'T00:00:00');return isNaN(t)?'':t.toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
  function item(p){
    var pl=(p.platform||'').toLowerCase(), u=String(p.url||PROFILE[pl]||''), link=/^https:\/\//.test(u);
    var img=String(p.image||'');
    var inner=(img?'<span class="fd-im"><img src="'+esc(img)+'" alt="" loading="lazy"></span>':'')+
      '<span class="fd-bd"><span class="fd-mt"><span class="fd-ic">'+(ICON[pl]||'')+'</span><span class="fd-pl">'+esc(NAME[pl]||pl)+'</span><span>'+esc(when(p.date))+'</span></span>'+
      '<span class="fd-tx">'+esc(p.text)+'</span>'+(link?'<span class="fd-go">View post ↗</span>':'')+'</span>';
    return link?'<a class="fd-it" href="'+esc(u)+'" target="_blank" rel="noopener">'+inner+'</a>':'<div class="fd-it">'+inner+'</div>';
  }
  fetch('posts.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(list){
    list=(list||[]).filter(function(p){return p&&p.text}).sort(function(a,b){return (b.date||'').localeCompare(a.date||'')}).slice(0,12);
    if(!list.length) return;
    var run=list.map(item).join('');
    var tr=box.querySelector('.fd-tr');
    // repeat until one copy is wider than the screen, then double it for a seamless loop
    var once=run; tr.innerHTML=once;
    var n=1; while(tr.scrollWidth<window.innerWidth*1.2&&n<8){once+=run;tr.innerHTML=once;n++}
    tr.innerHTML='<div class="fd-g">'+once+'</div><div class="fd-g" aria-hidden="true">'+once+'</div>';
    tr.querySelectorAll('.fd-g[aria-hidden] a').forEach(function(a){a.tabIndex=-1});
    var w=tr.firstChild.scrollWidth; tr.style.setProperty('--fd-dur',Math.max(40,w/22)+'s');
    box.hidden=false;
  }).catch(function(){});
})();

(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var spreads=$$('.spread'),stage=$('#stage'),nameEl=$('#bkName'),bars=$$('#prog i'),
      prev=$('#prev'),next=$('#next'),i=0;

  function show(n,dir){
    n=Math.max(0,Math.min(spreads.length-1,n));
    if(n===i&&spreads[i].hidden===false&&n!==0)return;
    spreads.forEach(function(s,j){
      s.hidden = j!==n;
      s.classList.toggle('rev', j===n && dir<0);
    });
    i=n;
    nameEl.textContent=spreads[i].getAttribute('data-name');
    bars.forEach(function(b,j){b.classList.toggle('on',j<=i)});
    prev.disabled = i===0;
    next.disabled = i===spreads.length-1;
    if(dir!==0){
      var h=spreads[i].getBoundingClientRect().height;
      if(h) stage.style.minHeight=h+'px';
    }
  }

  prev.addEventListener('click',function(){show(i-1,-1)});
  next.addEventListener('click',function(){show(i+1,1)});
  stage.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();show(i+1,1)}
    else if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();show(i-1,-1)}
    else if(e.key==='Home'){e.preventDefault();show(0,-1)}
    else if(e.key==='End'){e.preventDefault();show(spreads.length-1,1)}
  });
  show(0,0);
})();

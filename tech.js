/* Soluções Educacionais — efeitos visuais (partículas, entrada de telas, contagem de números). Sem dependências. */
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 1. rede de partículas */
  const cv=document.getElementById('techBg');
  if(cv&&!reduce){
    const cx=cv.getContext('2d');let W,H,pts=[],mx=-999,my=-999,raf;
    const N=()=>Math.min(70,Math.floor(innerWidth*innerHeight/22000));
    function size(){const r=devicePixelRatio||1;W=cv.width=innerWidth*r;H=cv.height=innerHeight*r;cx.setTransform(r,0,0,r,0,0);pts=Array.from({length:N()},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28}));}
    function frame(){
      cx.clearRect(0,0,innerWidth,innerHeight);
      for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>innerWidth)p.vx*=-1;if(p.y<0||p.y>innerHeight)p.vy*=-1;
        cx.beginPath();cx.arc(p.x,p.y,1.6,0,6.283);cx.fillStyle='rgba(213,24,98,.7)';cx.fill();}
      for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.strokeStyle=`rgba(213,24,98,${.22*(1-d/130)})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();}}
      for(const p of pts){const d=Math.hypot(p.x-mx,p.y-my);if(d<150){cx.strokeStyle=`rgba(255,111,168,${.5*(1-d/150)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(mx,my);cx.stroke();}}
      raf=requestAnimationFrame(frame);
    }
    addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});
    addEventListener('resize',size);
    document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden)frame();});
    size();frame();
  }
  /* 2. animação de entrada ao trocar de tela */
  const enter=v=>{v.classList.add('enter');clearTimeout(v._t);v._t=setTimeout(()=>v.classList.remove('enter'),1100);};
  document.querySelectorAll('.view').forEach(v=>{
    new MutationObserver(()=>{if(v.classList.contains('active')&&!v._was){v._was=true;enter(v);}else if(!v.classList.contains('active'))v._was=false;}).observe(v,{attributes:true,attributeFilter:['class']});
  });
  const first=document.querySelector('.view.active');if(first){first._was=true;enter(first);}
  /* 3. contagem animada dos indicadores */
  if(reduce)return;
  const SEL='.kpi strong,.plan-kpis b,.mini-kpis strong,.mini-kpis b,.home-stat b';
  const fmt=(n,dec,pct)=>n.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec})+(pct?'%':'');
  function run(elm){
    const t=elm.textContent.trim();if(t===elm._last||t===elm._done)return;
    const m=t.match(/^(\d[\d.]*(?:,\d+)?)(%?)$/);if(!m)return;
    const target=parseFloat(m[1].replace(/\./g,'').replace(',','.')),dec=(m[1].split(',')[1]||'').length,pct=!!m[2];
    if(!isFinite(target)||target===0){elm._done=t;return;}
    const tok=elm._tok=(elm._tok||0)+1,t0=performance.now(),D=900;
    (function step(now){
      if(elm._tok!==tok)return;
      const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3),txt=k>=1?t:fmt(target*e,dec,pct);
      elm._last=txt;elm.textContent=txt;
      if(k<1)requestAnimationFrame(step);else elm._done=t;
    })(t0);
  }
  let timer;
  new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>document.querySelectorAll(SEL).forEach(run),40);}).observe(document.body,{childList:true,subtree:true,characterData:true});
  document.querySelectorAll(SEL).forEach(run);
})();

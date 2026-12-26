// A projected trefoil. Cache the strands, then move only the packets.
(() => {
  const el = document.querySelector('.visual');
  const canvas = el.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  el.hidden = false;
  const tau = Math.PI * 2;
  const {sin, cos} = Math;
  const buttons = Array.from(el.querySelectorAll('[data-step]'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pause = document.querySelector('#pause');
  const tip = document.querySelector('#tip');
  const stages = ['Ingest · Read source files', 'Transform · Clean and model records', 'Serve · Deliver data to dashboards'];
  let active = -1, paused = motion.matches, visible = true;
  let time = 0, frame, last = 0, scale = 1;
  let seed = 647;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const base = document.createElement('canvas');
  const g = base.getContext('2d');
  const rotate = .38;
  function path(t, a, radius) {
    const f = a + 2*t + .55*cos(3*t);
    const r = radius * (.94 + .25 * cos(3*t + .2));
    const x = sin(t) + 2*sin(2*t) + r*cos(f)*sin(2*t);
    const y = cos(t) - 2*cos(2*t) - r*cos(f)*cos(2*t);
    const z = -1.18*sin(3*t) + r*sin(f);
    const k = 80 + z*3;
    return [355 + k*(x*cos(rotate) - y*sin(rotate)), 311 + k*(y*cos(rotate) + x*sin(rotate)), z];
  }
  function tint(t, v) {
    const a = (cos(t*3 - .85)+1)/2;
    return 'rgba(' + Math.round(31+60*a) + ',' + Math.round(147+107*a) + ',' + Math.round(254-43*a) + ',' + v + ')';
  }
  function bake() {
    seed = 647;
    scale = Math.min(2, Math.max(1, canvas.clientWidth*devicePixelRatio/660));
    canvas.width = base.width = Math.round(660*scale);
    canvas.height = base.height = Math.round(620*scale);
    g.scale(scale,scale);
    g.globalCompositeOperation = 'lighter';
    for(let j=0;j<1050;j++){
      const x = random()*660, y = random()*620;
      g.fillStyle = 'rgba(104,220,255,'+random()*.42+')';
      g.fillRect(x,y,random()*1.6,random()*1.6);
    }
    for(let j=0;j<130;j++) {
      const a = tau*j/108, radius = j<108 ? .69 : .74+random()*.32;
      const fine = j % 4;
      for(let n=0;n<72;n++) {
        const t = n*tau/72;
        const [x,y,z] = path(t,a,radius);
        const strength = (.48 + .26*z) * (.68+.3*cos(3*a+t));
        const opacity = j<108 ? (fine?.61:.91) : .13;
        g.lineWidth = fine?.91:1.22;
        g.strokeStyle = tint(t, Math.max(.02, strength*opacity));
        g.beginPath();
        g.moveTo(x,y);
        for(let k=1;k<=8;k++){
          const [u,v] = path(t+k*tau/576,a,radius);
          g.lineTo(u,v);
        }
        g.stroke();
      }
    }
    for(let j=0;j<7200;j++) {
      const t=random()*tau;
      const [x,y,z] = path(t,tau*random(),.69 + (random()-.4)**3*2.6);
      const size = random()**3*1.65+.45;
      g.fillStyle = tint(t,(.55+.21*z)*random());
      g.fillRect(x,y,size,size);
    }
    draw();
  }
  const particles = Array.from({length:280},()=>[random()*tau,random()*tau,random()*.13+.05,random()**3*1.9+.7]);
  function draw(){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(base,0,0);
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.globalCompositeOperation = 'lighter';
    for(const [start,a,speed,size] of particles){
      const t = start+time*speed;
      const [x,y,z] = path(t,a,.7);
      if(z < -.8) continue;
      ctx.fillStyle = tint(t,.63+z*.17);
      ctx.beginPath();
      ctx.arc(x,y,size,0,tau);
      ctx.fill();
      if(size>2){
        ctx.fillStyle = tint(t,.11);
        ctx.beginPath();
        ctx.arc(x,y,size*2.3,0,tau);
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  function animate(now){
    if (now-last>=33){
      time+=Math.min(.1,(now-last)/1000);
      last=now;
      draw();
    }
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(!paused && visible && !document.hidden) frame=requestAnimationFrame(animate);
    pause.setAttribute('aria-label',paused?'Play animation':'Pause animation');
    pause.querySelector('path').setAttribute('d',paused?'M7 5v14l12-7z':'M8 6v12M16 6v12');
  }
  pause.onclick=()=>{paused=!paused;sync()};
  motion.addEventListener('change',()=>{paused=motion.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(el);
  buttons.forEach((b,i)=>{
    b.setAttribute('aria-pressed','false');
    b.onclick=()=>{
      active=active===i?-1:i;
      buttons.forEach((item,k)=>item.setAttribute('aria-pressed',String(k===active)));
      tip.textContent=stages[active]||'';
    };
  });
  bake();
  sync();
  let timer;
  window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(bake,220)});
})();

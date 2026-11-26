const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const telegram='https://t.me/workinterneta';
document.body.insertAdjacentHTML('afterbegin','<div class="loader" aria-hidden="true"><div><div class="loader-word">Methodings<span>.</span></div><div class="loader-line"></div></div></div><div class="progress" aria-hidden="true"></div>');
setTimeout(()=>$('.loader').classList.add('done'),reduced?0:900);
$('header .pill').insertAdjacentHTML('beforebegin','<button class="mobile-toggle" aria-label="Открыть меню" aria-expanded="false">☰</button>');
$('header').insertAdjacentHTML('afterend','<div class="mobile-nav"><a href="#services">Услуги</a><a href="#projects">Проекты</a><a href="#about">Обо мне</a><a href="#pricing">Цены</a><a href="#process">Как работаю</a></div>');
const menuToggle=$('.mobile-toggle'),mobileMenu=$('.mobile-nav');
mobileMenu.id='mobile-navigation';menuToggle.setAttribute('aria-controls',mobileMenu.id);
function closeMenu(returnFocus=false){mobileMenu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';menuToggle.setAttribute('aria-label','Открыть меню');if(returnFocus)menuToggle.focus()}
menuToggle.addEventListener('click',()=>{const open=mobileMenu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰';menuToggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')});
$$('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>closeMenu()));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileMenu.classList.contains('open'))closeMenu(true)});
document.addEventListener('pointerdown',e=>{if(mobileMenu.classList.contains('open')&&!mobileMenu.contains(e.target)&&!menuToggle.contains(e.target))closeMenu()});
matchMedia('(min-width: 1001px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
const serviceTags=[['Адаптивный дизайн','Лендинги','Веб-приложения'],['Telegram-боты','API','Обработка данных']];
$$('.card').forEach((card,i)=>{const el=document.createElement('div');el.className='card-details';el.innerHTML=serviceTags[i].map(x=>`<span>${x}</span>`).join('');card.append(el);});
const projects=[{"title": "Museum of Ancient Art", "tag": "САЙТ / ИСКУССТВО", "image": "museum-hd.png", "alt": "Сайт Museum of Ancient Art: античная скульптура на тёмном фоне", "desc": "Сайт об античном искусстве. Скульптура, световое кольцо и крупная антиква создают атмосферу музейной экспозиции.", "features": ["Тёмная палитра", "Скульптура в центре композиции", "Контрастная типографика"], "stack": "Сайт · Искусство"}, {"title": "Abstract", "tag": "САЙТ / ДИЗАЙН", "image": "abstract-hd.png", "alt": "Сайт Abstract: объёмная абстрактная форма и крупный заголовок", "desc": "Сайт с абстрактной объёмной формой, космическим фоном и выразительным заголовком.", "features": ["Абстрактная 3D-композиция", "Монохромная палитра", "Минималистичная навигация"], "stack": "Сайт · Дизайн"}, {"title": "Zenith", "tag": "САЙТ / АУДИО", "image": "zenith-hd.png", "alt": "Сайт Zenith: чёрная колонка с голубой подсветкой среди парящих камней", "desc": "Продуктовый сайт аудиоустройства. Парящие камни и голубая подсветка подчёркивают футуристический образ продукта.", "features": ["Продукт в центре композиции", "Голубые световые акценты", "Футуристическая подача"], "stack": "Сайт · Аудио"}];
function mobilePreview(p,i){
  const names=['LOUVRE','ABSTRACT','ZENITH'];
  const titles=['Museum of Ancient Art','Designing for the future','Elevate your sound'];
  return `<div class="phone-preview phone-theme-${i}"><div class="phone-island" aria-hidden="true"></div><div class="phone-screen"><div class="phone-navigation"><span>${names[i]}</span><span aria-hidden="true">≡</span></div><img class="phone-art" src="${p.image}" alt="" width="${i===2?1717:1663}" height="${i===2?916:946}" loading="eager" decoding="async"><div class="phone-content"><strong>${titles[i]}</strong><span class="phone-rule"></span><p>${['Искусство, которое остаётся вне времени.','Форма. Свет. Новое восприятие.','Звук становится частью пространства.'][i]}</p><span class="phone-cta">${['Коллекция','Explore','Discover'][i]} <span aria-hidden="true">↗</span></span></div></div><div class="phone-home" aria-hidden="true"></div></div>`;
}
$('#services').insertAdjacentHTML('afterend',`<section class="section" id="projects"><div class="project-heading"><h2>проекты<span>.</span></h2><p>Три сайта — три разных настроения. Нажми на карточку, чтобы рассмотреть проект.</p></div><div class="projects">${projects.map((p,i)=>`<button type="button" class="project" data-project="${i}" aria-label="Посмотреть ${p.title}"><div class="project-visual project-photo"><div class="desktop-preview"><div class="desktop-preview-bar" aria-hidden="true"><span>● ● ●</span><span>↗</span></div><img src="${p.image}" alt="${p.alt}" width="${i===2?1717:1663}" height="${i===2?916:946}" loading="eager" decoding="async"></div><div class="project-phone" aria-hidden="true">${mobilePreview(p,i)}</div><span class="mobile-concept-label">Мобильный концепт</span></div><div class="project-info"><div><h3>${p.title}</h3><p class="project-summary">${['Сайт об античном искусстве.','Абстрактные формы и выразительная типографика.','Продуктовый сайт аудиоустройства.'][i]}</p></div><span class="project-open" aria-hidden="true">↗</span></div></button>`).join('')}</div></section>`);

$('#process').insertAdjacentHTML('afterend',`<section class="section" id="faq"><h2>частые вопросы<span>.</span></h2><div class="faq"><details><summary>Сколько времени занимает разработка?</summary><p>Зависит от объёма и сложности. После обсуждения задачи определяем конкретные сроки.</p></details><details><summary>Что нужно для начала работы?</summary><p>Расскажи об идее, необходимых функциях, желаемом стиле и сроках. Можно прислать примеры того, что нравится.</p></details><details><summary>Можно ли доработать готовый проект?</summary><p>Да, можно обсудить доработку существующего сайта или Python-инструмента после оценки исходного кода.</p></details><details><summary>Как получить готовые файлы?</summary><p>После завершения разработки передаю исходники и инструкции по запуску в согласованном формате.</p></details></div></section>`);
document.body.insertAdjacentHTML('beforeend','<dialog class="project-dialog" aria-labelledby="project-title"><div class="dialog-inner"><button class="dialog-close" aria-label="Закрыть">×</button><h2 id="project-title"></h2><div class="project-device-switch" role="group" aria-label="Формат превью"><button type="button" data-device="desktop" aria-pressed="true">Компьютер</button><button type="button" data-device="mobile" aria-pressed="false">Телефон</button></div><div class="project-mobile-preview" aria-label="Концепт мобильной компоновки" hidden></div><img id="project-image" class="project-full-image" alt=""><p id="project-desc"></p><ul id="project-features"></ul><div class="tag" id="project-stack" style="display:inline-block"></div><br><a class="pill" href="'+telegram+'" target="_blank" rel="noopener">Обсудить похожий проект <svg class="telegram-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M16 1.5 13.5 14c-.188.882-.68 1.102-1.378.687l-3.81-2.808-1.838 1.769c-.203.203-.372.372-.763.372l.273-3.885 7.07-6.388c.308-.273-.067-.425-.478-.152L3.836 9.1.073 7.922c-.818-.255-.833-.818.17-1.21L14.96.8c.682-.255 1.278.152 1.04.7Z"/></svg></a></div></dialog>');
const dialog=$('.project-dialog');let lastProject=null;
function showProject(i){const p=projects[i];if(!p)return;setProjectDevice('desktop');$('.project-mobile-preview').innerHTML=mobilePreview(p,i)+'<p>Концепт мобильной компоновки по изображению проекта.</p>';$('#project-title').textContent=p.title;$('#project-image').src=p.image;$('#project-image').alt=p.alt;$('#project-desc').textContent=p.desc;$('#project-features').replaceChildren(...p.features.map(f=>{const li=document.createElement('li');li.textContent=f;return li}));$('#project-stack').textContent=p.stack;if(!dialog.open)dialog.showModal()}
function setProjectDevice(device){
  const mobile=device==='mobile';
  $('#project-image').hidden=mobile;$('.project-mobile-preview').hidden=!mobile;
  $$('.project-device-switch button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.device===device)));
}
$$('.project-device-switch button').forEach(button=>button.addEventListener('click',()=>setProjectDevice(button.dataset.device)));
$$('[data-project]').forEach(b=>b.addEventListener('click',()=>{lastProject=b;showProject(Number(b.dataset.project))}));$('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>lastProject?.focus());
document.body.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});$$('.section,.contact').forEach(el=>{observer.observe(el);$$('.card,.project,.price-list>div,.steps article,.faq details',el).forEach((x,i)=>{x.classList.add('reveal-item');x.style.setProperty('--delay',`${Math.min(i,5)*75}ms`)})});
const header=$('header'),progress=$('.progress');function onScroll(){header.classList.toggle('scrolled',window.scrollY>50);progress.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;let active='';$$('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)active=s.id});$$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active))}addEventListener('scroll',onScroll,{passive:true});onScroll();

// Motion and edge lighting share one visibility observer to pause offscreen effects.
const motionObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  target.classList.toggle('motion-live',isIntersecting);
}),{rootMargin:'40px'});
$$('.hero,.card,.project,.contact,.steps article,.about-art').forEach(el=>motionObserver.observe(el));
$$('.card,.project').forEach((card,i)=>{
  card.style.setProperty('--motion-delay',`${-i*1.7}s`);
  const edge=document.createElement('span');edge.className='edge-haze';edge.setAttribute('aria-hidden','true');card.append(edge);
  if(!reduced&&matchMedia('(pointer:fine)').matches){
    let bounds=null,frame=0,lastTime=0;
    const current={x:0,y:0,depth:0},target={x:0,y:0,depth:0};
    function spring(time){
      const dt=Math.min((time-lastTime||16.7)/1000,.05);lastTime=time;
      const ease=1-Math.exp(-dt*15);
      let moving=false;
      for(const key of ['x','y','depth']){
        current[key]+=(target[key]-current[key])*ease;
        if(Math.abs(target[key]-current[key])<.002)current[key]=target[key];else moving=true;
      }
      card.style.setProperty('--tilt-x',`${current.x}deg`);
      card.style.setProperty('--tilt-y',`${current.y}deg`);
      card.style.setProperty('--press-depth',`${-current.depth}px`);
      frame=moving?requestAnimationFrame(spring):0;
    }
    function animate(){if(!frame){lastTime=0;frame=requestAnimationFrame(spring)}}
    card.addEventListener('pointerenter',()=>{
      // Cache the resting plane so the moving surface cannot feed back into its input.
      const b=card.getBoundingClientRect();
      bounds={left:b.left+scrollX,top:b.top+scrollY,width:b.width,height:b.height};
    });
    card.addEventListener('pointermove',e=>{
      if(!bounds)return;
      const x=Math.max(0,Math.min(1,(e.pageX-bounds.left)/bounds.width));
      const y=Math.max(0,Math.min(1,(e.pageY-bounds.top)/bounds.height));
      const nx=x*2-1,ny=y*2-1;
      // Pressure increases towards the perimeter; the hovered edge recedes in 3D.
      const edge=Math.max(Math.abs(nx),Math.abs(ny));
      const pressure=edge*edge;
      target.x=-ny*11*pressure;target.y=nx*14*pressure;target.depth=pressure*9;
      card.style.setProperty('--light-x',`${x*100}%`);card.style.setProperty('--light-y',`${y*100}%`);
      card.style.setProperty('--side-left',`${.28+Math.max(0,-nx)*.5}`);
      card.style.setProperty('--side-right',`${.28+Math.max(0,nx)*.5}`);
      animate();
    });
    card.addEventListener('pointerleave',()=>{
      bounds=null;target.x=target.y=target.depth=0;animate();
      card.style.setProperty('--light-x','50%');card.style.setProperty('--light-y','50%');
      card.style.setProperty('--side-left','.28');card.style.setProperty('--side-right','.28');
    });
  }
});
if(!reduced){
  $$('.pill,.round,.project').forEach(el=>el.addEventListener('click',e=>{
    const b=el.getBoundingClientRect(),ripple=document.createElement('span');ripple.className='click-ripple';
    ripple.setAttribute('aria-hidden','true');ripple.style.left=`${e.clientX?e.clientX-b.left:b.width/2}px`;
    ripple.style.top=`${e.clientY?e.clientY-b.top:b.height/2}px`;el.append(ripple);
    ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});
  }));
}


// A scripted local animation: the cursor is decorative and no Python is executed.
const pythonScene=$('.python-scene');
if(pythonScene){
  const code=$('.scene-code',pythonScene),run=$('.scene-run',pythonScene);
  const status=$('.scene-status',pythonScene),file=$('.scene-file-state',pythonScene);
  const editor=$('.scene-editor',pythonScene),caret=$('.scene-caret',pythonScene);
  const tokens=[['keyword','from'],['',' pathlib '],['keyword','import'],['',' Path\n\n'],
    ['','files = Path('],['string','"data"'],['',').glob('],['string','"*.csv"'],['',')\n'],
    ['keyword','for'],['',' file '],['keyword','in'],['',' files:\n    file.read_text()\n    '],
    ['function','print'],['','(file.name)\n\n'],['function','print'],['','('],['string','"Успешно"'],['',')']];
  const nodes=tokens.map(([type,text])=>{
    const span=document.createElement('span');if(type)span.className='token-'+type;
    code.append(span);return {span,text};
  });
  const total=tokens.reduce((sum,t)=>sum+t[1].length,0);
  let elapsed=0,last=0,raf=0,seen=false,typed=-1,phase='';
  function write(count){
    if(count===typed)return;typed=count;let remaining=count;
    for(const {span,text} of nodes){span.textContent=text.slice(0,Math.max(0,remaining));remaining-=text.length}
    const partial=tokens.map(t=>t[1]).join('').slice(0,count),lines=partial.split('\n');
    pythonScene.style.setProperty('--active-line',lines.length-1);
    caret.style.setProperty('--line',lines.length-1);caret.style.setProperty('--column',lines.at(-1).length);
  }
  function draw(){
    const count=reduced?total:Math.min(total,Math.floor(Math.max(0,elapsed-500)/30));write(count);
    const next=reduced?'success':elapsed<6200?'typing':elapsed<7600?'pointing':elapsed<7950?'clicking':elapsed<9400?'running':'success';
    if(next!==phase){
      phase=next;pythonScene.dataset.phase=phase;
      status.textContent=phase==='success'?'Завершено':phase==='running'?'› python automation.py':'Ожидание запуска';
      file.textContent=phase==='typing'?'● Набор кода':phase==='success'?'✓ Выполнено':'● automation.py';
    }
    const progress=Math.max(0,Math.min(1,(elapsed-6200)/1400));
    const ease=progress*progress*(3-2*progress);
    const endX=run.offsetLeft+run.offsetWidth*.45,endY=run.offsetTop+run.offsetHeight*.5;
    pythonScene.style.setProperty('--cursor-x',`${editor.clientWidth*.27+(endX-editor.clientWidth*.27)*ease}px`);
    pythonScene.style.setProperty('--cursor-y',`${110+(endY-110)*ease}px`);
  }
  function request(){if(!raf&&seen&&!document.hidden&&!reduced)raf=requestAnimationFrame(tick)}
  function tick(now){
    raf=0;if(!seen||document.hidden){last=0;return}
    elapsed+=last?Math.min(now-last,80):0;last=now;
    if(elapsed>13700)elapsed=0;
    draw();request();
  }
  const sceneObserver=new IntersectionObserver(([entry])=>{
    seen=entry.isIntersecting;
    if(seen){draw();request()}else{cancelAnimationFrame(raf);raf=0;last=0}
  },{threshold:.15});sceneObserver.observe(pythonScene);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;last=0}else request()});
  run.addEventListener('click',()=>{elapsed=0;last=0;draw();request()});
  draw();
}

// The miniature workspace responds gently and returns to its resting plane.
const aboutArt=$('.about-art');
if(aboutArt&&!reduced&&matchMedia('(pointer:fine)').matches){
  let frame=0,last=0,active=false,bounds=null;
  let x=0,y=0,targetX=0,targetY=0;
  function settle(now){
    frame=0;
    if(document.hidden||!active){x=y=targetX=targetY=0;aboutArt.style.setProperty('--workspace-x','0deg');aboutArt.style.setProperty('--workspace-y','0deg');return}
    const ease=1-Math.exp(-Math.min((now-last||16.7)/1000,.05)*9);last=now;
    x+=(targetX-x)*ease;y+=(targetY-y)*ease;
    if(Math.abs(x-targetX)<.005)x=targetX;if(Math.abs(y-targetY)<.005)y=targetY;
    aboutArt.style.setProperty('--workspace-x',`${x}deg`);aboutArt.style.setProperty('--workspace-y',`${y}deg`);
    if(x!==targetX||y!==targetY)frame=requestAnimationFrame(settle);
  }
  function update(){if(!frame){last=0;frame=requestAnimationFrame(settle)}}
  aboutArt.addEventListener('pointerenter',()=>{bounds=aboutArt.getBoundingClientRect()});
  aboutArt.addEventListener('pointermove',e=>{
    if(!bounds)return;
    targetX=-(Math.max(0,Math.min(1,(e.clientY-bounds.top)/bounds.height))-.5)*10;
    targetY=(Math.max(0,Math.min(1,(e.clientX-bounds.left)/bounds.width))-.5)*14;update();
  });
  aboutArt.addEventListener('pointerleave',()=>{bounds=null;targetX=targetY=0;update()});
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(!active){cancelAnimationFrame(frame);frame=0;settle(0)}}).observe(aboutArt);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;settle(0)}});
}

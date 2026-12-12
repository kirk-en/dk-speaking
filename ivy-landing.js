const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = one('.hamburger');
const dropdown = one('.submenu');
const trigger = dropdown.querySelector('summary');
const nav = one('#mainnav');
const mast = one('header');
const compact = window.matchMedia('(max-width:1120px)');

function setMenu(open){
  mast.classList.toggle('expanded',open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open?'Close menu':'Open menu');
  if(!open) dropdown.open=false;
}
menu.addEventListener('click',()=>{
  const open=!mast.classList.contains('expanded');
  setMenu(open);
  if(open) nav.scrollTop=0;
});
document.addEventListener('click',event=>{
  if(!mast.contains(event.target)||event.target.closest('header a')) setMenu(false);
  else if(!dropdown.contains(event.target)) dropdown.open=false;
});
document.addEventListener('focusin',event=>{
  if(!mast.contains(event.target)) setMenu(false);
  if(!dropdown.contains(event.target)) dropdown.open=false;
});
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape') return;
  if(dropdown.open){dropdown.open=false;trigger.focus();}
  else if(mast.classList.contains('expanded')){setMenu(false);menu.focus();}
});
compact.addEventListener('change',()=>setMenu(false));
window.addEventListener('pageshow',()=>setMenu(false));

// Keep duplicate marks out of the accessibility tree. The static CSS
// fallback shows a complete grid until a pause control is available.
const band=one('.credit');
if(band){
  const control=band.querySelector('.motion');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>{
    band.classList.toggle('animated',!reduced.matches);
    control.hidden=reduced.matches;
  };
  update();
  reduced.addEventListener('change',update);
  control.addEventListener('click',()=>{
    const stopped=band.classList.toggle('paused');
    control.setAttribute('aria-label',stopped?'Play logos':'Pause logos');
  });
}

const movie=one('#film');
if(movie && typeof movie.showModal==='function'){
  for(const anchor of all('[data-reel]')){
    anchor.setAttribute('aria-haspopup','dialog');
    anchor.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button>0) return;
      event.preventDefault();
      const frame=document.createElement('iframe');
      frame.src='https://www.youtube.com/embed/h8VRiK9IjRM?autoplay=1&playsinline=1&rel=0&start=0&end=45';
      frame.title='Dennis Kenney | Speaker reel';
      frame.referrerPolicy='strict-origin-when-cross-origin';
      frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      one('#player').replaceChildren(frame);
      movie.showModal();
    });
  }
  movie.querySelector('button').addEventListener('click',()=>movie.close());
  movie.addEventListener('click',event=>{if(event.target===movie) movie.close();});
  movie.addEventListener('close',()=>one('#player').replaceChildren());
  window.addEventListener('pagehide',()=>movie.close());
}

const carousel=one('.quotes');
if(carousel){
  const figures=all('.quotes figure');
  const controls=one('.controls');
  let current=0;
  const number=n=>String(n).padStart(2,'0');
  function step(direction){
    current=(current+direction+figures.length)%figures.length;
    figures.forEach((figure,i)=>{figure.hidden=i!==current;});
    controls.querySelector('span').textContent=number(current+1)+' / '+number(figures.length);
  }
  controls.hidden=false;
  controls.querySelectorAll('button').forEach((button,i)=>button.addEventListener('click',()=>step(i?1:-1)));
  controls.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();step(event.key==='ArrowLeft'?-1:1);
    }
  });
  let start;
  carousel.addEventListener('touchstart',event=>{start=event.touches[0];},{passive:true});
  carousel.addEventListener('touchend',event=>{
    if(!start) return;
    const dx=event.changedTouches[0].clientX-start.clientX;
    const dy=event.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.6) step(dx<0?1:-1);
    start=null;
  },{passive:true});
}

const form=one('#inquiry');
if(form){
  const submit=form.querySelector('button');
  const notice=one('#notice');
  const other=one('#other-check');
  const field=form.elements.namedItem('other');
  function toggleOther(){
    one('#other-note').hidden=!other.checked;
    field.required=other.checked;
    field.disabled=!other.checked;
  }
  other.addEventListener('change',toggleOther);
  toggleOther();
  submit.disabled=false;
  const post=async(url,values)=>{
    const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});
    if(!response.ok||response.headers.get('content-type')?.includes('text/html')) throw Error('Request failed');
  };
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submit.disabled) return;
    const data=new FormData(form);
    const value=key=>String(data.get(key)||'').trim();
    for(const input of form.querySelectorAll('[required]')){
      if(!input.value.trim()){input.focus();notice.textContent='Please complete the required fields.';return;}
    }
    const values={name:value('name'),email:value('email'),phone:value('phone'),services:data.getAll('services'),message:value('message'),newsletter:data.has('newsletter'),other:value('other'),submit:false};
    submit.disabled=true;
    form.setAttribute('aria-busy','true');
    notice.textContent='Sending your note…';
    try{
      await post(import.meta.env.VITE_SEND_MAIL_URL||'/.netlify/functions/sendMail',values);
      form.hidden=true;
      notice.textContent='Thank you. Your message is on its way. I read every note myself and will get back to you as soon as I can.';
      if(values.newsletter){
        try{await post(import.meta.env.VITE_NEWSLETTER_URL||'/.netlify/functions/joinNewsletter',values);}
        catch{notice.textContent+=' Your newsletter signup could not be confirmed.';}
      }
    }catch{
      notice.textContent='We couldn’t confirm delivery. Your message is still here. Please try again or use the booking link to choose a time.';
      submit.disabled=false;
    }finally{
      form.removeAttribute('aria-busy');notice.focus();
    }
  });
}

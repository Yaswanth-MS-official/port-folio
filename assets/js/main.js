
const htmlEl=document.documentElement;
const themeToggle=document.getElementById('theme-toggle');
const themeToggleMob=document.getElementById('theme-toggle-mob');
const themeIcon=document.getElementById('theme-icon');
const themeIconMob=document.getElementById('theme-icon-mob');
function applyTheme(dark){
  if(dark){htmlEl.classList.add('dark');themeIcon.className='fa-solid fa-sun text-sm';themeIconMob.className='fa-solid fa-sun text-sm';localStorage.setItem('theme','dark');}
  else{htmlEl.classList.remove('dark');themeIcon.className='fa-solid fa-moon text-sm';themeIconMob.className='fa-solid fa-moon text-sm';localStorage.setItem('theme','light');}
}
const saved=localStorage.getItem('theme');
const prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(saved==='dark'||(!saved&&prefersDark));
function toggleTheme(){applyTheme(!htmlEl.classList.contains('dark'));}
themeToggle.addEventListener('click',toggleTheme);
themeToggleMob.addEventListener('click',toggleTheme);

const progressBar=document.getElementById('progress-bar');
window.addEventListener('scroll',()=>{
  const sc=document.documentElement.scrollHeight-window.innerHeight;
  progressBar.style.width=sc>0?(window.scrollY/sc*100)+'%':'0%';
});

const hamburger=document.getElementById('hamburger');
const hamburgerIcon=document.getElementById('hamburger-icon');
const mobileMenu=document.getElementById('mobile-menu');
let menuOpen=false;
hamburger.addEventListener('click',(e)=>{
  e.stopPropagation();
  menuOpen=!menuOpen;
  mobileMenu.classList.toggle('hidden',!menuOpen);
  hamburgerIcon.className=menuOpen?'fa-solid fa-xmark text-sm':'fa-solid fa-bars text-sm';
});
document.querySelectorAll('.mobile-nav-link').forEach(link=>{
  link.addEventListener('click',()=>{menuOpen=false;mobileMenu.classList.add('hidden');hamburgerIcon.className='fa-solid fa-bars text-sm';});
});
// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  const navbar = document.getElementById('navbar');
  if (menuOpen && navbar && !navbar.contains(e.target)) {
    menuOpen = false;
    mobileMenu.classList.add('hidden');
    hamburgerIcon.className = 'fa-solid fa-bars text-sm';
  }
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

const activeClasses = ['text-indigo-600', 'dark:text-indigo-400', 'bg-indigo-50', 'dark:bg-indigo-900/40', 'font-semibold'];
const inactiveClasses = ['text-slate-600', 'dark:text-slate-300'];

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add(...activeClasses);
          link.classList.remove(...inactiveClasses);
        } else {
          link.classList.remove(...activeClasses);
          link.classList.add(...inactiveClasses);
        }
      });
      mobileNavLinks.forEach(link => {
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('text-indigo-600', 'dark:text-indigo-400', 'bg-indigo-50', 'dark:bg-indigo-900/40');
        } else {
          link.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'bg-indigo-50', 'dark:bg-indigo-900/40');
        }
      });
    }
  });
}, { root: null, rootMargin: '-20% 0px -70% 0px', threshold: 0 });

sections.forEach(section => navObserver.observe(section));

const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{if(entry.isIntersecting){setTimeout(()=>entry.target.classList.add('active'),100);revealObs.unobserve(entry.target);}});
},{threshold:0.1,rootMargin:'0px 0px -60px 0px'});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>revealObs.observe(el));

const counterObs=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const el=entry.target;const target=parseInt(el.dataset.target);const step=target/(1200/16);let cur=0;
      const timer=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(timer);}el.textContent=Math.floor(cur)+'+';},16);
      counterObs.unobserve(el);
    }
  });
},{threshold:0.3});
document.querySelectorAll('.counter').forEach(el=>counterObs.observe(el));

const skillObs=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.querySelectorAll('.skill-bar-fill').forEach(bar=>{bar.style.width=bar.dataset.width+'%';});skillObs.unobserve(entry.target);}});
},{threshold:0.2});
document.querySelectorAll('.grad-border').forEach(el=>skillObs.observe(el));

const typingEl=document.getElementById('typing-text');
const words=['Front-End Developer','React.js Developer','UI/UX Enthusiast','Responsive Web Designer'];
let wi=0,ci=0,del=false;
function type(){
  const cur=words[wi];
  typingEl.textContent=del?cur.substring(0,ci--):cur.substring(0,ci++);
  if(!del&&ci===cur.length+1){del=true;setTimeout(type,1800);return;}
  if(del&&ci===0){del=false;wi=(wi+1)%words.length;}
  setTimeout(type,del?60:110);
}
setTimeout(type,800);

const backToTop=document.getElementById('back-to-top');
window.addEventListener('scroll',()=>{
  if(window.scrollY>400){backToTop.classList.remove('opacity-0','translate-y-4','pointer-events-none');backToTop.classList.add('opacity-100','translate-y-0');}
  else{backToTop.classList.add('opacity-0','translate-y-4','pointer-events-none');backToTop.classList.remove('opacity-100','translate-y-0');}
});
backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

document.querySelectorAll('.ripple-btn').forEach(btn=>{
  btn.addEventListener('click',function(e){
    const ripple=document.createElement('span');
    const rect=this.getBoundingClientRect();
    const size=Math.max(rect.width,rect.height);
    ripple.className='ripple';
    ripple.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(e.clientX-rect.left-size/2)+'px;top:'+(e.clientY-rect.top-size/2)+'px';
    this.appendChild(ripple);setTimeout(()=>ripple.remove(),600);
  });
});

document.getElementById('contact-form').addEventListener('submit',async function(e){
  e.preventDefault();
  const n=document.getElementById('contact-name').value.trim();
  const em=document.getElementById('contact-email').value.trim();
  const s=document.getElementById('contact-subject').value.trim();
  const m=document.getElementById('contact-message').value.trim();
  const honey=document.getElementById('contact-honey')?.value||'';
  const succ=document.getElementById('form-success');
  const errBox=document.getElementById('form-error');
  const errTxt=document.getElementById('form-error-text');
  if(succ){succ.classList.add('hidden');succ.classList.remove('flex');}
  if(errBox){errBox.classList.add('hidden');errBox.classList.remove('flex');}
  if(!n||!em||!s||!m){
    if(errBox&&errTxt){errTxt.textContent='Please fill in all required fields.';errBox.classList.remove('hidden');errBox.classList.add('flex');}
    return;
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){
    if(errBox&&errTxt){errTxt.textContent='Please enter a valid email address.';errBox.classList.remove('hidden');errBox.classList.add('flex');}
    return;
  }
  if(honey)return;
  const btn=document.getElementById('submit-btn');
  const txt=document.getElementById('submit-text');
  txt.textContent='Sending...';btn.disabled=true;
  try{
    const response=await fetch('https://formsubmit.co/ajax/yaswanthms2002@gmail.com',{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({name:n,email:em,_replyto:em,_subject:`Portfolio Contact: ${s}`,subject:s,message:m,_template:'table'})
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok||(data.success!=='true'&&data.success!==true)){throw new Error(data.message||'Mail service unavailable');}
    if(succ){succ.classList.remove('hidden');succ.classList.add('flex');}
    this.reset();
    if(succ)setTimeout(()=>{succ.classList.add('hidden');succ.classList.remove('flex');},6000);
  }catch(err){
    const mailtoUrl=`mailto:yaswanthms2002@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(`From: ${n} (${em})\n\n${m}`)}`;
    if(errBox&&errTxt){
      errTxt.textContent='Could not send automatically. ';
      const mailLink=document.createElement('a');
      mailLink.href=mailtoUrl;
      mailLink.className='underline font-semibold';
      mailLink.textContent='Click here to send via your email app';
      errTxt.appendChild(mailLink);
      errTxt.appendChild(document.createTextNode('.'));
      errBox.classList.remove('hidden');errBox.classList.add('flex');
    }
  }finally{
    txt.textContent='Send Message';btn.disabled=false;
  }
});

window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('shadow-md',window.scrollY>20);
});

function attach3DTilt(el,maxDeg,liftPx){
  if(!el||!window.matchMedia('(pointer: fine)').matches)return;
  el.addEventListener('mousemove',(e)=>{
    const rect=el.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-0.5;
    const y=(e.clientY-rect.top)/rect.height-0.5;
    el.style.animation='none';
    el.style.transform=`rotateX(${(-y*maxDeg).toFixed(2)}deg) rotateY(${(x*maxDeg).toFixed(2)}deg) translateY(-${liftPx}px)`;
  });
  el.addEventListener('mouseleave',()=>{
    el.style.transform='';
    el.style.animation='';
  });
}

attach3DTilt(document.getElementById('hero-tilt-card'),8,4);
attach3DTilt(document.getElementById('about-3d-card'),16,6);



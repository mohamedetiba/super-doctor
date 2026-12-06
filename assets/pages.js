// shared by the inner pages: compact bar, scroll knot, reveals, tabs, message form
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const bar=$('#bar'),knot=$('#knot'),hero=$('.phero');
function onScroll(){const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  bar.classList.toggle('show',y>hero.offsetHeight-80);knot.style.width=Math.max(0,Math.min(1,y/max))*100+'%'}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
const rv=$$('.rv,.steps,.floors');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});rv.forEach(x=>io.observe(x))}else rv.forEach(x=>x.classList.add('in'));
$$('[role=tablist]').forEach(tl=>{const tabs=[...tl.querySelectorAll('button')];
  tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>{x.setAttribute('aria-selected',x===b);const p=$('#'+x.dataset.p);if(p)p.classList.toggle('on',x===b)})})});
const form=$('#form');
if(form){form.addEventListener('input',()=>$('#err').textContent='');
 form.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form));
  if(!d.n||!d.p){$('#err').textContent='اكتب الاسم ورقم الموبايل.';return}
  const m=[form.dataset.open,`الاسم: ${d.n}`,d.s?`${form.dataset.s}: ${d.s}`:'',`الموبايل: ${d.p}`,d.g?`${form.dataset.g}: ${d.g}`:''].filter(Boolean).join('\n');
  $('#msg').textContent=m;const w=$('#wa');if(w)w.href='https://wa.me/201019008123?text='+encodeURIComponent(m);$('#fields').style.display='none';$('#done').classList.add('show');
  $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(m);$('#copy').textContent='اتنسخت'}catch(_){$('#copy').textContent='حدد الرسالة وانسخها'}};
 })}

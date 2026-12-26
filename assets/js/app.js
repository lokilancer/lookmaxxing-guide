document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
  });
});

const io=new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.style.opacity=1;
      en.target.style.transform='translateY(0)';
      io.unobserve(en.target);
    }
  });
},{threshold:.12});

document.querySelectorAll('section, figure, .card').forEach(el=>{
  el.style.opacity=0;
  el.style.transform='translateY(20px)';
  el.style.transition='opacity .6s ease, transform .6s ease';
  io.observe(el);
});

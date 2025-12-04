// small interactions: active nav, read progress, counters, circle fill
document.addEventListener('DOMContentLoaded', ()=>{

  // nav active on scroll
  const links = document.querySelectorAll('.side-nav a');
  const sections = document.querySelectorAll('main .panel, main section');
  function onScroll(){
    const offset = window.scrollY + 120;
    sections.forEach(sec => {
      if(sec.offsetTop <= offset && sec.offsetTop + sec.offsetHeight > offset){
        const id = sec.id;
        links.forEach(a=> a.classList.toggle('active', a.getAttribute('href') === '#'+id));
      }
    });

    // progress
    const total = document.body.scrollHeight - window.innerHeight;
    const progress = Math.min(100, (window.scrollY/total)*100);
    document.querySelector('#readingProgress span').style.width = progress + '%';
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // circle percent draw (simple)
  document.querySelectorAll('.circle').forEach(c=>{
    const p = +c.dataset.percent || 0;
    const angle = p*3.6;
    // create conic fill via style
    c.style.background = `conic-gradient(var(--accent) ${angle}deg, rgba(255,255,255,0.06) ${angle}deg)`;
    c.querySelector('span').innerText = p + '%';
  });

  // print button
  document.getElementById('printBtn').addEventListener('click', ()=> window.print());

  // simple keyboard nav (left/right to move)
  window.addEventListener('keydown', e=>{
    if(e.key === 'ArrowDown' || e.key === ' '){ window.scrollBy({top: 600, behavior:'smooth'}) }
    if(e.key === 'ArrowUp'){ window.scrollBy({top: -600, behavior:'smooth'}) }
  });

});

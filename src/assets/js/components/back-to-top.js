/* 

    Botão de voltar ao topo, com círculo de progressão ao redor; onde completa
    a partir que passa por as seções, e completa ao chegar na última seção.


*/

const btn = document.getElementById('back-to-top');
const ring = document.querySelector('.ring-progress');
const circumference = 2 * Math.PI * 16;
ring.style.strokeDasharray = circumference;

window.addEventListener('scroll', () => {
  const progress = window.scrollY / (document.body.scrollHeight - innerHeight);
  ring.style.strokeDashoffset = circumference * (1 - progress);
  btn.classList.toggle('visible', window.scrollY > 400);
});

btn.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));   
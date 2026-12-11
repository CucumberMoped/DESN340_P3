const backToTop = document.querySelector('.back-to-top');

function toggleBackToTop() {
  const distanceFromBottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
  backToTop.classList.toggle('is-visible', distanceFromBottom < 48);
}

backToTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', toggleBackToTop);
window.addEventListener('resize', toggleBackToTop);

toggleBackToTop();
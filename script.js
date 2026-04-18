const hiddenItems = document.querySelectorAll('.hidden, .hidden-left, .hidden-right');

const showOnScroll = () => {
  hiddenItems.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      item.classList.add('show');
    }
  });
};

window.addEventListener('scroll', showOnScroll);
window.addEventListener('resize', showOnScroll);
showOnScroll();
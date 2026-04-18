/**
 * Projects carousel — Swiper (responsive, loop, custom nav)
 */
document.addEventListener('DOMContentLoaded', function () {
  var el = document.querySelector('.project-swiper');
  if (!el || typeof Swiper === 'undefined') return;

  new Swiper('.project-swiper', {
    loop: true,
    speed: 550,
    slidesPerView: 1,
    spaceBetween: 0,
    watchOverflow: true,
    navigation: {
      nextEl: '#projects-next',
      prevEl: '#projects-prev',
    },
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 4,
      },
    },
  });
});

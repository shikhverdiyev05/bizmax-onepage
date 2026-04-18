$(document).ready(function () {
    var $hero = $("#hero-slider");
    if (!$hero.length) return;

    var i = 0;
    var slides = $hero.find(".slide");

    function showSlide(index) {
      slides.removeClass("opacity-100").addClass("opacity-0");
      slides.eq(index).removeClass("opacity-0").addClass("opacity-100");
    }

    $hero.find(".next").on("click", function () {
      i = (i + 1) % slides.length;
      showSlide(i);
    });

    $hero.find(".prev").on("click", function () {
      i = (i - 1 + slides.length) % slides.length;
      showSlide(i);
    });

    setInterval(function () {
      i = (i + 1) % slides.length;
      showSlide(i);
    }, 5000);
});
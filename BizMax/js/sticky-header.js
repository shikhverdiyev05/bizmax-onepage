function stickyHeader() {
  let lastScrollTop = 0;
  let $header = $('.all_sticky_header');
  let headerHeight = $header.outerHeight();

  $(window).on("scroll", function () {
    let scrollTop = $(this).scrollTop();

    if (scrollTop > headerHeight) {
      $header.addClass("all_event_sticky");

      if (scrollTop < lastScrollTop) {
        $header.addClass("all_event_show"); // yukarı scroll → göster
      } else {
        $header.removeClass("all_event_show"); // aşağı scroll → gizle
      }
    } else {
      $header.removeClass("all_event_sticky all_event_show");
    }

    lastScrollTop = scrollTop;
  });
}

stickyHeader();
/*Content JS*/
$(document).ready(function () {
  var $status = $("#main_vis .pagingInfo");
  $status.text("1");

  $("#main_vis_slider").slick({
    slidesToShow: 1,
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 6000,
    slidesToScroll: 1,
    speed: 1000,
    arrows: true,
    appendArrows: $("#main_vis .arrows"),
    // appendDots:$('#main_vis .dots'),
    fade: true,
    pauseOnHover: false,
    // responsive: [
    //     {
    //       breakpoint: 1600,
    //       settings: {
    //         arrows : false,
    //       }
    //     },
    // ]
  });

  $(".redbar").addClass("redbar_active");
  // 초기 슬라이드 0번 줌 애니 추가
  $("#main_vis_slider").find(".slick-slide").eq(0).addClass("ani");

  $("#main_vis_slider").on(
    "afterChange",
    function (event, slick, currentSlide) {
      $(".redbar").removeClass("redbar_remove");
      $(".redbar").addClass("redbar_active");

      // index + 1
      var i = (currentSlide ? currentSlide : 0) + 1;
      $status.text(i);

      $("#main_vis_slider")
        .find(".main_slide")
        .eq(currentSlide - 1)
        .removeClass("ani");
    },
  );

  $("#main_vis_slider").on(
    "beforeChange",
    function (event, slick, currentSlide, nextSlide) {
      $(".redbar").removeClass("redbar_active");
      $(".redbar").addClass("redbar_remove");

      $("#main_vis_slider").find(".main_slide").eq(nextSlide).addClass("ani");
    },
  );

  $("#play_btn .pause").click(function () {
    $("#main_vis_slider").slick("slickPause");
    // progress
    $(".redbar").removeClass("redbar_active");
    $(".redbar").addClass("redbar_remove");

    // button icon
    $(this).css("display", "none");
    $("#play_btn .play").css("display", "flex");
  });
  $("#play_btn .play").click(function () {
    $("#main_vis_slider").slick("slickPlay");

    // progress
    $(".redbar").removeClass("redbar_remove");
    $(".redbar").addClass("redbar_active");

    // button icon
    $(this).css("display", "none");
    $("#play_btn .pause").css("display", "flex");
  });

  $("#main_vis .slick-arrow").click(function () {
    $("#main_vis_slider").slick("slickPlay");
    $("#play_btn .play").css("display", "none");
    $("#play_btn .pause").css("display", "flex");
  });
});

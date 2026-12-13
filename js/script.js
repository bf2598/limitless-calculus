/* =========================================
   Limitless - script.js (jQuery)
   1. Ready event
   2. Fade in the page title
   3. Cards lift on hover
   4. Back-to-top button
   5. Show all answers (Practice page)
   6. Footer year
   7. Gaussian integral: image fade-in and area slider (Home page)
   8. Step-by-step examples (Concepts page)
   ========================================= */

// 1. Wait until the page has loaded
$(document).ready(function () {

  // 2. Fade in the page title section
  $(".hero").hide().fadeIn(800);

  // 3. Cards lift up when you hover over them
  $(".card").hover(
    function () { $(this).addClass("lift"); },
    function () { $(this).removeClass("lift"); }
  );

  // 4. Back-to-top button: add it, show it after scrolling, scroll up when clicked
  $("body").append('<button id="top-btn">&uarr; Top</button>');

  $(window).scroll(function () {
    if ($(this).scrollTop() > 400) {
      $("#top-btn").fadeIn(300);
    } else {
      $("#top-btn").fadeOut(300);
    }
  });

  $("#top-btn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  // 5. Practice page: one button to open or close every answer
  if ($("details").length) {
    $("main").prepend('<button id="toggle-answers" class="btn">Show all answers</button>');

    $("#toggle-answers").click(function () {
      if ($(this).html() === "Show all answers") {
        $("details").attr("open", true);
        $(this).html("Hide all answers");
      } else {
        $("details").removeAttr("open");
        $(this).html("Show all answers");
      }
    });
  }

  // 6. Keep the copyright year up to date
  $(".year").html(new Date().getFullYear());
  $("footer a").css("font-weight", "600");

  // 7. Home page: fade in the integral image and add a slider that finds the area
  if ($("#bell-img").length) {

    // Hide the image, then fade it in the first time it is scrolled into view
    $("#bell-img").css("opacity", 0);

    function showBellImage() {
      const bottomOfScreen = $(window).scrollTop() + $(window).height();
      if (bottomOfScreen > $("#bell-img").offset().top + 100) {
        $("#bell-img").animate({ opacity: 1 }, 800);
        $(window).off("scroll", showBellImage);
      }
    }
    $(window).on("scroll", showBellImage);
    showBellImage();

    // Add up 1000 thin rectangles under e^(-x^2), from -b to b
    function bellArea(b) {
      const width = (2 * b) / 1000;
      let area = 0;
      for (let i = 0; i < 1000; i++) {
        const x = -b + (i + 0.5) * width;
        area += Math.exp(-x * x) * width;
      }
      return area;
    }

    $("#bell-text").append(
      '<label for="bell-slider">Drag to widen the area:</label>' +
      '<input type="range" id="bell-slider" min="0.1" max="3" step="0.1" value="1">' +
      '<p class="formula" id="bell-result"></p>'
    );

    // Update the answer every time the slider moves
    $("#bell-slider").on("input", function () {
      const b = Number($(this).val());
      $("#bell-result").html(
        "Area from &minus;" + b + " to " + b + " &asymp; <strong>" + bellArea(b).toFixed(3) + "</strong>" +
        "<br>Total area: &radic;&pi; &asymp; 1.772"
      );
    }).trigger("input");
  }

  // 8. Concepts page: hide the steps of each example, then show them one at a time
  $(".example").each(function () {
    const steps = $(this).find(".steps li");
    const button = $('<button class="btn step-btn">Show first step</button>');
    let shown = 0;

    steps.hide();
    $(this).append(button);

    button.click(function () {
      if (shown === steps.length) {
        // Every step is showing, so start over
        steps.hide();
        shown = 0;
        button.html("Show first step");
      } else {
        steps.eq(shown).fadeIn(400);
        shown++;
        button.html(shown === steps.length ? "Start over" : "Show next step");
      }
    });
  });

});
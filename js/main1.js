$(document).ready(function () {
    $(".hero-img").animate(
        { opacity: 1, top: "0" },
        {
            duration: 800,
            step: function () {
                $(this).css("transform", "translateY(0)");
            }
        }
    );

    $(".hero-content").delay(300).animate(
        { opacity: 1 },
        {
            duration: 800,
            step: function () {
                $(this).css("transform", "translateY(0)");
            }
        }
    );
});


// owlCarousel---------------------------------------

$(document).ready(function () {
    $(".owl-carousel").owlCarousel({
        loop: true,
        margin: 10,
        // nav: true,
        ToggleEvent: true,

        autoplay: true,
        autoplayTimeout: 3000,
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            800: { items: 3 },
            900: { items: 4 },
            1200: { items: 5 }



        }
    });
});


$(document).ready(function () {
    console.log("Login Page Loaded");

    // Scroll to top when logo clicked
    $('.navbar-brand').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 'slow');
    });

    // Smooth scroll for navbar links
    $('.navbar-nav a').on('click', function (e) {
        if (this.hash !== "") {
            e.preventDefault();
            const target = this.hash;

            $('html, body').animate(
                { scrollTop: $(target).offset().top - 70 },
                800
            );
        }
    });

    // Back to Top Button
    let backToTop = document.getElementById("backToTop");

    window.onscroll = function () {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    };

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

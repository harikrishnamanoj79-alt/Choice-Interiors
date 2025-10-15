$(document).ready(function () {
    console.log("Website Loaded");

    // Scroll to top when logo clicked
    $('.navbar-brand').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 'slow');
    });

    // Navbar background change on scroll
    $(window).on('scroll', function () {
        if ($(window).scrollTop() > 50) {
            $('.custom-navbar').addClass('scrolled');
        } else {
            $('.custom-navbar').removeClass('scrolled');
        }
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

    // Highlight active nav link while scrolling
    $(window).on('scroll', function () {
        let scrollPos = $(document).scrollTop() + 100;

        $('.navbar-nav a').each(function () {
            let section = $($(this).attr('href'));
            if (section.length) {
                if (
                    scrollPos >= section.offset().top &&
                    scrollPos < section.offset().top + section.outerHeight()
                ) {
                    $('.navbar-nav a').removeClass('active');
                    $(this).addClass('active');
                }
            }
        });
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

    // Fade-in elements on scroll
    const faders = document.querySelectorAll('.fade-in');

    const options = { threshold: 0.2 };

    const appearOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // animate only once
            }
        });
    }, options);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});

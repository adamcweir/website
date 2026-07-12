(function () {
    var root = document.querySelector("[data-testimonials]");
    if (!root) return;

    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-testimonial]"));
    if (slides.length < 2) return;

    var prevBtn = root.querySelector("[data-testimonial-prev]");
    var nextBtn = root.querySelector("[data-testimonial-next]");
    var dots = Array.prototype.slice.call(root.querySelectorAll("[data-testimonial-dot]"));
    var status = root.querySelector("[data-testimonial-status]");
    var index = 0;
    var timer = null;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var intervalMs = 8000;

    function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach(function (slide, n) {
            var active = n === index;
            slide.hidden = !active;
            if (dots[n]) {
                dots[n].setAttribute("aria-current", active ? "true" : "false");
            }
        });
        if (status) {
            status.textContent = "Testimonial " + (index + 1) + " of " + slides.length;
        }
    }

    function next() {
        show(index + 1);
    }

    function prev() {
        show(index - 1);
    }

    function stop() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function start() {
        if (reducedMotion || slides.length < 2) return;
        stop();
        timer = setInterval(next, intervalMs);
    }

    if (prevBtn) prevBtn.addEventListener("click", function () {
        prev();
        start();
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
        next();
        start();
    });

    dots.forEach(function (dot, n) {
        dot.addEventListener("click", function () {
            show(n);
            start();
        });
    });

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", function (event) {
        if (!root.contains(event.relatedTarget)) start();
    });

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop();
        else start();
    });

    show(0);
    start();
})();

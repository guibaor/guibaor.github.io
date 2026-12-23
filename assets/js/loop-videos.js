// Loads and plays thumbnail videos only while they are on screen.
// Visitors who prefer reduced motion see the still poster instead.
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                // play() rejects if the browser blocks autoplay; the poster stays visible.
                entry.target.play().catch(function () {});
            } else {
                entry.target.pause();
            }
        });
    });

    document.querySelectorAll('.loop-video').forEach(function (video) {
        observer.observe(video);
    });
})();

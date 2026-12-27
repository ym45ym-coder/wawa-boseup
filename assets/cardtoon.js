const cardtoon = document.querySelector("[data-cardtoon]");

if (cardtoon) {
    const track = cardtoon.querySelector(".cardtoon-track");
    const slides = Array.from(track.querySelectorAll(".cardtoon-slide"));
    const previous = cardtoon.querySelector(".cardtoon-arrow-prev");
    const next = cardtoon.querySelector(".cardtoon-arrow-next");
    let scrollFrame = 0;

    const currentIndex = () => {
        const center = track.scrollLeft + track.clientWidth / 2;
        return slides.reduce((closest, slide, index) => {
            const distance = Math.abs(slide.offsetLeft + slide.clientWidth / 2 - center);
            return distance < closest.distance ? { index, distance } : closest;
        }, { index: 0, distance: Infinity }).index;
    };

    const updateArrows = () => {
        const index = currentIndex();
        previous.disabled = index === 0;
        next.disabled = index === slides.length - 1;
    };

    const goTo = (index) => {
        const slide = slides[Math.max(0, Math.min(index, slides.length - 1))];
        if (!slide) return;
        track.scrollTo({
            left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
            behavior: "smooth"
        });
    };

    previous.addEventListener("click", () => goTo(currentIndex() - 1));
    next.addEventListener("click", () => goTo(currentIndex() + 1));

    track.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        goTo(currentIndex() + (event.key === "ArrowRight" ? 1 : -1));
    });

    track.addEventListener("scroll", () => {
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(updateArrows);
    }, { passive: true });

    window.addEventListener("resize", updateArrows);
    updateArrows();
}

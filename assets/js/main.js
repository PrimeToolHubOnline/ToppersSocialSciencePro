document.addEventListener("DOMContentLoaded", () => {

    const mobileToggle = document.querySelector(".mobile-toggle");
    const nav = document.querySelector(".nav");
    const header = document.querySelector(".header");

    if (mobileToggle) {
        mobileToggle.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

    window.addEventListener("scroll", () => {

        if (window.scrollY > 20) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    });

});
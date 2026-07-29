/* ==========================================
   TopperSocialSciencePro
   Mobile Menu
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const menu = document.querySelector(".tss-mobile-menu");

    const overlay = document.querySelector(".tss-mobile-overlay");

    const openButton = document.querySelector(".tss-menu-btn");

    const closeButton = document.querySelector(".tss-mobile-close");

    if (!menu || !overlay || !openButton || !closeButton) {

        return;

    }

    function openMenu() {

        menu.classList.add("open");

        overlay.classList.add("open");

        document.body.style.overflow = "hidden";

    }

    function closeMenu() {

        menu.classList.remove("open");

        overlay.classList.remove("open");

        document.body.style.overflow = "";

    }

    openButton.addEventListener("click", openMenu);

    closeButton.addEventListener("click", closeMenu);

    overlay.addEventListener("click", closeMenu);

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

});
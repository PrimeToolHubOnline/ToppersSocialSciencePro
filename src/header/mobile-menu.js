/*==================================================
TopperSocialSciencePro
Mobile Menu
Version : 1.0.0
==================================================*/

(() => {

    "use strict";

    const menu = document.querySelector(".tss-mobile-menu");

    const panel = menu?.querySelector(".tss-mobile-panel");

    const overlay = menu?.querySelector(".tss-mobile-overlay");

    const closeButton = menu?.querySelector(".tss-mobile-close");

    const openButton = document.querySelector(".tss-mobile-toggle");

    if (!menu || !panel || !openButton) {

        return;

    }

    /*=========================================
      Open Menu
    =========================================*/

    const openMenu = () => {

        menu.classList.add("is-open");

        menu.setAttribute(

            "aria-hidden",

            "false"

        );

        openButton.classList.add("is-active");

        openButton.setAttribute(

            "aria-expanded",

            "true"

        );

        document.body.style.overflow = "hidden";

        closeButton?.focus();

    };

    /*=========================================
      Close Menu
    =========================================*/

    const closeMenu = () => {

        menu.classList.remove("is-open");

        menu.setAttribute(

            "aria-hidden",

            "true"

        );

        openButton.classList.remove("is-active");

        openButton.setAttribute(

            "aria-expanded",

            "false"

        );

        document.body.style.overflow = "";

        openButton.focus();

    };

    /*=========================================
      Event Listeners
    =========================================*/

    openButton.addEventListener(

        "click",

        openMenu

    );

    closeButton?.addEventListener(

        "click",

        closeMenu

    );

    overlay?.addEventListener(

        "click",

        closeMenu

    );

    /*=========================================
      ESC Key
    =========================================*/

    document.addEventListener(

        "keydown",

        event => {

            if (

                event.key === "Escape" &&
                menu.classList.contains("is-open")

            ) {

                closeMenu();

            }

        }

    );

    /*=========================================
      Close on Navigation
    =========================================*/

    menu.querySelectorAll(

        'a[href^="#"]'

    ).forEach(link => {

        link.addEventListener(

            "click",

            event => {

                const target = document.querySelector(

                    link.getAttribute("href")

                );

                if (!target) {

                    return;

                }

                event.preventDefault();

                target.scrollIntoView({

                    behavior:"smooth",

                    block:"start"

                });

                closeMenu();

            }

        );

    });

    /*=========================================
      Focus Trap
    =========================================*/

    const focusable = () => [

        ...menu.querySelectorAll(

            'a,button,[tabindex]:not([tabindex="-1"])'

        )

    ];

    menu.addEventListener(

        "keydown",

        event => {

            if (

                event.key !== "Tab" ||

                !menu.classList.contains("is-open")

            ) {

                return;

            }

            const elements = focusable();

            const first = elements[0];

            const last = elements[elements.length - 1];

            if (

                event.shiftKey &&

                document.activeElement === first

            ) {

                event.preventDefault();

                last.focus();

            }

            else if (

                !event.shiftKey &&

                document.activeElement === last

            ) {

                event.preventDefault();

                first.focus();

            }

        }

    );

})();
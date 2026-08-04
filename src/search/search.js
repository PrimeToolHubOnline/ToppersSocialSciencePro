/*==================================================
TopperSocialSciencePro
Search Overlay
Version : 1.0.0
==================================================*/

(() => {

    "use strict";

    const overlay = document.querySelector(".tss-search-overlay");

    if (!overlay) {

        return;

    }

    const modal = overlay.querySelector(".tss-search-modal");

    const backdrop = overlay.querySelector(".tss-search-backdrop");

    const closeButton = overlay.querySelector(".tss-search-close");

    const input = overlay.querySelector(".tss-search-input");

    const searchButtons = document.querySelectorAll(

        ".tss-search-button"

    );

    /*=========================================
      Open Search
    =========================================*/

    const openSearch = () => {

        overlay.classList.add("is-open");

        overlay.setAttribute(

            "aria-hidden",

            "false"

        );

        document.body.style.overflow = "hidden";

        requestAnimationFrame(() => {

            input?.focus();

        });

    };

    /*=========================================
      Close Search
    =========================================*/

    const closeSearch = () => {

        overlay.classList.remove("is-open");

        overlay.setAttribute(

            "aria-hidden",

            "true"

        );

        document.body.style.overflow = "";

    };

    /*=========================================
      Open Events
    =========================================*/

    searchButtons.forEach(button => {

        button.addEventListener(

            "click",

            openSearch

        );

    });

    document.addEventListener(

        "tss:search",

        openSearch

    );

    /*=========================================
      Close Events
    =========================================*/

    closeButton?.addEventListener(

        "click",

        closeSearch

    );

    backdrop?.addEventListener(

        "click",

        closeSearch

    );

    /*=========================================
      Escape Key
    =========================================*/

    document.addEventListener(

        "keydown",

        event => {

            if (

                event.key === "Escape" &&

                overlay.classList.contains("is-open")

            ) {

                closeSearch();

            }

        }

    );

    /*=========================================
      Focus Trap
    =========================================*/

    const getFocusable = () => [

        ...overlay.querySelectorAll(

            'a,button,input,[tabindex]:not([tabindex="-1"])'

        )

    ];

    overlay.addEventListener(

        "keydown",

        event => {

            if (

                event.key !== "Tab" ||

                !overlay.classList.contains("is-open")

            ) {

                return;

            }

            const focusable = getFocusable();

            if (!focusable.length) {

                return;

            }

            const first = focusable[0];

            const last = focusable[focusable.length - 1];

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

    /*=========================================
      Prevent Modal Close
    =========================================*/

    modal?.addEventListener(

        "click",

        event => {

            event.stopPropagation();

        }

    );

    /*=========================================
      Search Submit
    =========================================*/

    overlay.querySelector(

        ".tss-search-form"

    )?.addEventListener(

        "submit",

        () => {

            closeSearch();

        }

    );

})();
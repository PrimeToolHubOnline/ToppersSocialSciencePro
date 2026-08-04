/*==================================================
TopperSocialSciencePro
Application Layout
Version : 1.0.0
==================================================*/

(() => {

    "use strict";

    /*=========================================
      Application
    =========================================*/

    const app = {

        page: document.body.dataset.page || "default",

        initialized: false

    };

    /*=========================================
      Initialize
    =========================================*/

    const initialize = () => {

        if (app.initialized) {

            return;

        }

        app.initialized = true;

        document.documentElement.classList.add(

            "tss-ready"

        );

        initializePage();

        bindGlobalEvents();

    };

    /*=========================================
      Page Detection
    =========================================*/

    const initializePage = () => {

        switch (app.page) {

            case "homepage":

                console.info(

                    "Homepage initialized."

                );

                break;

            case "post":

                console.info(

                    "Post initialized."

                );

                break;

            case "archive":

                console.info(

                    "Archive initialized."

                );

                break;

            case "search":

                console.info(

                    "Search initialized."

                );

                break;

            case "404":

                console.info(

                    "404 page initialized."

                );

                break;

            default:

                console.info(

                    "Default layout."

                );

        }

    };

    /*=========================================
      Global Events
    =========================================*/

    const bindGlobalEvents = () => {

        window.addEventListener(

            "resize",

            debounce(

                () => {

                    document.dispatchEvent(

                        new Event(

                            "tss:resize"

                        )

                    );

                },

                150

            ),

            {

                passive: true

            }

        );

        document.addEventListener(

            "visibilitychange",

            () => {

                document.body.classList.toggle(

                    "tss-hidden",

                    document.hidden

                );

            }

        );

    };

    /*=========================================
      Debounce Utility
    =========================================*/

    const debounce = (callback, delay) => {

        let timer;

        return (...args) => {

            clearTimeout(timer);

            timer = setTimeout(

                () => callback(...args),

                delay

            );

        };

    };

    /*=========================================
      Start
    =========================================*/

    if (

        document.readyState === "loading"

    ) {

        document.addEventListener(

            "DOMContentLoaded",

            initialize

        );

    } else {

        initialize();

    }

})();
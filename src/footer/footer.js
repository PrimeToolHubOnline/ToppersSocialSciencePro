/*==================================================
TopperSocialSciencePro
Global Footer
Version : 1.0.0
==================================================*/

(() => {

    "use strict";

    const footer = document.querySelector(".tss-footer");

    if (!footer) {

        return;

    }

    const backToTop = footer.querySelector(

        ".tss-back-to-top"

    );

    const newsletterForm = footer.querySelector(

        ".tss-footer-newsletter"

    );

    /*=========================================
      Back To Top Visibility
    =========================================*/

    const updateBackToTop = () => {

        if (window.scrollY > 500) {

            backToTop?.classList.add(

                "is-visible"

            );

        }

        else {

            backToTop?.classList.remove(

                "is-visible"

            );

        }

    };

    updateBackToTop();

    window.addEventListener(

        "scroll",

        updateBackToTop,

        {

            passive:true

        }

    );

    /*=========================================
      Scroll To Top
    =========================================*/

    backToTop?.addEventListener(

        "click",

        () => {

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        }

    );

    /*=========================================
      Newsletter
    =========================================*/

    newsletterForm?.addEventListener(

        "submit",

        event => {

            const input = newsletterForm.querySelector(

                'input[type="email"]'

            );

            if (

                !input ||

                !input.value.trim()

            ){

                event.preventDefault();

                input?.focus();

                return;

            }

            newsletterForm.classList.add(

                "is-submitting"

            );

        }

    );

    /*=========================================
      Reveal Footer
    =========================================*/

    if (

        "IntersectionObserver" in window

    ){

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (

                        entry.isIntersecting

                    ){

                        footer.classList.add(

                            "is-visible"

                        );

                    }

                });

            },

            {

                threshold:.15

            }

        );

        observer.observe(

            footer

        );

    }

    /*=========================================
      Keyboard Shortcut
    =========================================*/

    document.addEventListener(

        "keydown",

        event => {

            if (

                event.key === "Home" &&

                event.altKey

            ){

                event.preventDefault();

                window.scrollTo({

                    top:0,

                    behavior:"smooth"

                });

            }

        }

    );

    /*=========================================
      Footer Links
    =========================================*/

    footer.querySelectorAll(

        'a[href^="#"]'

    ).forEach(link => {

        link.addEventListener(

            "click",

            event => {

                const target = document.querySelector(

                    link.getAttribute("href")

                );

                if (!target){

                    return;

                }

                event.preventDefault();

                target.scrollIntoView({

                    behavior:"smooth",

                    block:"start"

                });

            }

        );

    });

    /*=========================================
      Focus Management
    =========================================*/

    footer.querySelectorAll(

        "a,button,input"

    ).forEach(element => {

        element.addEventListener(

            "focus",

            () => {

                footer.classList.add(

                    "is-focused"

                );

            }

        );

        element.addEventListener(

            "blur",

            () => {

                footer.classList.remove(

                    "is-focused"

                );

            }

        );

    });

})();
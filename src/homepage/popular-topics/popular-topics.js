/*==================================================
TopperSocialSciencePro
Homepage : Popular Topics
Version  : 1.0.0
==================================================*/

(() => {

    "use strict";

    const section = document.querySelector(".tss-popular-topics");

    if (!section) {

        return;

    }

    /*=========================================
      Reveal
    =========================================*/

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {

                        return;

                    }

                    section.classList.add("is-visible");

                    observer.unobserve(section);

                });

            },

            {

                threshold:0.15

            }

        );

        observer.observe(section);

    }
    else{

        section.classList.add("is-visible");

    }

    /*=========================================
      Keyboard Support
    =========================================*/

    section.querySelectorAll(".tss-topic-link").forEach(link => {

        link.addEventListener("keydown", event => {

            if (

                event.key !== "Enter" &&

                event.key !== " "

            ){

                return;

            }

            event.preventDefault();

            link.click();

        });

    });

})();
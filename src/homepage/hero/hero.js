/*==================================================
TopperSocialSciencePro
Homepage : Hero
Version  : 1.0.0
==================================================*/

(() => {

    "use strict";

    const hero = document.querySelector(".tss-hero");

    if (!hero) {

        return;

    }

    /*=========================================
      Reveal
    =========================================*/

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        hero.classList.add("is-visible");

                        observer.unobserve(hero);

                    }

                });

            },

            {

                threshold:0.15

            }

        );

        observer.observe(hero);

    }
    else{

        hero.classList.add("is-visible");

    }

    /*=========================================
      Smooth Scroll
    =========================================*/

    hero.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(

                link.getAttribute("href")

            );

            if(!target){

                return;

            }

            event.preventDefault();

            target.scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

        });

    });

})();
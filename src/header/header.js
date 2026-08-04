/*==================================================
TopperSocialSciencePro
Header
Version : 1.0.0
==================================================*/

(() => {

    "use strict";

    const header = document.querySelector(".tss-header");

    if (!header) {

        return;

    }

    const mobileToggle = header.querySelector(".tss-mobile-toggle");

    const navigation = header.querySelector(".tss-header-nav");

    const searchButton = header.querySelector(".tss-search-button");

    const themeButton = header.querySelector(".tss-theme-button");

    /*=========================================
      Sticky Header
    =========================================*/

    const updateHeader = () => {

        if (window.scrollY > 20) {

            header.classList.add("is-scrolled");

        } else {

            header.classList.remove("is-scrolled");

        }

    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {

        passive:true

    });

    /*=========================================
      Mobile Navigation
    =========================================*/

    if (mobileToggle && navigation) {

        mobileToggle.addEventListener("click", () => {

            navigation.classList.toggle("is-open");

            mobileToggle.classList.toggle("is-active");

            const expanded =
                mobileToggle.getAttribute("aria-expanded") === "true";

            mobileToggle.setAttribute(

                "aria-expanded",

                String(!expanded)

            );

        });

    }

    /*=========================================
      Smooth Anchor Scroll
    =========================================*/

    header.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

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

            if (

                navigation &&
                navigation.classList.contains("is-open")

            ) {

                navigation.classList.remove("is-open");

                mobileToggle?.classList.remove("is-active");

                mobileToggle?.setAttribute(

                    "aria-expanded",

                    "false"

                );

            }

        });

    });

    /*=========================================
      Theme Toggle
    =========================================*/

    if (themeButton) {

        const STORAGE_KEY = "tss-theme";

        const applyTheme = theme => {

            document.documentElement.setAttribute(

                "data-theme",

                theme

            );

            themeButton.textContent =
                theme === "dark" ? "☀️" : "🌙";
        };

        const savedTheme =
            localStorage.getItem(STORAGE_KEY);

        if (savedTheme) {

            applyTheme(savedTheme);

        }

        themeButton.addEventListener("click", () => {

            const current =
                document.documentElement.getAttribute("data-theme") ||
                "light";

            const next =
                current === "dark"
                    ? "light"
                    : "dark";

            applyTheme(next);

            localStorage.setItem(

                STORAGE_KEY,

                next

            );

        });

    }

    /*=========================================
      Search Button
    =========================================*/

    if (searchButton) {

        searchButton.addEventListener("click", () => {

            document.dispatchEvent(

                new CustomEvent(

                    "tss:search"

                )

            );

        });

    }

    /*=========================================
      Active Navigation
    =========================================*/

    const sections = [

        ...document.querySelectorAll("section[id]")

    ];

    if (sections.length) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {

                        return;

                    }

                    const id = entry.target.id;

                    header
                        .querySelectorAll(".tss-header-menu a")
                        .forEach(link => {

                            link.removeAttribute("aria-current");

                            if (

                                link.getAttribute("href") ===
                                "#" + id

                            ) {

                                link.setAttribute(

                                    "aria-current",

                                    "page"

                                );

                            }

                        });

                });

            },

            {

                threshold:0.5

            }

        );

        sections.forEach(section => {

            observer.observe(section);

        });

    }

})();
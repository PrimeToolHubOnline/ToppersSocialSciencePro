/*==================================================
TopperSocialSciencePro
Sidebar
Version : 1.0.0
==================================================*/

(() => {

    "use strict";

    const sidebar = document.querySelector(".tss-sidebar");

    if (!sidebar) {

        return;

    }

    const widgets = [

        ...sidebar.querySelectorAll(".tss-widget")

    ];

    /*=========================================
      Reveal Animation
    =========================================*/

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {

                        return;

                    }

                    entry.target.classList.add(

                        "is-visible"

                    );

                    revealObserver.unobserve(

                        entry.target

                    );

                });

            },

            {

                threshold:.15

            }

        );

        widgets.forEach(widget => {

            revealObserver.observe(widget);

        });

    }
    else{

        widgets.forEach(widget => {

            widget.classList.add("is-visible");

        });

    }

    /*=========================================
      Sticky Offset
    =========================================*/

    const updateStickyOffset = () => {

        const header = document.querySelector(

            ".tss-header"

        );

        const inner = sidebar.querySelector(

            ".tss-sidebar-inner"

        );

        if (!header || !inner) {

            return;

        }

        inner.style.top =

            `${header.offsetHeight + 24}px`;

    };

    updateStickyOffset();

    window.addEventListener(

        "resize",

        updateStickyOffset,

        {

            passive:true

        }

    );

    /*=========================================
      Active Widget
    =========================================*/

    widgets.forEach(widget => {

        widget.addEventListener(

            "mouseenter",

            () => {

                widgets.forEach(item => {

                    item.classList.remove(

                        "is-active"

                    );

                });

                widget.classList.add(

                    "is-active"

                );

            }

        );

    });

    sidebar.addEventListener(

        "mouseleave",

        () => {

            widgets.forEach(widget => {

                widget.classList.remove(

                    "is-active"

                );

            });

        }

    );

    /*=========================================
      Smooth Anchors
    =========================================*/

    sidebar.querySelectorAll(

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

            }

        );

    });

    /*=========================================
      Search Focus
    =========================================*/

    const searchInput = sidebar.querySelector(

        '.tss-sidebar-search input'

    );

    searchInput?.addEventListener(

        "focus",

        () => {

            sidebar.classList.add(

                "search-active"

            );

        }

    );

    searchInput?.addEventListener(

        "blur",

        () => {

            sidebar.classList.remove(

                "search-active"

            );

        }

    );

    /*=========================================
      Keyboard Support
    =========================================*/

    sidebar.querySelectorAll(

        "a,button,input"

    ).forEach(element => {

        element.addEventListener(

            "keydown",

            event => {

                if (

                    event.key === "Enter" &&

                    element.tagName !== "INPUT"

                ) {

                    element.click();

                }

            }

        );

    });

})();


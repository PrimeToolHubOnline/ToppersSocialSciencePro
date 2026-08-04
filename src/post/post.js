/*==================================================
TopperSocialSciencePro
Single Post
Version : 1.0.0
==================================================*/

(() => {

    "use strict";

    const post = document.querySelector(".tss-post");

    if (!post) {

        return;

    }

    const tocLinks = [

        ...post.querySelectorAll(

            ".tss-post-toc a"

        )

    ];

    const sections = tocLinks

        .map(link =>

            document.querySelector(

                link.getAttribute("href")

            )

        )

        .filter(Boolean);

    /*=========================================
      Smooth Scroll
    =========================================*/

    tocLinks.forEach(link => {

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
      Active TOC
    =========================================*/

    if (

        "IntersectionObserver" in window &&

        sections.length

    ){

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting){

                        return;

                    }

                    tocLinks.forEach(link => {

                        link.removeAttribute(

                            "aria-current"

                        );

                    });

                    const active = tocLinks.find(

                        link =>

                            link.getAttribute("href") ===

                            "#" + entry.target.id

                    );

                    active?.setAttribute(

                        "aria-current",

                        "location"

                    );

                });

            },

            {

                threshold:.45

            }

        );

        sections.forEach(section => {

            observer.observe(section);

        });

    }

    /*=========================================
      Reading Progress
    =========================================*/

    const progress = document.createElement(

        "div"

    );

    progress.className =

        "tss-reading-progress";

    document.body.appendChild(progress);

    const updateProgress = () => {

        const article =

            post.getBoundingClientRect();

        const total =

            article.height - window.innerHeight;

        const current =

            Math.min(

                Math.max(

                    -article.top,

                    0

                ),

                total

            );

        const percent =

            total > 0

                ? (current / total) * 100

                : 0;

        progress.style.width =

            percent + "%";

    };

    updateProgress();

    window.addEventListener(

        "scroll",

        updateProgress,

        {

            passive:true

        }

    );

    /*=========================================
      Copy Heading Link
    =========================================*/

    post.querySelectorAll(

        ".tss-post-content h2"

    ).forEach(heading => {

        if (!heading.id){

            return;

        }

        heading.style.cursor =

            "pointer";

        heading.title =

            "Copy link";

        heading.addEventListener(

            "click",

            async () => {

                try{

                    await navigator.clipboard.writeText(

                        location.origin +

                        location.pathname +

                        "#" +

                        heading.id

                    );

                }

                catch(error){

                    console.warn(error);

                }

            }

        );

    });

    /*=========================================
      Share Buttons
    =========================================*/

    post.querySelectorAll(

        ".tss-post-share a"

    ).forEach(button => {

        button.addEventListener(

            "click",

            event => {

                event.preventDefault();

                if (

                    navigator.share

                ){

                    navigator.share({

                        title:

                            document.title,

                        text:

                            document.title,

                        url:

                            location.href

                    });

                }

                else{

                    navigator.clipboard.writeText(

                        location.href

                    );

                }

            }

        );

    });

    /*=========================================
      Lazy Images
    =========================================*/

    post.querySelectorAll(

        "img"

    ).forEach(image => {

        image.loading =

            "lazy";

        image.decoding =

            "async";

    });

})();
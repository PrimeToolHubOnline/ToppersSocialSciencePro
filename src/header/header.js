/*
==================================================
TopperSocialSciencePro
Component : Header
File      : header.js

Version   : 1.0.0
Author    : Nandan Verma
License   : MIT

Description:
Sticky header, mobile navigation, search,
and dark mode interactions.
==================================================
*/

/*
==================================================
Sticky Header
==================================================
*/

const header = document.getElementById("tss-header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});
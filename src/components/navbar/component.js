/*
========================================
TopperSocialSciencePro Navbar
Version: 1.0.0
========================================
*/

const navbar = document.querySelector(".tssp-navbar");

function updateNavbarShadow() {

    if (window.scrollY > 10) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateNavbarShadow);

updateNavbarShadow();

/*
========================================
Dropdown Menu
========================================
*/

const dropdowns = document.querySelectorAll(".tssp-navbar__dropdown");

dropdowns.forEach(dropdown => {

    const button = dropdown.querySelector(".tssp-navbar__dropdown-toggle");

    button.addEventListener("click", function (event) {

        event.preventDefault();

        // Close all other dropdowns
        dropdowns.forEach(item => {

            if (item !== dropdown) {

                item.classList.remove("open");

                item
                    .querySelector(".tssp-navbar__dropdown-toggle")
                    .setAttribute("aria-expanded", "false");

            }

        });

        // Toggle current dropdown
        dropdown.classList.toggle("open");

        button.setAttribute(
            "aria-expanded",
            dropdown.classList.contains("open")
        );

    });

});
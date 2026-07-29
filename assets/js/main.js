document.addEventListener("DOMContentLoaded", () => {

    const mobileToggle = document.querySelector(".mobile-toggle");
    const nav = document.querySelector(".nav");
    const header = document.querySelector(".header");

    if (mobileToggle) {
        mobileToggle.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

    window.addEventListener("scroll", () => {

        if (window.scrollY > 20) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    });

    const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

    });

}

});

document.querySelectorAll(".mcq-card").forEach(card => {

    const options = card.querySelectorAll(".mcq-option");
    const result = card.querySelector(".mcq-result");

    options.forEach(option => {

        option.addEventListener("click", () => {

            options.forEach(o => {

                o.classList.remove("correct-answer");
                o.classList.remove("wrong-answer");

            });

            if(option.dataset.correct){

                option.classList.add("correct-answer");
                result.textContent = "✅ Correct! Well done.";

            }else{

                option.classList.add("wrong-answer");

                card.querySelector("[data-correct]")
                    .classList.add("correct-answer");

                result.textContent = "❌ Incorrect. Try again.";

            }

        });

    });

});

/* ==========================================================
   Interactive MCQ
========================================================== */

document.querySelectorAll(".mcq-card").forEach(card => {

    const options = card.querySelectorAll(".mcq-option");
    const result = card.querySelector(".mcq-result");

    options.forEach(option => {

        option.addEventListener("click", () => {

            options.forEach(item => {

                item.classList.remove("correct-answer");
                item.classList.remove("wrong-answer");

            });

            if(option.dataset.correct){

                option.classList.add("correct-answer");

                if(result){
                    result.textContent = "✅ Correct Answer!";
                }

            }else{

                option.classList.add("wrong-answer");

                const correct =
                    card.querySelector("[data-correct]");

                if(correct){
                    correct.classList.add("correct-answer");
                }

                if(result){
                    result.textContent =
                    "❌ Incorrect. Please review the chapter.";
                }

            }

        });

    });

});
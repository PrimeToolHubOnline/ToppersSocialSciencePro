"use strict";

const searchInput =
document.querySelector(".tssp-search__input");

const clearButton =
document.querySelector(".tssp-search__clear");

searchInput.addEventListener("input",()=>{

    clearButton.style.display =
        searchInput.value ? "block" : "none";

});

clearButton.addEventListener("click",()=>{

    searchInput.value="";

    clearButton.style.display="none";

    searchInput.focus();

});
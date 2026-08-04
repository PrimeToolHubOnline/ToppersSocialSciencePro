"use strict";

/*
Chip Component

Version: 1.0.0
*/

const chips =
document.querySelectorAll(".tssp-chip");

chips.forEach(chip=>{

chip.addEventListener("click",()=>{

chips.forEach(c=>
c.classList.remove("tssp-chip--active"));

chip.classList.add("tssp-chip--active");

});

});
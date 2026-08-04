/*======================================
TopperSocialSciencePro

Button Component
======================================*/

"use strict";

/*
Simple Loading Helper
*/

function setButtonLoading(button, loading){

    if(!button) return;

    if(loading){

        button.disabled = true;

        button.dataset.original = button.innerHTML;

        button.innerHTML =

            '<span>Loading...</span>';

    }else{

        button.disabled = false;

        button.innerHTML =

            button.dataset.original;

    }

}
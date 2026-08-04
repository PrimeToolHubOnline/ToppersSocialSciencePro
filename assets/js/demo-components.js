"use strict";

/*
========================================
TopperSocialSciencePro Design System
Demo Portal
========================================
*/

/*
----------------------------------------
Roadmap Goal
----------------------------------------
*/

const roadmapTotal = 35;

/*
----------------------------------------
Component Registry
----------------------------------------
*/

const components = [

    {
        name: "Button",
        version: "1.0.0",
        status: "approved",
        category: "Foundation",
        responsive: true,
        accessible: true
    },

    {
        name: "Search",
        version: "1.0.0",
        status: "approved",
        category: "Forms",
        responsive: true,
        accessible: true
    },

    {
        name: "Badge",
        version: "1.0.0",
        status: "approved",
        category: "Data Display",
        responsive: true,
        accessible: true
    },

    {
        name: "Subject Card",
        version: "1.0.0",
        status: "approved",
        category: "Content",
        responsive: true,
        accessible: true
    },

    {
        name: "Lesson Card",
        version: "1.0.0",
        status: "approved",
        category: "Content",
        responsive: true,
        accessible: true
    },

    {
        name: "Chip",
        version: "0.1.0",
        status: "approved",
        category: "Foundation",
        responsive: true,
        accessible: true
    },

    {
        name: "Navbar",
        version: "0.1.0",
        status: "planned",
        category: "Navigation",
        responsive: false,
        accessible: false
    }

];

/*
----------------------------------------
Calculate Progress
----------------------------------------
*/

const approvedComponents =
components.filter(component =>
component.status === "approved").length;

const progress =
(approvedComponents / roadmapTotal) * 100;

/*
----------------------------------------
Update Dashboard
----------------------------------------
*/

document.getElementById("progress-text").textContent =
`${approvedComponents} of ${roadmapTotal} Components Complete`;

document.getElementById("progress-fill").style.width =
`${progress}%`;
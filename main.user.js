// ==UserScript==
// @name         Vine Infinite Loading Fix
// @namespace    http://tampermonkey.net/
// @version      1.1
// @updateURL    https://raw.githubusercontent.com/Christof121/VineFetchFix/main/main.user.js
// @downloadURL  https://raw.githubusercontent.com/Christof121/VineFetchFix/main/main.user.js
// @description  Fixing the infinite Loading Wheel - Idea and Original Code by https://github.com/FMaz008/VineHelper/
// @author       Christof
// @match        https://www.amazon.com/vine/*
// @match        https://www.amazon.ca/vine/*
// @match        https://www.amazon.co.uk/vine/*
// @match        https://www.amazon.de/vine/*
// @match        https://www.amazon.fr/vine/*
// @match        https://www.amazon.it/vine/*
// @match        https://www.amazon.es/vine/*
// @match        https://www.amazon.co.jp/vine/*
// @license      MIT
// @require      https://raw.githubusercontent.com/Christof121/VineFetchFix/main/fetchfix.js
// ==/UserScript==


//######################################################################################
//
// Original Code from the VineHelper Extension
// Copyright (c) 2023 Francois Mazerolle
// Original Script: https://github.com/FMaz008/VineHelper
//
// Special thanks to the original creator of the script.
// I simply made sure that it was available via TAMPERMONKEY
//
//######################################################################################

(async function() {
    'use strict';
// This is just the base for Tampermonkey.
// `fetchfix.js` is loaded via the @require above and will inject into the page.
// Keep this wrapper minimal so Tampermonkey loads the library first.
})();

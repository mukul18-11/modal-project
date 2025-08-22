'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const closedModalBtn = document.querySelector('.close-modal');
const showModalBtn = document.querySelectorAll('.show-modal')


const closeFunction = function() {
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
};

const openFunction = function() {
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
};


for(let i = 0 ; i < showModalBtn.length ; i++) {
    showModalBtn[i].addEventListener('click', openFunction)
}

closedModalBtn.addEventListener('click', closeFunction);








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

overlay.addEventListener('click',closeFunction);

document.addEventListener('keydown',function(e) {
    console.log(e.key);

    if(e.key === "Escape") {
        if(!modal.classList.contains('hidden')) {
            closeFunction();
        }
    }
})








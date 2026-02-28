const title = document.querySelector('.main-title');
title.addEventListener('mouseover', () => {
console.log('Текст заголовка:', title.textContent);
});

const btn = document.querySelector('.btn-toggle');
btn.addEventListener('click', () => {
btn.classList.toggle('btn-active');
});
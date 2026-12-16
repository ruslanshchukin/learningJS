const movies = [
    { title: `Интерстеллар`, genre: `scifi`, year: 2014, rating: 8.6 },
    { title: `Начало`, genre: `scifi`, year: 2010, rating: 8.8 },
    { title: `Довод`, genre: `action`, year: 2020, rating: 7.4 },
    { title: `Дюнкерк`, genre: `war`, year: 2017, rating: 7.8 },
    { title: `Престиж`, genre: `drama`, year: 2006, rating: 8.5 },
    { title: `Матрица`, genre: `scifi`, year: 1999, rating: 8.7 },
];

let foundMovie = null;   //начальное значение он имеет никакое и потом меняется на наше слово
let searched = false;    //начальное значение которое неправда и пока оно равно неправде у нас не будет выполняться, то есть как только у нас будет равно true цикл продолжит дальше работу 

const input = document.querySelector(`#search-input`);
const searchBtn = document.querySelector(`#search-btn`);
const clearBtn = document.querySelector(`#clear-btn`);
const result = document.querySelector(`#result`);
const resultTitle = document.querySelector(`#result-title`);
const resultInfo = document.querySelector(`#result-info`);

function render() {
    if (!searched) {
        resultTitle.textContent = `Введи название`;
        resultInfo.textContent = ``;
    } else if (foundMovie) {
        resultTitle.textContent = foundMovie.title;
        resultInfo.textContent = `${foundMovie.year}, ${foundMovie.genre}, рейтинг ${foundMovie.rating}`;
    } else {
        resultTitle.textContent = `Не найдено`;
        resultInfo.textContent = ``;
    }

    result.classList.toggle(`found`, searched && foundMovie !== undefined);
    result.classList.toggle(`not-found`, searched && foundMovie === undefined);
}

searchBtn.addEventListener(`click`, () => {
    const query = input.value.trim().toLowerCase();

    foundMovie = movies.find(movie => movie.title.toLowerCase() === query);
    searched = true;
    render();
});

clearBtn.addEventListener(`click`, () => {
    input.value = ``;
    foundMovie = null;
    searched = false;
    render();
    input.focus();
});

render();
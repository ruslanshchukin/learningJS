const movies = [
    { title: `Интерстеллар`, genre: `scifi`, year: 2014, rating: 8.6 },
    { title: `Начало`, genre: `scifi`, year: 2010, rating: 8.8 },
    { title: `Довод`, genre: `action`, year: 2020, rating: 7.4 },
    { title: `Дюнкерк`, genre: `war`, year: 2017, rating: 7.8 },
    { title: `Престиж`, genre: `drama`, year: 2006, rating: 8.5 },
    { title: `Омерзительная восьмёрка`, genre: `drama`, year: 2015, rating: 7.8 },
    { title: `Матрица`, genre: `scifi`, year: 1999, rating: 8.7 },
];

let currectFilter = `all`;

const allbtn = document.querySelector(`#all-btn`);
const scifibtn = document.querySelector(`#scifi-btn`);
const dramabtn = document.querySelector(`#drama-btn`);
const topbtn = document.querySelector(`#top-btn`);
const newbtn = document.querySelector(`#new-btn`);

const list = document.querySelector(`#list`);
const count = document.querySelector(`#count`);

function render() {
    let visible = movies;

    if(currectFilter === `scifi`){
        visible = movies.filter(movie => movie.genre === `scifi`);
    }else if(currectFilter === `drama`){
        visible = movies.filter(movie => movie.genre === `drama`);
    }else if(currectFilter === `top`){
        visible = movies.filter(movie => movie.rating > 8);
    }else if(currectFilter === `new`){
        visible = movies.filter(movie => movie.year > 2010);
    }

    const items = visible.map(movie => {
        return `<li>${movie.title} (${movie.year}), рейтинг ${movie.rating}</li>`;
    })

    list.innerHTML = items.join(``);
    count.textContent = `Фильмов: ${visible.length}`;

    allbtn.classList.toggle(`active`, currectFilter === `all`);
    scifibtn.classList.toggle(`active`, currectFilter === `scifi`);
    dramabtn.classList.toggle(`active`, currectFilter === `drama`);
    topbtn.classList.toggle(`active`, currectFilter === `top`);
    newbtn.classList.toggle(`active`, currectFilter === `new`);
}

allbtn.addEventListener(`click`, () => {
    currectFilter = `all`
    render()
})

scifibtn.addEventListener(`click`, () => {
    currectFilter = `scifi`
    render()
})

dramabtn.addEventListener(`click`, () => {
    currectFilter = `drama`
    render()
})

topbtn.addEventListener(`click`, () => {
    currectFilter = `top`
    render()
})

newbtn.addEventListener(`click`, () => {
    currectFilter = `new`
    render()
})

render()

const words = [
    { word: `hund`, translation: `собака`, example: `Jeg har en hund.` },
    { word: `katt`, translation: `кошка`, example: `Katten sover.` },
    { word: `hus`, translation: `дом`, example: `Vi bor i et stort hus.` },
    { word: `bok`, translation: `книга`, example: `Hun leser en bok.` },
    { word: `vann`, translation: `вода`, example: `Jeg drikker vann.` },
    { word: `venn`, translation: `друг`, example: `Han er min venn.` },
];

let foundWord = null;
let searched = false;

const input = document.querySelector(`#word-input`);
const translateBtn = document.querySelector(`#translate-btn`);
const clearBtn = document.querySelector(`#clear-btn`);

const box = document.querySelector(`#box`);
const translate = document.querySelector(`#translation`);
const example = document.querySelector(`#example`);

function render() {
    if(!searched){
        translate.textContent = "Введи слово";
        example.textContent = "";
    }else if(foundWord){
        translate.textContent = foundWord.translation;
        example.textContent = foundWord.example;
    }else{
        translate.textContent = "Слово не найдено";
        example.textContent = "";
    }

    box.classList.toggle(`found`, foundWord && searched !== undefined);
    box.classList.toggle(`not-found`, foundWord && searched === undefined);
}

translateBtn.addEventListener(`click`, () => {
    const query = input.value.trim().toLowerCase();

    foundWord = words.find(word => word.word.toLowerCase() === query);
    searched = true;
    render();
})

clearBtn.addEventListener(`click`, () => {
    input.value = ``
    foundWord = null
    searched = false
    render()
})

render()
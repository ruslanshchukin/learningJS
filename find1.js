const contacts = [
    { name: `Анна`, phone: `911 22 333`, city: `Осло` },
    { name: `Олег`, phone: `922 33 444`, city: `Берген` },
    { name: `Ингрид`, phone: `933 44 555`, city: `Тромсё` },
    { name: `Магнус`, phone: `944 55 666`, city: `Ставангер` }, 
    { name: `Саша`, phone: `955 66 777`, city: `Осло` },
];

let foundContact = null; // изначально он будет нулевым потом будет меняться на наше name
let searched = false; // работает как зеленый флаг 

const input = document.querySelector(`#name-input`);
const findBtn = document.querySelector(`#find-btn`);
const resetBtn = document.querySelector(`#reset-btn`);
const card = document.querySelector(`#card`);
const cardTitle = document.querySelector(`#card-title`);
const cardInfo = document.querySelector(`#card-info`);

function render() {
    if(!searched){ // если оно будет не найдено выведится вот
        cardTitle.textContent = "Введите имя";
        cardInfo.textContent = "";
    }else if(foundContact){ //  здесь оно уже будет найдено и найденное имя 
        cardTitle.textContent = foundContact.name;
        cardInfo.textContent =  `${foundContact.phone} ${foundContact.city}`;
    }else{  // если будет не найден контакт
        cardTitle.textContent = "Контакт не найден";
        cardInfo.textContent = "";
    }

    card.classList.toggle(`found`, foundContact && searched  !== undefined); // добавляем класс found, если у нас foundContact и searched не будут равняться undefined - значение не определено.
    card.classList.toggle(`not-found`, foundContact && searched === undefined); //добавляем класс not-found, если у нас foundContact и searched будут равняться undefined - значение не определено.
}

findBtn.addEventListener(`click`, () => {
    const textforInput = input.value.trim().toLowerCase(); // toLowerCase - позволяет искать даже если у нас будут большая буква и маленькая // trim  - убирает пробелы, но не между буквами // и так же просто вносим в переменную наше значение которое мы ввели в поиске 

    foundContact = contacts.find(contact => contact.name.toLowerCase() === textforInput);
    searched = true; // делаем финиш с помощью этого и указываем то что тут у нас searched  будет уже true и цикл будет остановлен 
    render()
})

resetBtn.addEventListener(`click`, () => {
    input.value = ``;
    foundContact = null;
    searched = false;

    render()
})

render()
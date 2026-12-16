const books = [
    { title: `Война и мир`, author: `Толстой`, pages: 1300 },
    { title: `Мастер и Маргарита`, author: `Булгаков`, pages: 480 },
    { title: `Преступление и наказание`, author: `Достоевский`, pages: 550 },
    { title: `Маленький принц`, author: `Сент-Экзюпери`, pages: 96 },
];

const list = document.querySelector(`#list`)

const bookItems = books.map(book => {
    return `<li>${book.title}, ${book.author} (${book.pages} стр.) ${book.pages > 1000 ? `📚` : ``} ${book.pages < 100 ? `🐇` : ``}</li>`
})

list.innerHTML = bookItems.join(``);

const items = books.map(book => {
    let mark = ``;

    if (book.pages > 1000) {
        mark = `📚`;
    } else if (book.pages < 100) {
        mark = `🐇`;
    }

    return `<li>${book.title}, ${book.author} (${book.pages} стр.) ${mark}</li>`;
});

list.innerHTML = items.join(``);
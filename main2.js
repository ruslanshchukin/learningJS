let sum = 0;
let count = 0;

while (true) {
    const price = Number(prompt("Hvilken er pris? (0 - så bli ferdig)"));

    if (Number.isNaN(price) || price < 0) {
        alert("Du må skrive på nytt");
        continue;   /**continue - если ввели не число или число меньше нуля в нашем случае, тогда цикл начнется заново*/
    } else if (price === 0) {
        break; /**break - останавливает весь код если ввели 0 в нашем случае */
    } else {
        sum += price;
        count++;
    }
}

alert(`Товаров: ${count}, сумма: ${sum}`);
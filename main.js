const ticketPrice = 150;

const age = Number(prompt("Сколько вам лет?"));

if (Number.isNaN(age) || age < 0 || age > 120) {
    alert("Возраст должен быть числом от 0 до 120");
} else {
    const ticketsCount = Number(prompt("Сколько вам нужно билетов?"));

    if (!Number.isInteger(ticketsCount) || ticketsCount < 1) {
        alert("Количество билетов должно быть целым числом от 1");
    } else {
        let discount;

        if (age < 6) {
            discount = 100;
        } else if (age <= 17) {
            discount = 50;
        } else if (age <= 64) {
            discount = 0;
        } else {
            discount = 30;
        }

        const pricePerTicket = ticketPrice - ticketPrice * discount / 100;
        const total = pricePerTicket * ticketsCount;

        alert(`Возраст: ${age}, цена за билет: ${pricePerTicket}, количество: ${ticketsCount}, итого: ${total}`);
    }
}




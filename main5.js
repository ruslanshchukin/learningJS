const arr = [1, 2, 3, 4, 5];

arr.push(6) // добавляем в конец 6
arr.pop() // убираем с конца 
arr.unshift(0) // добавляем в начало 0
arr.shift() // убираем с начала 

console.log(arr)

const tall = [1, 2, 3, 4, 5];

console.log(tall[0])
console.log(tall[4])

tall.push(6);

for (const num of tall) {
    console.log(num);
}


const user = {
    id: 1,
    name: "Аня",
    age: 25,
    skills: ["JS", "HTML"],
    address: { city: "Осло" },
};

user.name;          // "Аня" (через точку)
user["age"];        // 25 (через скобки)
user.address.city;  // "Осло"

Object.keys(user);     // ключи
Object.values(user);   // значения
Object.entries(user);  // пары [ключ, значение]

"name" in user;        // true, есть ли свойство
user.phone?.number;    // undefined вместо ошибки, если phone нет

const car = {
    brand: "BMW", // текст требует кавычки всегда, а вот числа не требуют кавычек 
    year: 2007, 
    color: "yellow",
}

car.color = "blue";  // поменяли цвет с yellow , на blue 
car.price = "2000"; // добавили так же price уже с значением 2000

console.log(Object.keys(car));

const products = [
    { id: 1, title: "Ноутбук", price: 900, inStock: true },
    { id: 2, title: "Мышь", price: 25, inStock: false },
    { id: 3, title: "Монитор", price: 300, inStock: true },
];

products[0].title;  // "Ноутбук"
products.length;    // 3


const names = products
    .filter(p => p.inStock)
    .map(p => p.title);
// ["Ноутбук", "Монитор"]


const titles = products.map(p => p.title); // map: преобразовать каждый элемент
// ["Ноутбук", "Мышь", "Монитор"]

const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
// [2, 4, 6]


const available = products.filter(p => p.inStock);  // filter: оставить подходящие
// Ноутбук и Монитор

const expensive = products.filter(p => p.price > 100);


const mouse = products.find(p => p.id === 2); // find: найти один
// { id: 2, title: "Мышь", ... }

const none = products.find(p => p.id === 999);
// undefined


const total = products.reduce((sum, p) => sum + p.price, 0); // reduce: свести к одному значению
// 1225 , Здесь sum — накопитель, 0 — его начальное значение, а на каждом шаге вы добавляете цену очередного товара.

const products = [
    { id: 1, title: "Ноутбук", price: 900, inStock: true },
    { id: 2, title: "Мышь", price: 25, inStock: false },
    { id: 3, title: "Монитор", price: 300, inStock: true },
];

const nameAndPrice = products 

    .filter(p => p.inStock) // Две цепочки filter подряд работают, но их можно объединить в одну проверку: p => p.inStock && p.price < 500.
    .filter(p => p.price < 500)
    .reduce((sum, p) => sum + p.price, 0);

console.log(nameAndPrice);
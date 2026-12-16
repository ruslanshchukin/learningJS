const orders = [
    {
        id: 101,
        customer: "Аня",
        status: "paid",
        items: [
            { title: "Ноутбук", price: 900, qty: 1 },
            { title: "Мышь", price: 25, qty: 2 },
    ],
    },
    {
        id: 102,
        customer: "Борис",
        status: "pending",
        items: [{ title: "Монитор", price: 300, qty: 1 }],
    },
    {
        id: 103,
        customer: "Вика",
        status: "paid",
        items: [
            { title: "Клавиатура", price: 80, qty: 1 },
            { title: "Мышь", price: 25, qty: 1 },
            { title: "Наушники", price: 120, qty: 2 },
    ],
    },
    {
        id: 104,
        customer: "Глеб",
        status: "cancelled",
        items: [{ title: "Ноутбук", price: 900, qty: 2 }],
    },
    {
        id: 105,
        customer: "Аня",
        status: "paid",
        items: [{ title: "Монитор", price: 300, qty: 2 }],
    },
];

const idnummer = orders.map(i  => i.id);
console.log(idnummer);

const stausorders = orders.filter(s => s.status === "paid");
console.log(stausorders);

const oneIdNummer = orders.find(i => i.id === 103);
console.log(oneIdNummer);

const cancelledCount = orders.filter(o => o.status === "cancelled").length;  // здесь length считает сразу всех то есть сколько всего status === "cancelled", и выведет нам одно число сколько всего у массива их
console.log(cancelledCount);

const itemsCounts = orders.map(o => o.items.length); //чтобы вытащить к примеру сколько всего items в каждом из них к примеру в первом 2 второе 1 третье 3 и тд, нам надо вносить length прямо в функцию, а не за нее
console.log(itemsCounts);

const mouseBuyers = orders
    .filter(o => o.items.some(i => i.title === "Мышь"))
    .map(o => o.customer);
console.log(mouseBuyers);

function getOrderTotal(order) {
    return order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

const orderLabels = orders.map(o => `${o.customer}: ${getOrderTotal(o)}`);
console.log(orderLabels);

const books = [
  {
    id: 1,
    title: "Война и мир",
    author: "Толстой",
    status: "available",
    pages: 1225,
    reviews: [
      { user: "Аня", rating: 5 },
      { user: "Борис", rating: 4 },
    ],
  },
  {
    id: 2,
    title: "Преступление и наказание",
    author: "Достоевский",
    status: "borrowed",
    pages: 550,
    reviews: [{ user: "Вика", rating: 5 }],
  },
  {
    id: 3,
    title: "Мастер и Маргарита",
    author: "Булгаков",
    status: "available",
    pages: 480,
    reviews: [
      { user: "Аня", rating: 5 },
      { user: "Глеб", rating: 3 },
      { user: "Дина", rating: 4 },
    ],
  },
  {
    id: 4,
    title: "Анна Каренина",
    author: "Толстой",
    status: "lost",
    pages: 864,
    reviews: [],
  },
  {
    id: 5,
    title: "Идиот",
    author: "Достоевский", 
    status: "available",
    pages: 640,
    reviews: [{ user: "Борис", rating: 2 }],
  },
];

const reviewsCounts = books.map(b => b.reviews.length);
console.log(reviewsCounts); // [2, 1, 3, 0, 1]

const reviewsForAnya = books
    .filter(r => r.reviews.some(o => o.user === "Аня"))
    .map(n => n.title);
console.log(reviewsForAnya);

const allpages = books.filter(p => p.pages > 500);
console.log(allpages);

const find = books.find(r => r.reviews === false);
console.log(find);

const pages = books.reduse((sum, p) => sum + p.pages, 0);
console.log(pages);

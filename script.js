// сообщение в консоль
console.log("OSTRO лендинг загружен. HTML + CSS + JS работают корректно.");
// находим кнопку
const btnSeeProducts = document.querySelector(".btn-see-products");
if (btnSeeProducts) {
  // при клике пишем в консоль
  btnSeeProducts.addEventListener("click", function (event) {
    console.log('Кнопка "See products" нажата');
  });
}
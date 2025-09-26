function randomLocation() {
  const locations = ["Karachi", "Lahore", "Islamabad", "Faisalabad", "Multan", "Quetta"];
  return locations[Math.floor(Math.random() * locations.length)];
}
function randomDaysAgo() {
  return Math.floor(Math.random() * 30) + " days ago";
}

function showCards(result, containerId) {
  const { products } = result;
  let container = document.getElementById(containerId);
  products.map(item => {
    container.innerHTML += `
      <div class="card">
        <div class="heart"></div>
        <img src=${item.thumbnail} alt="${item.title}" />
        <div class="info">
          <p class="price">Rs ${item.price * 280}</p>
          <p class="title">${item.title}</p>
          <div class="meta">
            <span>${randomLocation()}</span>
            <span>${randomDaysAgo()}</span>
          </div>
        </div>
      </div>
    `;
  });
}

function getMobiles() {
  fetch("https://dummyjson.com/products/category/smartphones")
    .then(res => res.json())
    .then(result => showCards(result, "mobiles"));
}

function getlaptops() {
fetch("https://dummyjson.com/products/category/laptops")
    .then(res => res.json())
    .then(result => showCards(result, "laptops"));
}

function getBikes() {
  fetch("https://dummyjson.com/products/category/motorcycle")
    .then(res => res.json())
    .then(result => showCards(result, "bikes"));
}

function getProperties() {
  fetch("https://dummyjson.com/products/category/home-decoration")
    .then(res => res.json())
    .then(result => showCards(result, "properties"));
}

getMobiles();
getlaptops();
getBikes();
getProperties();

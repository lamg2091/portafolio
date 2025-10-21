const productosContainer = document.getElementById("productos");
const carritoDiv = document.getElementById("carrito");
const carritoItems = document.getElementById("carrito-items");
const cartBtn = document.getElementById("cart-btn");
const totalSpan = document.getElementById("total");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("buscar");

let carrito = [];
let productos = [];

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    productos = data;
    mostrarProductos(data);
  });

function mostrarProductos(lista) {
  productosContainer.innerHTML = "";
  lista.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <img src="${prod.image}" alt="${prod.title}">
      <h3>${prod.title}</h3>
      <p>${prod.description.substring(0, 60)}...</p>
      <span>$${prod.price}</span><br>
      <button onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
    `;
    productosContainer.appendChild(div);
  });
}


function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  carrito.push(prod);
  actualizarCarrito();
}


function actualizarCarrito() {
  carritoItems.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("item-carrito");
    div.innerHTML = `
      <img src="${item.image}" alt="">
      <p>${item.title}</p>
      <span>$${item.price}</span>
      <button onclick="eliminarItem(${index})">🗑</button>
    `;
    carritoItems.appendChild(div);
  });

  totalSpan.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = carrito.length;
}

function eliminarItem(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}


cartBtn.addEventListener("click", () => {
  carritoDiv.classList.toggle("oculto");
});

searchInput.addEventListener("input", e => {
  const texto = e.target.value.toLowerCase();
  const filtrados = productos.filter(p =>
    p.title.toLowerCase().includes(texto)
  );
  mostrarProductos(filtrados);
});

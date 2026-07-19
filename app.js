const productosContainer = document.getElementById("productos");
const carritoDiv = document.getElementById("carrito");
const carritoItems = document.getElementById("carrito-items");
const cartBtn = document.getElementById("cart-btn");
const totalSpan = document.getElementById("total");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("buscar");
const closeCarrito = document.querySelector('.close-carrito');
const btnComprar = document.getElementById('comprar-btn')
const vaciarCart = document.getElementById('limpiar-btn')


let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let productos = [];

document.addEventListener("DOMContentLoaded", () => {
    actualizarCarrito();
});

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
let mensaje = 'Su pago se ejecuto exitosamente'
function pagarProducto(){
   alert(mensaje)
}

function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  if (prod) {
      carrito.push(prod);
      actualizarCarrito();
  }
}

function actualizarCarrito() {
  // 2. Persistir en localStorage
  localStorage.setItem("carrito", JSON.stringify(carrito));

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
      <button class="cart-btn" onclick="eliminarItem(${index})"><i class="fa-solid fa-trash"></i></button>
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
vaciarCart.addEventListener('click', () =>{
  actualizarCarrito()
  carrito = []
})
closeCarrito.addEventListener('click', () => {
  carritoDiv.classList.toggle('show');
});

btnComprar.addEventListener('click', ()=>{
  if(carrito.length === 0){
    alert('debe seleccionar un producto antes de pagar');
    return;
  }else{
    pagarProducto()
    carrito = []
    actualizarCarrito()
  }
})


cartBtn.addEventListener("click", () => {
  carritoDiv.classList.remove('show');
});

searchInput.addEventListener("input", e => {
  const texto = e.target.value.toLowerCase();
  const filtrados = productos.filter(p =>
    p.title.toLowerCase().includes(texto)
  );
  mostrarProductos(filtrados);
});
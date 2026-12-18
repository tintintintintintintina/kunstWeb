
const products = [
  { id: 1, name: 'Gemälde "Duality", 10x10cm, Gouache auf Leinwand', price: 10 },
  { id: 2, name: 'Print "Pflänzchen", A5', price: 10 },
  { id: 3, name: 'Jahreskalender 2027 "Kiss", A4', price: 10 },
  { id: 4, name: 'Weihnachtskarte "Footsteps"', price: 10 },
  { id: 5, name: 'Lesezeichen "Handy"', price: 10 },
  { id: 6, name: 'Sticker "Rain"', price: 10 }
];

// Warenkorb aus dem Browser laden
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Warenkorb öffnen
function openCart() {
  document.getElementById('cart').hidden = false;
  document.getElementById('cart-backdrop').hidden = false;
  document.getElementById('cart-toggle').setAttribute('aria-expanded', 'true');
}

// Warenkorb schließen
function closeCart() {
  document.getElementById('cart').hidden = true;
  document.getElementById('cart-backdrop').hidden = true;
  document.getElementById('cart-toggle').setAttribute('aria-expanded', 'false');
}

// Produkt hinzufügen
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

// Produkt entfernen
function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  renderCart();
}

// Stückzahl verändern
function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    renderCart();
  }
}

// Warenkorb aktualisieren
function renderCart() {
  const container = document.getElementById('cart-items');
  const totalElement = document.getElementById('cart-total');
  const countElement = document.getElementById('cart-count');
  const checkoutButton = document.getElementById('checkout-button');

  container.innerHTML = '';

  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    const row = document.createElement('div');
    row.className = 'cart-item';

    const name = document.createElement('span');
    name.className = 'cart-item-name';
    name.textContent = item.name;

    const quantity = document.createElement('div');
    quantity.className = 'cart-quantity';

    const minus = document.createElement('button');
    minus.textContent = '−';
    minus.onclick = () => changeQuantity(item.id, -1);

    const number = document.createElement('span');
    number.textContent = item.quantity;

    const plus = document.createElement('button');
    plus.textContent = '+';
    plus.onclick = () => changeQuantity(item.id, 1);

    quantity.append(minus, number, plus);

    const price = document.createElement('span');
    price.textContent =
      (item.price * item.quantity).toFixed(2) + ' €';

    const remove = document.createElement('button');
    remove.className = 'cart-remove';
    remove.textContent = 'Entfernen';
    remove.onclick = () => removeFromCart(item.id);

    row.append(name, quantity, price, remove);
    container.appendChild(row);
  });

  if (cart.length === 0) {
    container.textContent = 'Dein Warenkorb ist noch leer.';
  }

  totalElement.textContent = total.toFixed(2) + ' €';
  countElement.textContent = count;
  countElement.hidden = count === 0;

  checkoutButton.disabled = count === 0;

  localStorage.setItem('cart', JSON.stringify(cart));
}

// Initialisierung
document.addEventListener('DOMContentLoaded', () => {
  renderCart();

  document.getElementById('cart-toggle')
    .addEventListener('click', openCart);

  document.getElementById('cart-close')
    .addEventListener('click', closeCart);

  document.getElementById('cart-backdrop')
    .addEventListener('click', closeCart);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeCart();
  });
});

// Checkout-Demo
function checkout() {
  alert('Dies ist eine Shop-Demo. Echte Bestellungen sind noch nicht möglich.');
}

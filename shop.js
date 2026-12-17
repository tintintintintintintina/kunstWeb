
const products = [
  { id: 1, name: 'Gemälde "Duality", 10x10cm, Gouache auf Leinwand', price: 10 },
  { id: 2, name: 'Print "Pflänzchen", A5', price: 10 },
  { id: 3, name: 'Jahreskalender 2027 "Kiss", A4', price: 10 },
  { id: 4, name: 'Weihnachtskarte "Footsteps"', price: 10 },
  { id: 5, name: 'Lesezeichen "Handy"', price: 10 },
  { id: 6, name: 'Sticker "Rain"', price: 10 }
];

let cart = [];

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalElement = document.getElementById('cart-total');
  const countElement = document.getElementById('cart-count');

  container.innerHTML = '';

  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    const row = document.createElement('div');
    row.className = 'cart-item';

    const name = document.createElement('span');
    name.textContent = item.name + ' × ' + item.quantity;

    const price = document.createElement('span');
    price.textContent =
      (item.price * item.quantity).toFixed(2) + ' €';

    const remove = document.createElement('button');
    remove.textContent = 'Entfernen';
    remove.onclick = () => removeFromCart(item.id);

    row.append(name, price, remove);
    container.appendChild(row);
  });

  if (cart.length === 0) {
    container.textContent = 'Dein Warenkorb ist noch leer.';
  }

  totalElement.textContent = total.toFixed(2) + ' €';
  countElement.textContent = count;

  document.getElementById('checkout-button').disabled =
    cart.length === 0;
}

function checkout() {
  alert('Dies ist eine Shop-Demo. Echte Bestellungen sind noch nicht möglich. Danke für dein Interesse!');
}

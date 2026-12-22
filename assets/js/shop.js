alert('Shop JavaScript funktioniert');
// Bisherige Produkte

const products = [
  { id: 1, name: 'Gemälde "Duality", 10x10cm, Gouache auf Leinwand', price: 10 },
  { id: 2, name: 'Print "Pflänzchen", A5', price: 10 },
  { id: 3, name: 'Jahreskalender 2027 "Kiss", A4', price: 10 },
  { id: 4, name: 'Weihnachtskarte "Footsteps"', price: 10 },
  { id: 5, name: 'Lesezeichen "Handy"', price: 10 },
  { id: 6, name: 'Sticker "Rain"', price: 10 }
];


// Preise der Art Prints

const printPrices = {
  A6: 5,
  A5: 10,
  A4: 15,
  A3: 25
};


// Warenkorb aus dem Browser laden

let cart = [];

try {
  const savedCart = JSON.parse(localStorage.getItem('cart'));
  if (Array.isArray(savedCart)) {
    cart = savedCart;
  }
} catch (error) {
  console.warn('Warenkorb konnte nicht geladen werden.', error);
}


// Preis formatieren

function formatPrice(price) {
  return price.toFixed(2).replace('.', ',') + ' €';
}


// Größe eines Art Prints auswählen

function selectSize(button) {

  const article = button.closest('.print-item');
  const size = button.textContent.trim();

  article.querySelectorAll('.size-button').forEach(btn => {
    btn.classList.remove('selected');
    btn.setAttribute('aria-pressed', 'false');
  });

  button.classList.add('selected');
  button.setAttribute('aria-pressed', 'true');

  article.querySelector('.print-price').textContent =
    formatPrice(printPrices[size]);

}


// Art Print zum Warenkorb hinzufügen

function addPrintToCart(button) {

  const article = button.closest('.print-item');
  const selected = article.querySelector('.size-button.selected');

  if (!selected) return;

  const size = selected.textContent.trim();
  const name = article.dataset.name;
  const id = article.dataset.id + '-' + size;

  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: id,
      name: 'Art Print "' + name + '", ' + size,
      price: printPrices[size],
      quantity: 1
    });
  }

  renderCart();

}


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


// Normales Produkt hinzufügen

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

  if (!container || !totalElement || !countElement || !checkoutButton) return;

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
    price.textContent = formatPrice(item.price * item.quantity);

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

  totalElement.textContent = formatPrice(total);
  countElement.textContent = count;
  countElement.hidden = count === 0;

  checkoutButton.disabled = count === 0;

  try {
    localStorage.setItem('cart', JSON.stringify(cart));
  } catch (error) {
    console.warn('Warenkorb konnte nicht gespeichert werden.', error);
  }

}


// Initialisierung

document.addEventListener('DOMContentLoaded', () => {

  // Anfangspreise der Art Prints aktualisieren

  document.querySelectorAll('.print-item').forEach(article => {

    const selected =
      article.querySelector('.size-button.selected') ||
      article.querySelector('.size-button');

    if (selected) {
      selectSize(selected);
    }

  });

  // Warenkorb initialisieren

  renderCart();

  const toggle = document.getElementById('cart-toggle');
  const close = document.getElementById('cart-close');
  const backdrop = document.getElementById('cart-backdrop');
  const panel = document.getElementById('cart');

  if (toggle && close && backdrop && panel) {

    toggle.addEventListener('click', openCart);
    close.addEventListener('click', closeCart);
    backdrop.addEventListener('click', closeCart);

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeCart();
    });

  }

});


// Checkout-Demo

function checkout() {
  alert('Dies ist eine Shop-Demo. Echte Bestellungen sind noch nicht möglich.');
}
icht möglich.');
}

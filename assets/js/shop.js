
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
  A6: 10,
  A5: 10,
  A4: 10,
  A3: 10
};

// Art Prints und verfügbare Größen

const prints = [
  { id: 101, name: 'Handy', image: 'Handy.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 102, name: 'Pressure', image: 'Pressure.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 103, name: 'Selbstporträt', image: 'Selbstportraet.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 104, name: 'Love', image: 'Love.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 105, name: 'Verbunden', image: 'Verbunden.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 106, name: 'Rain', image: 'Rain.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 107, name: 'Sockenmonster', image: 'Sockenmonster.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 108, name: 'Verweht', image: 'Verweht.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 109, name: 'Meerjungfrau', image: 'Meerjungfrau.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 110, name: 'Ink', image: 'Ink.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 111, name: 'Happy', image: 'Happy.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 112, name: 'Blooming', image: 'Blooming.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 113, name: 'Luft', image: 'Luft.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 114, name: 'Leben', image: 'Leben.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 115, name: 'Pflänzchen', image: 'Pflaenzchen.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 116, name: 'Kiss', image: 'Kiss.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 117, name: 'Sea World', image: 'Sea World.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 118, name: 'Waldbrand', image: 'Waldbrand.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 119, name: 'Schlangenkopf', image: 'Schlangenkopf.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 120, name: 'Wal', image: 'Wal.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 121, name: 'White Whale', image: 'White Whale2.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 122, name: 'Tentakel', image: 'Tentakel.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 123, name: 'Himmel', image: 'Himmel.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] },
  { id: 124, name: 'Geist', image: 'Geist.jpg', sizes: ['A6', 'A5', 'A4', 'A3'] }
];

// Warenkorb aus dem Browser laden

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Preis formatieren

function formatPrice(price) {
  return price.toFixed(2).replace('.', ',') + ' €';
}

// Art-Print-Raster erstellen

function renderPrints() {

  const grid = document.getElementById('prints-grid');

  if (!grid) return;

  grid.innerHTML = '';

  prints.forEach(print => {

    let selectedSize = print.sizes[0];

    const article = document.createElement('article');
    article.className = 'item print-item';

    article.innerHTML = `
      <div class="image fit">
        <img src="images/${print.image}" alt="${print.name}" />
      </div>

      <header>
        <h3>"${print.name}"</h3>

        <div class="print-sizes"></div>

        <p class="print-price">
          ${formatPrice(printPrices[selectedSize])}
        </p>

        <button type="button" class="print-add">
          Zum Warenkorb hinzufügen
        </button>
      </header>
    `;

    const sizeContainer = article.querySelector('.print-sizes');
    const priceElement = article.querySelector('.print-price');

    print.sizes.forEach(size => {

      const button = document.createElement('button');

      button.type = 'button';
      button.className = 'size-button';
      button.textContent = size;

      button.setAttribute('aria-pressed', String(size === selectedSize));

      if (size === selectedSize) {
        button.classList.add('selected');
      }

      button.addEventListener('click', () => {

        selectedSize = size;

        sizeContainer.querySelectorAll('button').forEach(btn => {
          btn.classList.remove('selected');
          btn.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('selected');
        button.setAttribute('aria-pressed', 'true');

        priceElement.textContent =
          formatPrice(printPrices[selectedSize]);

      });

      sizeContainer.appendChild(button);

    });

    article.querySelector('.print-add')
      .addEventListener('click', () => {
        addPrintToCart(print.id, selectedSize);
      });

    grid.appendChild(article);

  });

}

// Art Print zum Warenkorb hinzufügen

function addPrintToCart(id, size) {

  const print = prints.find(p => p.id === id);

  if (!print || !print.sizes.includes(size)) return;

  // Jede Größe erhält eine eigene Artikelnummer

  const variantId = id + '-' + size;

  const existing = cart.find(p => p.id === variantId);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: variantId,
      name: 'Art Print "' + print.name + '", ' + size,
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

  localStorage.setItem('cart', JSON.stringify(cart));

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

}

// Initialisierung

document.addEventListener('DOMContentLoaded', () => {

  renderPrints();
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
o. Echte Bestellungen sind noch nicht möglich.');
}

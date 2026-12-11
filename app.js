const previewProducts = [
  { id: 'scorching-love', name: 'Scorching Love', priceCents: 35000, stock: 20, image: 'images/scorching-love.jpg', description: 'Costa Leona Series' },
  { id: 'waves-of-memories', name: 'Waves of Memories', priceCents: 35000, stock: 20, image: 'images/waves-of-memories.jpg', description: 'Costa Leona Series' },
  { id: 'island-of-fire', name: 'Island of Fire', priceCents: 35000, stock: 20, image: 'images/island-of-fire.jpg', description: 'Costa Leona Series' },
  { id: 'blown-by-the-wind', name: 'Blown by the Wind', priceCents: 35000, stock: 20, image: 'images/blown-by-the-wind.jpg', description: 'Costa Leona Series' },
  { id: 'what-lies-beneath-the-sand', name: 'What Lies Beneath the Sand', priceCents: 35000, stock: 20, image: 'images/what-lies-beneath-the-sand.jpg', description: 'Costa Leona Series' },
  { id: 'sands-of-time', name: 'Sands of Time', priceCents: 35000, stock: 20, image: 'images/sands-of-time.jpg', description: 'Costa Leona Series' },
  { id: 'ruling-the-wild-waves', name: 'Ruling the Wild Waves', priceCents: 35000, stock: 20, image: 'images/ruling-the-wild-waves.jpg', description: 'Costa Leona Series' },
  { id: 'sunburned-heart', name: 'Sunburned Heart', priceCents: 35000, stock: 20, image: 'images/sunburned-heart.jpg', description: 'Costa Leona Series' },
  { id: 'whispers-of-the-wind', name: 'Whispers of the Wind', priceCents: 35000, stock: 20, image: 'images/whispers-of-the-wind.jpg', description: 'Costa Leona Series' },
  { id: 'love-in-the-dark', name: 'Love in the Dark', priceCents: 35000, stock: 20, image: 'images/love-in-the-dark.jpg', description: 'Costa Leona Series' },
  { id: 'kissing-the-dust', name: 'Kissing the Dust', priceCents: 35000, stock: 20, image: 'images/kissing-the-dust.jpg', description: 'Costa Leona Series' },
  { id: 'sweet-flames-of-vengeance', name: 'Sweet Flames of Vengeance', priceCents: 35000, stock: 20, image: 'images/sweet-flames-of-vengeance.jpg', description: 'Costa Leona Series' },
  { id: 'after-the-chains', name: 'After the Chains', priceCents: 35000, stock: 20, image: 'images/after-the-chains.jpg', description: 'Costa Leona Series' },
  { id: 'the-suns-heartbeat', name: "The Sun's Heartbeat", priceCents: 35000, stock: 20, image: 'images/the-suns-heartbeat.jpg', description: 'Costa Leona Series' },
  { id: 'a-kiss-to-costa-leona', name: 'A Kiss to Costa Leona', priceCents: 35000, stock: 20, image: 'images/a-kiss-to-costa-leona.jpg', description: 'Costa Leona Series' },
  { id: 'made-of-ruins', name: 'Made of Ruins', priceCents: 30000, stock: 20, image: 'images/made-of-ruins.jpg', description: 'After The Last Series' },
  { id: 'made-of-glass', name: 'Made of Glass', priceCents: 30000, stock: 20, image: 'images/made-of-glass.jpg', description: 'After The Last Series' },
  { id: 'made-of-scars', name: 'Made of Scars', priceCents: 30000, stock: 20, image: 'images/made-of-scars.jpg', description: 'After The Last Series' },
  { id: 'made-of-ashes', name: 'Made of Ashes', priceCents: 30000, stock: 20, image: 'images/made-of-ashes.jpg', description: 'After The Last Series' },
  { id: 'the-last-of-the-ruined', name: 'The Last of the Ruined', priceCents: 30000, stock: 20, image: 'images/the-last-of-the-ruined.jpg', description: 'After The Last Series' },
  { id: 'whipped-entice', name: 'Whipped: Entice', priceCents: 30000, stock: 20, image: 'images/whipped-entice.jpg', description: 'Alegria Girls Series' },
  { id: 'ripped-freya', name: 'Ripped: Freya', priceCents: 30000, stock: 20, image: 'images/ripped-freya.jpg', description: 'Alegria Girls Series' },
  { id: 'tripped-lilienne', name: 'Tripped: Lilienne', priceCents: 30000, stock: 20, image: 'images/tripped-lilienne.jpg', description: 'Alegria Girls Series' },
  { id: 'shelter-in-your-fingertips', name: 'Shelter in your Fingertips', priceCents: 30000, stock: 20, image: 'images/shelter-in-your-fingertips.jpg', description: 'Rara Avis Series' },
  { id: 'a-call-to-your-arms', name: 'A Call to Your Arms', priceCents: 30000, stock: 20, image: 'images/a-call-to-your-arms.jpg', description: 'Rara Avis Series' },
  { id: 'rushing-through-my-veins', name: 'Rushing Through My Veins', priceCents: 30000, stock: 20, image: 'images/rushing-through-my-veins.jpg', description: 'Rara Avis Series' },
  { id: 'never-just-skin-deep', name: 'Never Just Skin Deep', priceCents: 30000, stock: 20, image: 'images/never-just-skin-deep.jpg', description: 'Rara Avis Series' },
  { id: 'light-a-candle', name: 'Light A Candle', priceCents: 30000, stock: 20, image: 'images/light-a-candle.jpg', description: 'Viejo Series' },
  { id: 'in-front-of-the-mirror', name: 'In Front of the Mirror', priceCents: 30000, stock: 20, image: 'images/in-front-of-the-mirror.jpg', description: 'Viejo Series' },
  { id: 'at-midnight', name: 'At Midnight', priceCents: 30000, stock: 20, image: 'images/at-midnight.jpg', description: 'Viejo Series' },
  { id: 'against-the-heart', name: 'Against the Heart', priceCents: 35000, stock: 20, image: 'images/against-the-heart.jpg', description: 'Azucarera Series' },
  { id: 'getting-to-you', name: 'Getting To You', priceCents: 35000, stock: 20, image: 'images/getting-to-you.jpg', description: 'Azucarera Series' },
  { id: 'hold-me-close', name: 'Hold Me Close', priceCents: 35000, stock: 20, image: 'images/hold-me-close.jpg', description: 'Azucarera Series' },
  { id: 'nightfall-promised', name: 'Nightfall Promised', priceCents: 35000, stock: 20, image: 'images/nightfall-promised.jpg', description: 'City of Embers Series' },
  { id: 'phantom-desires', name: 'Phantom Desires', priceCents: 35000, stock: 20, image: 'images/phantom-desires.jpg', description: 'City of Embers Series' },
  { id: 'from-the-start', name: 'From The Start', priceCents: 30000, stock: 20, image: 'images/from-the-start.jpg', description: 'Nuevo Series' },
  { id: 'it-was-you', name: 'It Was You', priceCents: 30000, stock: 20, image: 'images/it-was-you.jpg', description: 'Nuevo Series' },
  { id: 'til-the-very-end', name: 'Til the Very End', priceCents: 30000, stock: 20, image: 'images/til-the-very-end.jpg', description: 'Nuevo Series' },
];

let products = previewProducts.map((product) => ({ ...product }));
const startingStock = new Map(previewProducts.map((product) => [product.id, product.stock]));
const basket = new Map();
let backendReady = false;
let ordering = false;

const productList = document.querySelector('#product-list');
const basketItems = document.querySelector('#basket-items');
const placeOrderButton = document.querySelector('#place-order');
const resetStockButton = document.querySelector('#reset-stock');
const resetStatus = document.querySelector('#reset-status');
const checkoutMessage = document.querySelector('#checkout-message');
const connectionStatus = document.querySelector('#connection-status');
const previewNotice = document.querySelector('#preview-notice');
const receipt = document.querySelector('#receipt');

function formatMoney(cents) {
  return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(cents / 100);
}
function renderProducts() {
  // I-group yung books base sa description = series name
  const grouped = new Map();
  products.forEach((product) => {
    const series = previewProducts.find((item) => item.id === product.id)?.description || 'Other Books';
    if (!grouped.has(series)) grouped.set(series, []);
    grouped.get(series).push(product);
  });

  // Gawin yung section per series
  const sections = [...grouped.entries()].map(([series, seriesProducts]) => {
    const section = document.createElement('div');
    section.className = 'series-section';

    const title = document.createElement('h2');
    title.className = 'series-title';
    title.textContent = series;
    section.append(title);

    const row = document.createElement('div');
    row.className = 'series-row';

    seriesProducts.forEach((product) => {
      const article = document.createElement('article');
      article.className = 'product';

      const image = document.createElement('img');
      image.className = 'product-image';
      image.src = product.image || previewProducts.find((item) => item.id === product.id).image;
      image.alt = product.name;
      image.loading = 'lazy';

      const copy = document.createElement('div');
      copy.className = 'product-copy';

      const name = document.createElement('h3');
      name.textContent = product.name;

      const description = document.createElement('p');
      description.textContent = previewProducts.find((item) => item.id === product.id).description;

      const meta = document.createElement('div');
      meta.className = 'product-meta';
      const price = document.createElement('span');
      price.textContent = formatMoney(product.priceCents);
      const stock = document.createElement('span');
      stock.textContent = `${product.stock} in stock`;
      if (product.stock < 5) stock.className = 'stock-low';
      meta.append(price, stock);

      copy.append(name, description, meta);

      const addButton = document.createElement('button');
      addButton.className = 'add-button';
      addButton.type = 'button';
      addButton.textContent = 'Add to basket';
      addButton.disabled = product.stock === 0 || (basket.get(product.id) || 0) >= product.stock;
      addButton.addEventListener('click', () => {
        basket.set(product.id, (basket.get(product.id) || 0) + 1);
        checkoutMessage.textContent = '';
        receipt.hidden = true;
        render();
      });

      article.append(image, copy, addButton);
      row.append(article);
    });

    section.append(row);
    return section;
  });

  productList.replaceChildren(...sections);
}

function renderBasket() {
  const entries = [...basket.entries()].filter(([, quantity]) => quantity > 0);
  document.querySelector('#basket-count').textContent = String(entries.reduce((sum, [, quantity]) => sum + quantity, 0));
  const total = entries.reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + product.priceCents * quantity;
  }, 0);
  document.querySelector('#basket-total').textContent = formatMoney(total);

  if (entries.length === 0) {
    basketItems.innerHTML = '<p class="empty-state">Your basket is empty.</p>';
  } else {
    basketItems.replaceChildren(...entries.map(([id, quantity]) => {
      const product = products.find((item) => item.id === id);
      const row = document.createElement('div');
      row.className = 'basket-line';
      const label = document.createElement('div');
      const name = document.createElement('div');
      name.className = 'basket-line-name';
      name.textContent = product.name;
      const subtotal = document.createElement('div');
      subtotal.className = 'basket-line-sub';
      subtotal.textContent = formatMoney(product.priceCents * quantity);
      label.append(name, subtotal);

      const controls = document.createElement('div');
      controls.className = 'quantity-controls';
      const decrement = document.createElement('button');
      decrement.type = 'button';
      decrement.textContent = '−';
      decrement.setAttribute('aria-label', `Remove one ${product.name}`);
      decrement.addEventListener('click', () => changeQuantity(id, -1));
      const count = document.createElement('span');
      count.textContent = String(quantity);
      const increment = document.createElement('button');
      increment.type = 'button';
      increment.textContent = '+';
      increment.setAttribute('aria-label', `Add one ${product.name}`);
      increment.disabled = quantity >= product.stock;
      increment.addEventListener('click', () => changeQuantity(id, 1));
      controls.append(decrement, count, increment);
      row.append(label, controls);
      return row;
    }));
  }
  placeOrderButton.disabled = !backendReady || ordering || entries.length === 0;
  resetStockButton.disabled = !backendReady || ordering;
}

function changeQuantity(id, change) {
  const next = (basket.get(id) || 0) + change;
  if (next <= 0) basket.delete(id);
  else basket.set(id, next);
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  render();
}

function render() {
  renderProducts();
  renderBasket();
  const sold = products.reduce((sum, product) => sum + startingStock.get(product.id) - product.stock, 0);
  document.querySelector('#items-sold').textContent = String(sold);
}

async function connectToApi() {
  if (window.location.protocol === 'file:') {
    previewNotice.hidden = false;
    previewNotice.textContent = 'Browser-only preview. Checkout is disabled here; open the Codespace app to use the API and GnuCOBOL backend.';
    render();
    return;
  }

  try {
    const [statusResponse, productsResponse] = await Promise.all([
      fetch('/api/status'),
      fetch('/api/products'),
    ]);
    const status = await statusResponse.json();
    const catalog = await productsResponse.json();
    if (Array.isArray(catalog.products)) {
      products = catalog.products.map((product) => ({ ...product }));
    }
    backendReady = statusResponse.ok && status.cobolConnected === true;
    resetStockButton.disabled = !backendReady;
    if (!backendReady) {
      connectionStatus.textContent = `${status.error || 'COBOL checkout is unavailable.'} ${status.fix || 'Run npm run build:cobol.'}`;
      connectionStatus.hidden = false;
    }
  } catch {
    backendReady = false;
    connectionStatus.textContent = 'Shop API unavailable. Start the server with npm start.';
    connectionStatus.hidden = false;
  }
  render();
}

resetStockButton.addEventListener('click', async () => {
  if (!backendReady || ordering) return;
  ordering = true;
  resetStatus.textContent = '';
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  try {
    const response = await fetch('/api/reset', { method: 'POST' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not reset stock.');
    products = result.products;
    basket.clear();
    resetStatus.textContent = 'Stock restored to starting levels.';
  } catch (error) {
    resetStatus.textContent = `Stock was not reset. ${error.message}`;
  } finally {
    ordering = false;
    render();
  }
});

placeOrderButton.addEventListener('click', async () => {
  if (!backendReady || ordering || basket.size === 0) return;
  ordering = true;
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  renderBasket();
  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ items: [...basket].map(([id, quantity]) => ({ id, quantity })) }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error([result.error, result.detail, result.fix].filter(Boolean).join(' '));
    }

    products = result.products.map((product) => ({ ...product }));
    basket.clear();
    document.querySelector('#receipt-items').replaceChildren(...result.items.map((item) => {
      const row = document.createElement('div');
      row.className = 'receipt-row';
      const label = document.createElement('span');
      label.textContent = `${item.name} × ${item.quantity}`;
      const lineTotal = document.createElement('span');
      lineTotal.textContent = formatMoney(item.lineTotalCents);
      row.append(label, lineTotal);
      return row;
    }));
    document.querySelector('#receipt-total').textContent = formatMoney(result.totalCents);
    receipt.hidden = false;
  } catch (error) {
    checkoutMessage.textContent = `Order not placed. ${error.message} Stock has not been changed.`;
  } finally {
    ordering = false;
    render();
  }
});

render();
connectToApi();
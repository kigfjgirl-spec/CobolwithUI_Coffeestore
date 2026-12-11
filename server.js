const { spawn } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 4173;
const COBOL_PROGRAM = path.join(__dirname, 'backend', 'shop');
const COBOL_FIX = 'Run npm run build:cobol. If cobc is missing, rebuild the Codespace container or install GnuCOBOL.';
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
};

const startingProducts = [
  // COSTA LEONA - 350 = 35000 cents
  { id: 'scorching-love', name: 'Scorching Love', priceCents: 35000, stock: 20 },
  { id: 'waves-of-memories', name: 'Waves of Memories', priceCents: 35000, stock: 20 },
  { id: 'island-of-fire', name: 'Island of Fire', priceCents: 35000, stock: 20 },
  { id: 'blown-by-the-wind', name: 'Blown by the Wind', priceCents: 35000, stock: 20 },
  { id: 'what-lies-beneath-the-sand', name: 'What Lies Beneath the Sand', priceCents: 35000, stock: 20 },
  { id: 'sands-of-time', name: 'Sands of Time', priceCents: 35000, stock: 20 },
  { id: 'ruling-the-wild-waves', name: 'Ruling the Wild Waves', priceCents: 35000, stock: 20 },
  { id: 'sunburned-heart', name: 'Sunburned Heart', priceCents: 35000, stock: 20 },
  { id: 'whispers-of-the-wind', name: 'Whispers of the Wind', priceCents: 35000, stock: 20 },
  { id: 'love-in-the-dark', name: 'Love in the Dark', priceCents: 35000, stock: 20 },
  { id: 'kissing-the-dust', name: 'Kissing the Dust', priceCents: 35000, stock: 20 },
  { id: 'sweet-flames-of-vengeance', name: 'Sweet Flames of Vengeance', priceCents: 35000, stock: 20 },
  { id: 'after-the-chains', name: 'After the Chains', priceCents: 35000, stock: 20 },
  { id: 'the-suns-heartbeat', name: "The Sun's Heartbeat", priceCents: 35000, stock: 20 },
  { id: 'a-kiss-to-costa-leona', name: 'A Kiss to Costa Leona', priceCents: 35000, stock: 20 },
  // AFTER THE LAST - 300 = 30000 cents
  { id: 'made-of-ruins', name: 'Made of Ruins', priceCents: 30000, stock: 20 },
  { id: 'made-of-glass', name: 'Made of Glass', priceCents: 30000, stock: 20 },
  { id: 'made-of-scars', name: 'Made of Scars', priceCents: 30000, stock: 20 },
  { id: 'made-of-ashes', name: 'Made of Ashes', priceCents: 30000, stock: 20 },
  { id: 'the-last-of-the-ruined', name: 'The Last of the Ruined', priceCents: 30000, stock: 20 },
  // ALEGRIA GIRLS - 300
  { id: 'whipped-entice', name: 'Whipped: Entice', priceCents: 30000, stock: 20 },
  { id: 'ripped-freya', name: 'Ripped: Freya', priceCents: 30000, stock: 20 },
  { id: 'tripped-lilienne', name: 'Tripped: Lilienne', priceCents: 30000, stock: 20 },
  // RARA AVIS - 300
  { id: 'shelter-in-your-fingertips', name: 'Shelter in your Fingertips', priceCents: 30000, stock: 20 },
  { id: 'a-call-to-your-arms', name: 'A Call to Your Arms', priceCents: 30000, stock: 20 },
  { id: 'rushing-through-my-veins', name: 'Rushing Through My Veins', priceCents: 30000, stock: 20 },
  { id: 'never-just-skin-deep', name: 'Never Just Skin Deep', priceCents: 30000, stock: 20 },
  // VIEJO - 300
  { id: 'light-a-candle', name: 'Light A Candle', priceCents: 30000, stock: 20 },
  { id: 'in-front-of-the-mirror', name: 'In Front of the Mirror', priceCents: 30000, stock: 20 },
  { id: 'at-midnight', name: 'At Midnight', priceCents: 30000, stock: 20 },
  // AZUCARERA - 350
  { id: 'against-the-heart', name: 'Against the Heart', priceCents: 35000, stock: 20 },
  { id: 'getting-to-you', name: 'Getting To You', priceCents: 35000, stock: 20 },
  { id: 'hold-me-close', name: 'Hold Me Close', priceCents: 35000, stock: 20 },
  // CITY OF EMBERS - 350
  { id: 'nightfall-promised', name: 'Nightfall Promised', priceCents: 35000, stock: 20 },
  { id: 'phantom-desires', name: 'Phantom Desires', priceCents: 35000, stock: 20 },
  // NUEVO - 300
  { id: 'from-the-start', name: 'From The Start', priceCents: 30000, stock: 20 },
  { id: 'it-was-you', name: 'It Was You', priceCents: 30000, stock: 20 },
  { id: 'til-the-very-end', name: 'Til the Very End', priceCents: 30000, stock: 20 },
];
let products = startingProducts.map((product) => ({ ...product }));
let checkoutQueue = Promise.resolve();

function sendJson(response, status, body) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

function runCobol(args = [], input = '') {
  return new Promise((resolve, reject) => {
    const process = spawn(COBOL_PROGRAM, args, { stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';

    process.stdout.setEncoding('utf8');
    process.stderr.setEncoding('utf8');
    process.stdout.on('data', (chunk) => { stdout += chunk; });
    process.stderr.on('data', (chunk) => { stderr += chunk; });
    process.on('error', reject);
    process.on('close', (code) => {
      if (code === 0) {
        resolve(stdout.trim());
        return;
      }
      const error = new Error(stderr.trim() || `COBOL process exited with code ${code}.`);
      error.stdout = stdout.trim();
      reject(error);
    });
    process.stdin.end(input);
  });
}

async function readJson(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 16_384) {
      throw Object.assign(new Error('Request body is too large.'), { status: 413 });
    }
  }
  try {
    return JSON.parse(body);
  } catch {
    throw Object.assign(new Error('Request body must be valid JSON.'), { status: 400 });
  }
}

function checkout(body) {
  const operation = checkoutQueue.then(() => performCheckout(body));
  checkoutQueue = operation.catch(() => {});
  return operation;
}

function resetInventory() {
  const operation = checkoutQueue.then(() => {
    products = startingProducts.map((product) => ({ ...product }));
    return products;
  });
  checkoutQueue = operation.catch(() => {});
  return operation;
}

async function performCheckout(body) {
  if (!body || !Array.isArray(body.items)) {
    return { status: 400, body: { error: 'Send an items array to place an order.' } };
  }

  const quantities = new Map();
  for (const item of body.items) {
    if (!item || typeof item.id !== 'string' || !Number.isSafeInteger(item.quantity)) {
      return { status: 400, body: { error: 'Each item needs a product id and an integer quantity.' } };
    }
    if (!products.some((product) => product.id === item.id)) {
      return { status: 400, body: { error: `Unknown product: ${item.id}.` } };
    }
    if (quantities.has(item.id)) {
      return { status: 400, body: { error: 'Each product may appear only once in an order.' } };
    }
    if (Math.abs(item.quantity) > 999_999) {
      return { status: 400, body: { error: 'Quantity exceeds the COBOL order limit of 999999.' } };
    }
    quantities.set(item.id, item.quantity);
  }

  const orderItems = products.map((product) => ({
    ...product,
    quantity: quantities.get(product.id) || 0,
  }));
  const input = orderItems.map(({ quantity, priceCents, stock }) => {
    const sign = quantity < 0 ? '-' : '+';
    return `${sign}${String(Math.abs(quantity)).padStart(6, '0')}${String(priceCents).padStart(8, '0')}${String(stock).padStart(6, '0')}`;
  }).join('\n') + '\n';

  let output;
  try {
    output = await runCobol([], input);
  } catch (error) {
    return {
      status: 503,
      body: { error: 'The COBOL checkout program could not run.', detail: error.message, fix: COBOL_FIX },
    };
  }

  if (output.startsWith('ERROR|')) {
    return { status: 409, body: { error: output.slice('ERROR|'.length) } };
  }

  const result = output.split('|');
if (result[0] !== 'OK' || result.length !== 40) { return { status: 502, body: { error: 'COBOL returned an unexpected checkout result.', detail: output, fix: COBOL_FIX }, }; }
const newStocks = result.slice(1, 39).map(Number);
const totalCents = Number(result[39]);
  if (orderItems.some((item, index) => newStocks[index] !== item.stock - item.quantity)) {
    return { status: 502, body: { error: 'COBOL returned inconsistent stock values.' } };
  }

  products = products.map((product, index) => ({ ...product, stock: newStocks[index] }));
  const receiptItems = orderItems
    .filter((item) => item.quantity > 0)
    .map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      priceCents: item.priceCents,
      lineTotalCents: item.quantity * item.priceCents,
    }));

  return {
    status: 200,
    body: { items: receiptItems, products, totalCents },
  };
}

async function handleApi(request, response, pathname) {
  if (request.method === 'GET' && pathname === '/api/status') {
    try {
      const output = await runCobol(['--health']);
      if (output === 'COBOL_READY') {
        sendJson(response, 200, { api: 'connected', cobolConnected: true });
        return;
      }
      sendJson(response, 503, { api: 'connected', cobolConnected: false, error: 'COBOL health check returned an unexpected response.', fix: COBOL_FIX });
    } catch (error) {
      sendJson(response, 503, { api: 'connected', cobolConnected: false, error: 'GnuCOBOL is not connected to the API.', detail: error.message, fix: COBOL_FIX });
    }
    return;
  }

  if (request.method === 'GET' && pathname === '/api/products') {
    sendJson(response, 200, { products });
    return;
  }

  if (request.method === 'POST' && pathname === '/api/checkout') {
    try {
      const result = await checkout(await readJson(request));
      sendJson(response, result.status, result.body);
    } catch (error) {
      sendJson(response, error.status || 500, { error: error.message });
    }
    return;
  }

  if (request.method === 'POST' && pathname === '/api/reset') {
    const resetProducts = await resetInventory();
    sendJson(response, 200, { products: resetProducts });
    return;
  }

  sendJson(response, 404, { error: 'API route not found.' });
}

const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (pathname.startsWith('/api/')) {
    await handleApi(request, response, pathname);
    return;
  }

  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.resolve(__dirname, `.${requestedPath}`);
  if (!filePath.startsWith(`${__dirname}${path.sep}`)) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  fs.readFile(filePath, (error, contents) => {
    if (error) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }
    response.writeHead(200, { 'content-type': contentTypes[path.extname(filePath)] || 'application/octet-stream' });
    response.end(contents);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Corner Shop listening on http://0.0.0.0:${PORT}`);
});
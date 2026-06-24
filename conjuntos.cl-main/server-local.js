const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const appId = '6a26ef0a707f419f1a8a8f77';
const rootDir = path.join(__dirname, 'conjuntos.base44.app');
const dataDir = path.join(__dirname, 'data');
const dbPath = path.join(dataDir, 'local-db.json');
const port = Number(process.env.PORT || process.argv[2] || 5173);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function defaultDb() {
  const now = new Date().toISOString();
  return {
    Product: [
      {
        id: 'prod-metalcon-c90',
        created_date: now,
        name: 'Canal Metalcon C90',
        category: 'perfiles_metalcon',
        description: 'Perfil estructural galvanizado para tabiqueria y estructuras livianas.',
        specs: 'Acero galvanizado G90',
        material: 'zinc',
        color: 'Zincalum',
        length: '3.00 m',
        unit: 'metro_lineal',
        price: 3890,
        price_04_zinc: 3890,
        price_04_prepintado: 0,
        price_05_zinc: 4490,
        price_05_prepintado: 0,
        image_url:
          'https://media.base44.com/images/public/6a26ef0a707f419f1a8a8f77/d61e8b7e0_generated_7445e32c.png',
        featured: true,
        in_stock: true,
      },
      {
        id: 'prod-pv4-zinc',
        created_date: now,
        name: 'Plancha PV4 Zincalum',
        category: 'planchas_pv4',
        description: 'Plancha acanalada PV4 para cubiertas y revestimientos.',
        specs: '0.4 mm',
        material: 'zinc',
        color: 'Zincalum',
        length: 'A medida',
        unit: 'metro_lineal',
        price: 5100,
        price_04_zinc: 5100,
        price_04_prepintado: 5900,
        price_05_zinc: 6200,
        price_05_prepintado: 7100,
        image_url:
          'https://media.base44.com/images/public/6a26ef0a707f419f1a8a8f77/a7a09bc7b_generated_675b5668.png',
        featured: true,
        in_stock: true,
      },
      {
        id: 'prod-tornillo-autoperforante',
        created_date: now,
        name: 'Tornillo autoperforante',
        category: 'accesorios_anclajes',
        description: 'Fijacion para perfiles metalicos y planchas.',
        specs: 'Caja por 1000 unidades',
        material: 'zinc',
        color: 'Zinc',
        length: '12 x 1"',
        unit: 'caja',
        price: 18900,
        image_url:
          'https://media.base44.com/images/public/6a26ef0a707f419f1a8a8f77/d1c003e1d_generated_a3b5901b.png',
        featured: true,
        in_stock: true,
      },
      {
        id: 'prod-bobina-prepintada',
        created_date: now,
        name: 'Bobina prepintada',
        category: 'bobinas',
        description: 'Bobinas de acero prepintado para fabricacion y proyectos especiales.',
        specs: 'Venta sujeta a cotizacion',
        material: 'prepintado',
        color: 'A pedido',
        length: 'Variable',
        unit: 'cotizacion',
        price: 0,
        image_url:
          'https://media.base44.com/images/public/6a26ef0a707f419f1a8a8f77/83745c102_Captura_de_pantalla_2026-06-18_120251.png',
        featured: false,
        in_stock: true,
      },
    ],
    SiteContent: [
      {
        id: 'site-contact-info',
        created_date: now,
        section: 'contact_info',
        title: 'Contacto',
        content: 'Atencion comercial para perfiles Metalcon, planchas y fabricaciones especiales.',
        extra_data: JSON.stringify({
          phone: '+56 9 0000 0000',
          email: 'ventas@conjuntos.cl',
          whatsapp: '56900000000',
          whatsapp_message_contact: 'Hola, quiero consultar sobre productos',
          hours_weekday: 'Lunes a viernes, 09:00 a 18:00',
          hours_saturday: 'Sabado, 09:00 a 13:00',
        }),
      },
    ],
    Order: [],
    Transaction: [],
    ContactMessage: [],
    SpecialRequest: [],
  };
}

function ensureDb() {
  fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(defaultDb(), null, 2));
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

function writeDb(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

function sendJson(res, status, value) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-App-Id, X-Origin-URL',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  });
  res.end(JSON.stringify(value));
}

function sendNoContent(res) {
  res.writeHead(204, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-App-Id, X-Origin-URL',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  });
  res.end();
}

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
  });
}

function cleanEntityName(name) {
  return /^[A-Za-z0-9_]+$/.test(name || '') ? name : null;
}

function sortRows(rows, sort) {
  if (!sort) return rows;
  const desc = sort.startsWith('-');
  const field = desc ? sort.slice(1) : sort;
  return [...rows].sort((a, b) => {
    const av = a[field] ?? '';
    const bv = b[field] ?? '';
    if (av === bv) return 0;
    return (av > bv ? 1 : -1) * (desc ? -1 : 1);
  });
}

function filterRows(rows, q) {
  if (!q) return rows;
  let criteria = {};
  try {
    criteria = JSON.parse(q);
  } catch {
    return rows;
  }
  return rows.filter((row) =>
    Object.entries(criteria).every(([key, value]) => {
      if (value === undefined || value === null) return true;
      return row[key] === value;
    })
  );
}

async function handleApi(req, res, url) {
  if (req.method === 'OPTIONS') return sendNoContent(res);

  if (url.pathname.startsWith('/api/app-logs/')) return sendNoContent(res);

  if (url.pathname === `/api/apps/public/prod/public-settings/by-id/${appId}`) {
    return sendJson(res, 200, {
      id: appId,
      app_id: appId,
      name: 'Conjuntos.cl',
      enabled: true,
      public: true,
      local: true,
    });
  }

  if (url.pathname === `/api/apps/${appId}/auth/login` && req.method === 'POST') {
    return sendJson(res, 200, {
      access_token: 'local-dev-token',
      user: {
        id: 'local-admin',
        email: 'admin@localhost',
        full_name: 'Administrador Local',
        role: 'admin',
      },
    });
  }

  if (url.pathname === `/api/apps/${appId}/entities/User/me`) {
    return sendJson(res, 200, {
      id: 'local-admin',
      email: 'admin@localhost',
      full_name: 'Administrador Local',
      role: 'admin',
    });
  }

  if (url.pathname.includes('/integration-endpoints/')) {
    return sendJson(res, 200, { ok: true, local: true });
  }

  const entityMatch = url.pathname.match(new RegExp(`^/api/apps/${appId}/entities/([^/]+)(?:/([^/]+))?$`));
  if (!entityMatch) {
    return sendJson(res, 404, { message: 'Ruta API local no implementada', path: url.pathname });
  }

  const entity = cleanEntityName(entityMatch[1]);
  const id = entityMatch[2] ? decodeURIComponent(entityMatch[2]) : null;
  if (!entity) return sendJson(res, 400, { message: 'Entidad invalida' });

  const db = readDb();
  db[entity] ||= [];

  if (req.method === 'GET') {
    if (id) {
      const found = db[entity].find((row) => row.id === id);
      return found ? sendJson(res, 200, found) : sendJson(res, 404, { message: 'No encontrado' });
    }

    let rows = filterRows(db[entity], url.searchParams.get('q'));
    rows = sortRows(rows, url.searchParams.get('sort'));
    const skip = Number(url.searchParams.get('skip') || 0);
    const limit = Number(url.searchParams.get('limit') || rows.length);
    return sendJson(res, 200, rows.slice(skip, skip + limit));
  }

  if (req.method === 'POST') {
    const body = await readBody(req);
    const item = {
      id: body.id || crypto.randomUUID(),
      created_date: body.created_date || new Date().toISOString(),
      ...body,
    };
    db[entity].push(item);
    writeDb(db);
    return sendJson(res, 200, item);
  }

  if ((req.method === 'PUT' || req.method === 'PATCH') && id) {
    const body = await readBody(req);
    const index = db[entity].findIndex((row) => row.id === id);
    if (index === -1) return sendJson(res, 404, { message: 'No encontrado' });
    db[entity][index] = { ...db[entity][index], ...body, updated_date: new Date().toISOString() };
    writeDb(db);
    return sendJson(res, 200, db[entity][index]);
  }

  if (req.method === 'DELETE' && id) {
    db[entity] = db[entity].filter((row) => row.id !== id);
    writeDb(db);
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 405, { message: 'Metodo no permitido' });
}

function resolveStaticPath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  let safePath = path.normalize(decoded).replace(/^(\.\.[/\\])+/, '');
  if (safePath === '/' || safePath === '\\') safePath = '/index.htm';

  const candidates = [];
  const direct = path.join(rootDir, safePath);
  candidates.push(direct);

  if (!path.extname(safePath)) {
    candidates.push(path.join(rootDir, `${safePath}.html`));
    candidates.push(path.join(rootDir, safePath, 'index.html'));
    candidates.push(path.join(rootDir, safePath, 'index.htm'));
  }

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (resolved.startsWith(rootDir) && fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return resolved;
    }
  }

  return path.join(rootDir, 'index.htm');
}

function serveStatic(req, res, url) {
  const filePath = resolveStaticPath(url.pathname);
  const ext = path.extname(filePath).toLowerCase();
  const stream = fs.createReadStream(filePath);
  res.writeHead(200, {
    'Content-Type': mimeTypes[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' || ext === '.htm' ? 'no-store' : 'public, max-age=3600',
  });
  stream.pipe(res);
}

ensureDb();

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (req.method === 'GET' && url.pathname.startsWith('/api/apps/manifests/')) {
      return serveStatic(req, res, url);
    }
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
    return serveStatic(req, res, url);
  } catch (error) {
    console.error(error);
    return sendJson(res, 500, { message: 'Error interno del servidor local' });
  }
});

server.listen(port, () => {
  console.log(`Conjuntos.cl local: http://localhost:${port}`);
  console.log(`Admin local:       http://localhost:${port}/admin/panel?access_token=local-dev-token`);
});

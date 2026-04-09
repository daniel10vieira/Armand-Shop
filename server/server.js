require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./database');

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, uploadDir) },
  filename: function (req, file, cb) { cb(null, Date.now() + path.extname(file.originalname)) }
});
const upload = multer({ storage: storage });

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret_armand_shop_key';

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many login attempts, please try again later.' }
});

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Acesso negado. Token ausente.' });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ error: 'Token inválido' });
    req.userId = decoded.id;
    next();
  });
};

app.post('/api/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });

  try {
    const result = await db.execute({ sql: 'SELECT * FROM Users WHERE username = ?', args: [username] });
    const user = result.rows[0];
    if (!user) return res.status(401).json({ error: 'Usuário não encontrado' });

    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) return res.status(401).json({ error: 'Senha incorreta' });

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '8h' });
    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM Products');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const result = await db.execute({ sql: 'SELECT * FROM Products WHERE id = ?', args: [req.params.id] });
    const row = result.rows[0];
    if (!row) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/products', verifyToken, upload.single('image'), async (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price are required' });
  
  const imagePath = req.file ? `/uploads/${req.file.filename}` : '';
  
  try {
    const result = await db.execute({
      sql: 'INSERT INTO Products (name, price, image, description) VALUES (?, ?, ?, ?)',
      args: [name, price, imagePath, description || '']
    });
    res.status(201).json({ id: result.lastInsertRowid, name, price, image: imagePath, description });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

app.put('/api/products/:id', verifyToken, async (req, res) => {
  const { name, price, image, description } = req.body;
  try {
    const result = await db.execute({
      sql: 'UPDATE Products SET name = ?, price = ?, image = ?, description = ? WHERE id = ?',
      args: [name, price, image, description, req.params.id]
    });
    if (result.rowsAffected === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json({ message: 'Product updated specifically' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

app.delete('/api/products/:id', verifyToken, async (req, res) => {
  try {
    const result = await db.execute({ sql: 'DELETE FROM Products WHERE id = ?', args: [req.params.id] });
    if (result.rowsAffected === 0) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

app.get('/api/customers', verifyToken, async (req, res) => {
  try {
    const result = await db.execute('SELECT id, name, email, birthDate, phone FROM Customers');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/customers/register', async (req, res) => {
  const { name, email, birthDate, phone, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    const result = await db.execute({
      sql: 'INSERT INTO Customers (name, email, birthDate, phone, password) VALUES (?, ?, ?, ?, ?)',
      args: [name, email, birthDate, phone, hash]
    });
    res.status(201).json({ message: 'Cliente cadastrado com sucesso', id: result.lastInsertRowid });
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE')) return res.status(400).json({ error: 'Email já cadastrado' });
    res.status(500).json({ error: 'Erro no banco de dados' });
  }
});

app.post('/api/customers/login', loginLimiter, async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await db.execute({ sql: 'SELECT * FROM Customers WHERE email = ?', args: [email] });
    const user = result.rows[0];
    if (!user) return res.status(401).json({ error: 'E-mail ou senha incorretos' });

    const matched = await bcrypt.compare(password, user.password);
    if (matched) {
      const token = jwt.sign({ id: user.id, role: 'customer' }, JWT_SECRET, { expiresIn: '8h' });
      res.json({ token, name: user.name });
    } else {
      res.status(401).json({ error: 'E-mail ou senha incorretos' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

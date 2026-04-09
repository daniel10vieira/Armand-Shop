const { createClient } = require('@libsql/client');
const bcrypt = require('bcrypt');
require('dotenv').config();

const dbUrl = process.env.TURSO_DATABASE_URL || 'file:database.sqlite';
const dbAuthToken = process.env.TURSO_AUTH_TOKEN || '';

const dbConfig = { url: dbUrl };
if (dbAuthToken) { dbConfig.authToken = dbAuthToken; }

const db = createClient(dbConfig);

async function initDb() {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS Users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS Products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        image TEXT,
        description TEXT
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS Customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        birthDate TEXT NOT NULL,
        phone TEXT NOT NULL,
        password TEXT NOT NULL
      )
    `);

    const resultAdmin = await db.execute("SELECT * FROM Users WHERE username = 'admin@gmail.com'");
    if (resultAdmin.rows.length === 0) {
      const hash = bcrypt.hashSync('1234', 10);
      await db.execute({
        sql: 'INSERT INTO Users (username, password) VALUES (?, ?)',
        args: ['admin@gmail.com', hash]
      });
      console.log('Default admin created');
    }

    const resultProds = await db.execute('SELECT COUNT(*) as count FROM Products');
    if (resultProds.rows[0].count === 0) {
      const mockProducts = [
        ['T-Shirt Cordeiro', 149.90, '/T-Shirt Cordeiro capa.jpg', 'T-shirt premium'],
        ['T-Shirt gola alta Jesus', 149.90, '/T-Shirt gola alta Jesus capa.jpg', 'Gola alta exclusiva']
      ];
      for (const [name, price, img, desc] of mockProducts) {
        await db.execute({
          sql: 'INSERT INTO Products (name, price, image, description) VALUES (?, ?, ?, ?)',
          args: [name, price, img, desc]
        });
      }
      console.log('Mock products seeded');
    }
  } catch (err) {
    console.error('Database setup failed:', err);
  }
}

initDb();

module.exports = db;

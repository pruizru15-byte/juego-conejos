const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT,
      wins INTEGER DEFAULT 0,
      losses INTEGER DEFAULT 0,
      gamesPlayed INTEGER DEFAULT 0,
      skin TEXT DEFAULT 'rabbit-base',
      stripeColor TEXT DEFAULT '#FF0000',
      scenario TEXT DEFAULT 'rabbits'
    )`, (err) => {
      if (err) {
        console.error('Error creating users table', err.message);
      } else {
        console.log('Users table ready.');
        // Actualizar base de datos existente si es necesario
        db.run("ALTER TABLE users ADD COLUMN scenario TEXT DEFAULT 'rabbits'", (err) => {});
      }
    });
  }
});

module.exports = db;

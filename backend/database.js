const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./employees.db', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to the employees database.');
});

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS employees (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        position TEXT NOT NULL
    )`, (err) => {
        if (err) {
            console.error(err.message);
        }
    });
});

module.exports = db;

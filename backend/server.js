const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Get all employees
app.get('/api/employees', (req, res) => {
    db.all('SELECT * FROM employees', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ employees: rows });
    });
});

// Add a new employee
app.post('/api/employees', (req, res) => {
    const { name, email, position } = req.body;
    if (!name || !email || !position) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    db.run('INSERT INTO employees (name, email, position) VALUES (?, ?, ?)', [name, email, position], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ id: this.lastID });
    });
});

// Update an employee
app.put('/api/employees/:id', (req, res) => {
    const { name, email, position } = req.body;
    if (!name || !email || !position) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    db.run('UPDATE employees SET name = ?, email = ?, position = ? WHERE id = ?', [name, email, position, req.params.id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ changes: this.changes });
    });
});

// Delete an employee
app.delete('/api/employees/:id', (req, res) => {
    db.run('DELETE FROM employees WHERE id = ?', req.params.id, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ changes: this.changes });
    });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
}

module.exports = app;

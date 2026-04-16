const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Change to your MySQL username
    password: '',     // Change to your MySQL password
    database: 'AttendSyncDB'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// Registration Endpoint
app.post('/register', (req, res) => {
    const { fullName, department, email, password, role } = req.body;
    const sql = "INSERT INTO users (full_name, department, email, password, role) VALUES (?, ?, ?, ?, ?)";
    
    db.query(sql, [fullName, department, email, password, role], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Error: Email might already exist." });
        }
        res.json({ message: "Account created successfully for " + fullName });
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));
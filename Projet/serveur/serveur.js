// server/server.js
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise'); // version promise + async/await
const cors = require('cors');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); // parse JSON body
// servir les fichiers statiques (index.html, scripts, styles)
app.use(express.static(path.join(__dirname, 'public')));

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'ma_base',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test de connexion rapide au démarrage
(async () => {
    try {
        const [rows] = await pool.query('SELECT 1+1 AS ok');
        console.log('MySQL OK (test) :', rows[0].ok);
    } catch (err) {
        console.error('Erreur connexion MySQL:', err.message);
    }
})();

// GET liste utilisateurs
app.get('/api/utilisateurs', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT id, nom, prenom, email, telephone, date_naissance FROM utilisateurs ORDER BY id DESC');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// POST = créer utilisateur (sécurité : placeholders pour éviter injection)
app.post('/api/utilisateurs', async (req, res) => {
    const { nom, prenom, email, telephone, date_naissance } = req.body;
    if (!nom || !email) {
        return res.status(400).json({ error: 'nom et email requis' });
    }
    try {
        const [result] = await pool.execute(
            `INSERT INTO utilisateurs (nom, prenom, email, telephone, date_naissance) VALUES (?, ?, ?, ?, ?)`,
            [nom, prenom || null, email, telephone || null, date_naissance || null]
        );
        res.status(201).json({ id: result.insertId, nom, prenom, email, telephone, date_naissance });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Serveur démarré : http://localhost:${port}`);
});

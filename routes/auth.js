// routes/auth.js
const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// POST /api/auth/signup (Registrazione)
router.post('/signup', async (req, res) => {
    const { nome, cognome, email, password, compleanno } = req.body;

    if (!nome || !cognome || !email || !password || !compleanno) {
        return res.status(400).json({ error: 'Tutti i campi sono obbligatori' });
    }

    try {
        const sql = `INSERT INTO utenti (nome, cognome, email, password, compleanno) VALUES (?, ?, ?, ?, ?)`;
        const [result] = await pool.query(sql, [nome, cognome, email, password, compleanno]);

        const token = jwt.sign(
            { id: result.insertId, email },
            SECRET_KEY,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'Registrazione effettuata con successo',
            token,
            utente: { id: result.insertId, nome, cognome, email }
        });
    } catch (err) {
        // Gestione errore email duplicata (codice ER_DUP_ENTRY in MySQL/MariaDB)
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email già registrata' });
        }
        res.status(500).json({ error: err.message });
    }
});

// POST /api/auth/login (Accesso)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Inserisci email e password' });
    }

    try {
        const [utenti] = await pool.query('SELECT * FROM utenti WHERE email = ?', [email]);
        
        if (utenti.length === 0) {
            return res.status(401).json({ error: 'Utente non trovato' });
        }

        const utente = utenti[0];
        
        // NOTA: In produzione usera bcrypt per verificare l'hash della password
        if (utente.password !== password) {
            return res.status(401).json({ error: 'Password errata' });
        }

        const token = jwt.sign(
            { id: utente.id, email: utente.email },
            SECRET_KEY,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login effettuato con successo',
            token,
            utente: { id: utente.id, nome: utente.nome, cognome: utente.cognome, email: utente.email }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
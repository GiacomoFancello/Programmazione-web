const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware per verificare token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'Token non fornito' });
    }
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.userId = decoded.id;
        next();
    } catch {
        return res.status(401).json({ error: 'Token invalido' });
    }
};

// POST - Aggiungi ai preferiti
router.post('/add', verifyToken, async (req, res) => {
    const piantaId = Number(req.body.pianta_id);

    if (!Number.isInteger(piantaId) || piantaId <= 0) {
        return res.status(400).json({ error: 'ID pianta non valido' });
    }

    try {
        const [plantRows] = await pool.query('SELECT id FROM piante WHERE id = ?', [piantaId]);
        if (plantRows.length === 0) {
            return res.status(400).json({ error: 'Pianta non esistente' });
        }

        await pool.query(
            'INSERT INTO preferiti (utente_id, pianta_id) VALUES (?, ?)',
            [req.userId, piantaId]
        );

        res.json({ message: 'Aggiunto ai preferiti' });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Già nei preferiti' });
        }
        res.status(500).json({ error: err.message });
    }
});

// DELETE - Rimuovi dai preferiti
router.delete('/remove/:pianta_id', verifyToken, async (req, res) => {
    const piantaId = Number(req.params.pianta_id);

    if (!Number.isInteger(piantaId) || piantaId <= 0) {
        return res.status(400).json({ error: 'ID pianta non valido' });
    }

    try {
        await pool.query(
            'DELETE FROM preferiti WHERE utente_id = ? AND pianta_id = ?',
            [req.userId, piantaId]
        );
        res.json({ message: 'Rimosso dai preferiti' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Ottieni preferiti dell'utente
router.get('/lista', verifyToken, async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT p.id, p.nome, p.descrizione, p.immagine
            FROM preferiti pref
            JOIN piante p ON p.id = pref.pianta_id
            WHERE pref.utente_id = ?
            ORDER BY pref.data_aggiunta DESC
        `, [req.userId]);

        res.json(rows.map((row) => ({
            ...row,
            immagine: row.immagine ? `/${row.immagine.replace(/^\/+/, '')}` : '/img/default.jpg'
        })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Controlla se una pianta è nei preferiti
router.get('/check/:pianta_id', verifyToken, async (req, res) => {
    const piantaId = Number(req.params.pianta_id);

    try {
        const [rows] = await pool.query(
            'SELECT id FROM preferiti WHERE utente_id = ? AND pianta_id = ?',
            [req.userId, piantaId]
        );
        res.json({ isFavorite: rows.length > 0 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

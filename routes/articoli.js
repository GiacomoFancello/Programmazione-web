const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');
const multer = require('multer'); //libreria node
const path = require('path');

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key-change-in-production'; //recupera la chiave segreta dal file .env 
// Configurazione multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {   //definisce il percorso per salvare il file 
        cb(null, path.join(__dirname, '../img'));
    },
    filename: (req, file, cb) => {
        cb(null, `articolo-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({ storage, fileFilter: (req, file, cb) => { //configurazione di multer (dove salvare->storage, fileFilter->funzione per filtrare i file)
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Solo immagini sono permesse'));
    }
}});

// Middleware per verificare token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];  //fa l'operazione solo se autorizzato 
    if (!token) {
        return res.status(401).json({ error: 'Token non fornito' });
    }
    try {
        const decoded = jwt.verify(token, SECRET_KEY); //controllo  validità token
        req.userId = decoded.id;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Token invalido' });
    }
};

// POST - Carica articolo
router.post('/crea', verifyToken, upload.single('immagine'), async (req, res) => {
    const { titolo, testo, categoria } = req.body;

    if (!titolo || !testo) {
        return res.status(400).json({ error: 'Titolo e testo sono obbligatori' });
    }

    try {
        const immagine = req.file ? `img/${req.file.filename}` : null;
        const sql = `INSERT INTO articoli (utente_id, titolo, testo, immagine, categoria) VALUES (?, ?, ?, ?, ?)`;
        const [result] = await pool.query(sql, [req.userId, titolo, testo, immagine, categoria || 'Generale']);

        res.status(201).json({
            message: 'Articolo pubblicato con successo',
            articolo_id: result.insertId
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Ottieni tutti gli articoli
router.get('/lista', async (req, res) => {
    try {
        const sql = `
            SELECT a.id, a.titolo, a.testo, a.immagine, a.categoria, a.data_creazione, u.nome, u.cognome
            FROM articoli a
            INNER JOIN utenti u ON a.utente_id = u.id
            ORDER BY a.data_creazione DESC
        `;
        const [rows] = await pool.query(sql);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Ricerca articoli
router.get('/ricerca', async (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({ error: 'Query di ricerca mancante' });
    }

    try {
        const sql = `
            SELECT a.id, a.titolo, a.testo, a.immagine, a.categoria, a.data_creazione, u.nome, u.cognome
            FROM articoli a
            INNER JOIN utenti u ON a.utente_id = u.id
            WHERE a.titolo LIKE ? OR a.testo LIKE ? OR a.categoria LIKE ?
            ORDER BY a.data_creazione DESC
        `;
        const [rows] = await pool.query(sql, [`%${q}%`, `%${q}%`, `%${q}%`]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

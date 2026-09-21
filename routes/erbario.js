// routes/erbario.js
const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/piante', async (req, res) => {
    try {
        const { proprieta, proprieta2, search } = req.query;
        const searchValue = typeof search === 'string' ? search.trim() : '';

        let sql = `
            SELECT 
                p.id,
                p.nome,
                p.descrizione,
                p.immagine,
                GROUP_CONCAT(DISTINCT pr.proprieta ORDER BY pr.proprieta SEPARATOR ', ') AS proprieta_elenco
            FROM piante p
            LEFT JOIN mix_piante mp ON p.id = mp.pianta_id
            LEFT JOIN proprieta pr ON mp.proprieta_id = pr.id
        `;

        const whereClauses = [];
        const params = [];

        if (proprieta && proprieta !== 'Nessuno') {
            whereClauses.push(`EXISTS (
                SELECT 1
                FROM mix_piante mp1
                JOIN proprieta pr1 ON mp1.proprieta_id = pr1.id
                WHERE mp1.pianta_id = p.id
                  AND pr1.proprieta = ?
            )`);
            params.push(proprieta);
        }

        if (proprieta2 && proprieta2 !== 'Nessuno') {
            whereClauses.push(`EXISTS (
                SELECT 1
                FROM mix_piante mp2
                JOIN proprieta pr2 ON mp2.proprieta_id = pr2.id
                WHERE mp2.pianta_id = p.id
                  AND pr2.proprieta = ?
            )`);
            params.push(proprieta2);
        }

        if (searchValue) {
            whereClauses.push(`(LOWER(p.nome) LIKE LOWER(?) OR LOWER(p.descrizione) LIKE LOWER(?))`);
            params.push(`%${searchValue}%`, `%${searchValue}%`);
        }

        if (whereClauses.length > 0) {
            sql += ` WHERE ` + whereClauses.join(' AND ');
        }

        sql += ` GROUP BY p.id, p.nome, p.descrizione, p.immagine ORDER BY p.nome ASC`;

        const [rows] = await pool.query(sql, params);

        res.json(rows.map((row) => ({
            ...row,
            immagine_url: row.immagine ? `/${row.immagine.replace(/^\/+/, '')}` : '/img/default.jpg'
        })));

    } catch (err) {
        console.error('--- ERRORE DATABASE/SQL ---');
        console.error(err);
        res.status(500).json({ error: 'Errore interno del server', details: err.message });
    }
});

module.exports = router;
// server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve i file statici della root
app.use(express.static(path.join(__dirname)));

// Serve la cartella img come /img
app.use('/img', express.static(path.join(__dirname, 'img')));

// fallback immagine mancante
app.get('/img/default.jpg', (req, res) => {
    res.type('image/svg+xml');
    res.send(`
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
            <rect width="600" height="400" fill="#eef4ea"/>
            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
                  font-family="Arial, sans-serif" font-size="24" fill="#4f6f52">
                Immagine non disponibile
            </text>
        </svg>
    `);
});

// Rotte Erbario
const erbarioRoutes = require('./routes/erbario');
app.use('/api/erbario', erbarioRoutes);

// Rotte Autenticazione
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Rotte Preferiti
const preferitiRoutes = require('./routes/preferiti');
app.use('/api/preferiti', preferitiRoutes);

// Rotte Articoli
const articoliRoutes = require('./routes/articoli');
app.use('/api/articoli', articoliRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

app.listen(PORT, () => {
    console.log(`Server in esecuzione su http://localhost:${PORT}`);
});
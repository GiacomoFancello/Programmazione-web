document.addEventListener('DOMContentLoaded', () => {
    // Controlla se l'autenticazione è disponibile
    const auth = window.auth;

    // Placeholder dove viene creato il form dinamicamente
    const formPlaceholder = document.getElementById('form-placeholder');
    let formNuovaLettura = document.getElementById('form-nuova-lettura');
    const btnNuovaLettura = document.getElementById('btn-nuova-lettura');
    let btnAnnulla = null;
    let formArticolo = null;
    const cardContainer = document.getElementById('card-container');
    const cercaBlog = document.getElementById('cerca-blog') || document.getElementById('cerca');

    if (!cardContainer) return;

    // Genera il markup del form quando serve
    const formMarkup = () => `
        <div id="form-nuova-lettura" class="form-wrapper">
            <div class="form-container" >
                <h3>Carica una nuova lettura</h3>
                <form id="form-articolo" enctype="multipart/form-data">
                    <label for="titolo-lettura">Titolo</label>
                    <input type="text" id="titolo-lettura" name="titolo" placeholder="Es. I benefici della camomilla" required>

                    <label for="categoria-lettura">Categoria</label>
                    <select id="categoria-lettura" name="categoria">
                        <option value="Rimedi naturali">Rimedi naturali</option>
                        <option value="Curiosità">Curiosità</option>
                        <option value="Ricette">Ricette</option>
                        <option value="Tradizioni">Tradizioni</option>
                    </select>

                    <label for="testo-lettura">Testo dell'articolo</label>
                    <textarea id="testo-lettura" name="testo" rows="6" placeholder="Scrivi qui il tuo articolo..." required></textarea>

                    <label for="immagine-lettura">Immagine di copertina</label>
                    <input type="file" id="immagine-lettura" name="immagine" accept="image/*">

                    <div id="form-azioni">
                        <button type="submit" id="btn-pubblica">Pubblica</button>
                        <button type="button" id="btn-annulla">Annulla</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Mostra o crea il form di pubblicazione
    const toggleForm = () => {
        if (!auth || !auth.isAuthenticated()) {
            alert('Devi essere registrato per caricare articoli');
            window.location.href = 'login.html';
            return;
        }

        // Creazione del form solo al primo click
        if (!formNuovaLettura) {
            if (!formPlaceholder) return;
            formPlaceholder.innerHTML = formMarkup();
            formNuovaLettura = document.getElementById('form-nuova-lettura');
            formArticolo = document.getElementById('form-articolo');
            btnAnnulla = document.getElementById('btn-annulla');

            // Invio del form
            if (formArticolo) {
                formArticolo.addEventListener('submit', async (e) => {
                    e.preventDefault();

                    if (!auth || !auth.isAuthenticated()) {
                        alert('Devi essere registrato');
                        window.location.href = 'login.html';
                        return;
                    }

                    const formData = new FormData(formArticolo);

                    try {
                        const res = await fetch('/api/articoli/crea', {
                            method: 'POST',
                            headers: { Authorization: `Bearer ${auth.getToken()}` },
                            body: formData
                        });

                        if (res.ok) {
                            alert('Articolo pubblicato con successo!');
                            formArticolo.reset();
                            formNuovaLettura.classList.add('hidden');
                            caricaArticoli();
                        } else {
                            const data = await res.json();
                            alert(data.error || 'Errore');
                        }
                    } catch (err) {
                        alert('Errore di connessione');
                    }
                });
            }

            // Chiude il form senza salvare
            if (btnAnnulla) {
                btnAnnulla.addEventListener('click', () => {
                    if (formNuovaLettura) formNuovaLettura.classList.add('hidden');
                    if (formArticolo) formArticolo.reset();
                });
            }
        } else {
            formNuovaLettura.classList.toggle('hidden');
        }
    };

    if (btnNuovaLettura) {
        btnNuovaLettura.addEventListener('click', toggleForm);
    }

    // Carica gli articoli dal backend
    async function caricaArticoli(query = '') {
        try {
            const url = query
                ? `/api/articoli/ricerca?q=${encodeURIComponent(query)}`
                : '/api/articoli/lista';

            const res = await fetch(url);
            const articoli = await res.json();

            if (!articoli || articoli.length === 0) {
                cardContainer.innerHTML = '<p class="empty-msg">Nessun articolo trovato.</p>';
                return;
            }

            // Crea le card per ogni articolo
            cardContainer.innerHTML = articoli.map((articolo) => {
                const immagine = articolo.immagine || '/img/default.jpg';
                const data = new Date(articolo.data_creazione).toLocaleDateString('it-IT');

                return `
                   <div class="blog-card">
        <img src="${immagine}" class="image" alt="${articolo.titolo}">
        <div class="blog-card-text">
            <span class="blog-meta">${articolo.nome} ${articolo.cognome} · ${data} · <em>${articolo.categoria}</em></span>
            <h2>${articolo.titolo}</h2>
            <p>${String(articolo.testo || '').substring(0, 150)}...</p>
            <a href="#">Leggi articolo</a>
        </div>
    </div>
                `;
            }).join('');
        } catch (err) {
            cardContainer.innerHTML = '<p class="error-msg">Errore nel caricamento articoli</p>';
        }
    }

    // Ricerca in tempo reale
    if (cercaBlog) {
        cercaBlog.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            caricaArticoli(query);
        });
    }

    // Caricamento iniziale
    caricaArticoli();
});

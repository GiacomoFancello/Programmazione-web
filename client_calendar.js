document.addEventListener('DOMContentLoaded', () => {
    
    // FASE 1: SELEZIONE DEGLI ELEMENTI HTML
    // Recupera i riferimenti ai pulsanti, ai menu e ai contenitori della pagina
    const categorySelect = document.getElementById('calendar-category');
    const nextStepBtn = document.getElementById('calendar-next-step');
    const subfiltersWrap = document.getElementById('calendar-subfilters');
    const searchBtn = document.getElementById('calendar-search-simili');
    const resultsList = document.getElementById('calendar-results');
    const resetBtn = document.getElementById('calendar-reset');
    const backBtn = document.getElementById('calendar-back');

    // FASE 2: DATABASE LOCALE DELLE PIANTE
    // Elenco delle piante con le relative proprietà (ambiente, uso, stagione, terreno)
    const catalog = [
        { nome: 'Camomilla', ambiente: ['soleggiato', 'terreno umido'], uso: ['digestivo', 'sedativo'], stagione: ['primavera', 'estate'], terreno: ['argilloso', 'umido'] },
        { nome: 'Mentha', ambiente: ['soleggiato', 'ombra leggera'], uso: ['digestivo', 'carminativo'], stagione: ['primavera', 'estate'], terreno: ['umido', 'sabbioso'] },
        { nome: 'Valeriana', ambiente: ['ombra', 'terreno asciutto'], uso: ['sedativo', 'ansiolitico'], stagione: ['primavera', 'autunno'], terreno: ['argilloso', 'sabbioso'] },
        { nome: 'Melissa', ambiente: ['soleggiato', 'ombra parziale'], uso: ['sedativo', 'digestivo'], stagione: ['estate', 'primavera'], terreno: ['sabbioso', 'umido'] },
        { nome: 'Passiflora', ambiente: ['soleggiato', 'ombra parziale'], uso: ['sedativo', 'antispasmodico'], stagione: ['estate'], terreno: ['sabbioso', 'argilloso'] },
        { nome: 'Tarassaco', ambiente: ['soleggiato', 'terreno umido'], uso: ['depurativo', 'diuretico'], stagione: ['primavera', 'autunno'], terreno: ['argilloso', 'umido'] },
        { nome: 'Biancospino', ambiente: ['soleggiato'], uso: ['cardiotonico', 'sedativo'], stagione: ['primavera', 'estate'], terreno: ['sabbioso', 'argilloso'] },
        { nome: 'Lavanda', ambiente: ['soleggiato', 'asciutto'], uso: ['sedativo', 'digestivo'], stagione: ['estate'], terreno: ['sabbioso', 'asciutto'] }
    ];

    // Mappa delle opzioni selezionabili (checkbox) per ciascuna categoria principale
    const optionsByCategory = {
        ambiente: ['soleggiato', 'ombra', 'ombra parziale', 'terreno umido', 'asciutto'],
        uso: ['digestivo', 'sedativo', 'depurativo', 'cardiotonico', 'antispasmodico'],
        stagione: ['primavera', 'estate', 'autunno', 'inverno'],
        terreno: ['argilloso', 'sabbioso', 'umido', 'asciutto']
    };

    // Mappa delle 3 schermate/passaggi del form guidato
    const steps = {
        1: document.getElementById('calendar-step-1'),
        2: document.getElementById('calendar-step-2'),
        3: document.getElementById('calendar-step-3')
    };

    // FASE 3: FUNZIONI AUSILIARIE (UI)
    
    // Mostra solo il passaggio (step) attivo e nasconde gli altri aggiungendo/rimuovendo la classe 'hidden'
    function showStep(step) {
        Object.entries(steps).forEach(([key, el]) => {
            if (!el) return;
            el.classList.toggle('hidden', Number(key) !== step);
        });
    }

    // Genera dinamicamente le checkbox nello Step 2 in base alla categoria scelta nello Step 1
    function renderSubfilters(category) {
        subfiltersWrap.innerHTML = '';
        const values = optionsByCategory[category] || [];

        values.forEach((value) => {
            const label = document.createElement('label');
            label.className = 'calendar-option';

            const input = document.createElement('input');
            input.type = 'checkbox';
            input.value = value;
            input.name = 'subfilter';

            const text = document.createTextNode(value);

            label.appendChild(input);
            label.appendChild(text);
            subfiltersWrap.appendChild(label);
        });
    }

    // FASE 4: GESTIONE DEGLI EVENTI (INTERAZIONI UTENTE)

    // Pulsante "Avanti" dallo Step 1 allo Step 2
    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', () => {
            const category = categorySelect.value;
            if (!category) {
                alert('Seleziona una caratteristica');
                return;
            }

            renderSubfilters(category); // Genera i sottofiltri
            showStep(2); // Passa allo Step 2
        });
    }

    // Pulsante "Indietro" per tornare dallo Step 2 allo Step 1
    if (backBtn) {
        backBtn.addEventListener('click', () => showStep(1));
    }

    // Pulsante "Cerca" nello Step 2 per filtrare il catalogo e mostrare i risultati
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const category = categorySelect.value;
            // Estrae i valori delle checkbox selezionate dall'utente
            const selectedValues = [...document.querySelectorAll('input[name="subfilter"]:checked')].map((el) => el.value);

            if (!category || selectedValues.length === 0) {
                alert('Seleziona almeno un sottofiltro');
                return;
            }

            // Filtra il catalogo: tiene solo le piante che hanno almeno uno dei valori selezionati
            const results = catalog.filter((pianta) => {
                const group = pianta[category] || [];
                return selectedValues.some((value) => group.includes(value));
            });

            // Svuota la lista precedente
            resultsList.innerHTML = '';

            // Genera la lista dei risultati o il messaggio di nessun risultato
            if (!results.length) {
                resultsList.innerHTML = '<li>Nessuna pianta trovata con questi filtri.</li>';
            } else {
                results.forEach((pianta) => {
                    const li = document.createElement('li');
                    li.className = 'calendar-result-item';
                    li.textContent = pianta.nome;
                    resultsList.appendChild(li);
                });
            }

            showStep(3); // Passa allo Step 3 per visualizzare i risultati
        });
    }

    // Pulsante "Azzera/Ricomincia" per resettare il form e tornare all'inizio
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            categorySelect.value = '';
            subfiltersWrap.innerHTML = '';
            resultsList.innerHTML = '';
            showStep(1); // Torna allo Step 1
        });
    }

    // FASE 5: AVVIO INIZIALE
    // All'apertura della pagina imposta la visualizzazione sullo Step 1
    showStep(1);
});
document.addEventListener('DOMContentLoaded', () => {
    const categorySelect = document.getElementById('calendar-category');
    const nextStepBtn = document.getElementById('calendar-next-step');
    const continueBtn = document.getElementById('calendar-continue');
    const subfiltersWrap = document.getElementById('calendar-subfilters');
    const summaryBox = document.getElementById('calendar-summary');
    const searchBtn = document.getElementById('calendar-search-simili');
    const resultsList = document.getElementById('calendar-results');
    const resetBtn = document.getElementById('calendar-reset');
    const backBtn = document.getElementById('calendar-back');
    const backBtn2 = document.getElementById('calendar-back-2');

    const worker = new Worker('calendar-worker.js');

    const catalog = [
        { id: 1, nome: 'Camomilla', ambiente: ['soleggiato', 'terreno umido'], uso: ['digestivo', 'sedativo'], stagione: ['primavera', 'estate'], terreno: ['argilloso', 'umido'] },
        { id: 2, nome: 'Mentha', ambiente: ['soleggiato', 'ombra leggera'], uso: ['digestivo', 'carminativo'], stagione: ['primavera', 'estate'], terreno: ['umido', 'sabbioso'] },
        { id: 3, nome: 'Valeriana', ambiente: ['ombra', 'terreno asciutto'], uso: ['sedativo', 'ansiolitico'], stagione: ['primavera', 'autunno'], terreno: ['argilloso', 'sabbioso'] },
        { id: 4, nome: 'Melissa', ambiente: ['soleggiato', 'ombra parziale'], uso: ['sedativo', 'digestivo'], stagione: ['estate', 'primavera'], terreno: ['sabbioso', 'umido'] },
        { id: 5, nome: 'Passiflora', ambiente: ['soleggiato', 'ombra parziale'], uso: ['sedativo', 'antispasmodico'], stagione: ['estate'], terreno: ['sabbioso', 'argilloso'] },
        { id: 6, nome: 'Tarassaco', ambiente: ['soleggiato', 'terreno umido'], uso: ['depurativo', 'diuretico'], stagione: ['primavera', 'autunno'], terreno: ['argilloso', 'umido'] },
        { id: 7, nome: 'Biancospino', ambiente: ['soleggiato'], uso: ['cardiotonico', 'sedativo'], stagione: ['primavera', 'estate'], terreno: ['sabbioso', 'argilloso'] },
        { id: 8, nome: 'Lavanda', ambiente: ['soleggiato', 'asciutto'], uso: ['sedativo', 'digestivo'], stagione: ['estate'], terreno: ['sabbioso', 'asciutto'] }
    ];

    const optionsByCategory = {
        ambiente: ['soleggiato', 'ombra', 'ombra parziale', 'terreno umido', 'asciutto'],
        uso: ['digestivo', 'sedativo', 'depurativo', 'cardiotonico', 'antispasmodico'],
        stagione: ['primavera', 'estate', 'autunno', 'inverno'],
        terreno: ['argilloso', 'sabbioso', 'umido', 'asciutto']
    };

    const steps = {
        1: document.getElementById('calendar-step-1'),
        2: document.getElementById('calendar-step-2'),
        3: document.getElementById('calendar-step-3'),
        4: document.getElementById('calendar-step-4')
    };

    function showStep(step) {
        Object.entries(steps).forEach(([key, el]) => {
            if (!el) return;
            el.classList.toggle('hidden', Number(key) !== step);
        });
    }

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

    function updateSummary() {
        const category = categorySelect.value;
        const selectedValues = [...document.querySelectorAll('input[name="subfilter"]:checked')].map((el) => el.value);

        if (!category || selectedValues.length === 0) {
            summaryBox.textContent = 'Nessuna selezione.';
            return;
        }

        summaryBox.textContent = `Categoria: ${category} — Selezionati: ${selectedValues.join(', ')}`;
    }

    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', () => {
            const category = categorySelect.value;
            if (!category) {
                alert('Seleziona una caratteristica');
                return;
            }

            renderSubfilters(category);
            showStep(2);
        });
    }

    if (backBtn) {
        backBtn.addEventListener('click', () => showStep(1));
    }

    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            const selectedValues = [...document.querySelectorAll('input[name="subfilter"]:checked')].map((el) => el.value);

            if (!selectedValues.length) {
                alert('Seleziona almeno un sottofiltro');
                return;
            }

            updateSummary();
            showStep(3);
        });
    }

    if (backBtn2) {
        backBtn2.addEventListener('click', () => showStep(2));
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const category = categorySelect.value;
            const selectedValues = [...document.querySelectorAll('input[name="subfilter"]:checked')].map((el) => el.value);

            if (!category || selectedValues.length === 0) {
                alert('Seleziona almeno un filtro');
                return;
            }

            worker.postMessage({
                catalog,
                category,
                selectedValues
            });
        });
    }

    worker.onmessage = (event) => {
        const { results } = event.data;
        resultsList.innerHTML = '';

        if (!results.length) {
            resultsList.innerHTML = '<li>Nessuna pianta trovata con questi filtri.</li>';
        } else {
            results.forEach((pianta) => {
                const li = document.createElement('li');
                li.className = 'calendar-result-item';
                li.textContent = `#${pianta.id} - ${pianta.nome}`;
                resultsList.appendChild(li);
            });
        }

        showStep(4);
    };

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            categorySelect.value = '';
            subfiltersWrap.innerHTML = '';
            summaryBox.textContent = 'Nessuna selezione.';
            resultsList.innerHTML = '';
            showStep(1);
        });
    }

    showStep(1);
});

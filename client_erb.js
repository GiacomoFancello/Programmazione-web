document.addEventListener('DOMContentLoaded', () => {
    const filtro1 = document.getElementById('filtro1');
    const filtro2 = document.getElementById('filtro2');
    const cerca = document.getElementById('cerca');
    const contenitore = document.getElementById('contenitore-piante');

    function renderPiante(piante) {
        if (!contenitore) return;

        contenitore.innerHTML = piante.map((pianta) => {
            const immagine = pianta.immagine_url || '/img/default.jpg';

            return `
                <li class="pianta">
                    <img
                        src="${immagine}"
                        alt="${pianta.nome}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='/img/default.jpg';"
                    />
                    <div class="pianta-info">
                        <h3>${pianta.nome}</h3>
                        <p>${pianta.descrizione}</p>
                        <small>${pianta.proprieta_elenco || ''}</small>
                    </div>
                </li>
            `;
        }).join('');
    }

    async function caricaPiante() {
        const params = new URLSearchParams();

        const valore1 = filtro1 ? filtro1.value : 'Nessuno';
        const valore2 = filtro2 ? filtro2.value : 'Nessuno';
        const testo = cerca ? cerca.value.trim() : '';

        if (valore1 && valore1 !== 'Nessuno') params.set('proprieta', valore1);
        if (valore2 && valore2 !== 'Nessuno') params.set('proprieta2', valore2);
        if (testo) params.set('search', testo);

        const res = await fetch(`/api/erbario/piante?${params.toString()}`);
        const piante = await res.json();
        renderPiante(piante);
    }

    const urlParams = new URLSearchParams(window.location.search);
    if (cerca && urlParams.has('search')) {
        cerca.value = urlParams.get('search') || '';
    }

    if (filtro1) filtro1.addEventListener('change', caricaPiante);
    if (filtro2) filtro2.addEventListener('change', caricaPiante);
    if (cerca) {
        cerca.addEventListener('input', caricaPiante);
        cerca.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                caricaPiante();
            }
        });
    }

    caricaPiante();
});
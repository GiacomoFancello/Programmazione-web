/* ============================================================
   client_search.js — Ricerca globale Erbolarium
   Va incluso in TUTTE le pagine, dopo client_navbar.js:
       <script src="client_search.js" defer></script>

   Come funziona:
   1. Assegna automaticamente un id "pianta-<slug>" agli elementi
      di erbario.html, plant-based.html e calendario.html
      (anche a quelli inseriti dinamicamente, via MutationObserver).
   2. Mostra un menu a tendina sotto la barra di ricerca con
      nome + pagina in cui si trova la voce.
   3. Al click naviga a  pagina.html#pianta-<slug>  e, arrivato lì,
      scrolla sull'elemento e lo evidenzia.
   ============================================================ */

(() => {
    'use strict';

    /* ---------- utilità ---------- */

    const slug = (s) => (s || '')
        .toString()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // via accenti
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    const norm = (s) => (s || '')
        .toString()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().trim();

    const paginaCorrente = location.pathname.split('/').pop() || 'home.html';

    /* ---------- 1. INDICE STATICO ---------- */
    // nome = testo mostrato, pagina = dove si trova, alias = sinonimi/nome botanico
    const INDICE = [
        // --- Erbario (tabella piante del DB) ---
        { nome: 'Camomilla', pagina: 'erbario.html', sezione: 'Erbario', alias: ['matricaria chamomilla'] },
        { nome: 'Mentha', pagina: 'erbario.html', sezione: 'Erbario', alias: ['menta', 'mentha piperita', 'mentolo'] },
        { nome: 'Valeriana', pagina: 'erbario.html', sezione: 'Erbario', alias: ['valeriana officinalis'] },
        { nome: 'Mellissa', pagina: 'erbario.html', sezione: 'Erbario', alias: ['melissa', 'melissa officinalis'] },
        { nome: 'Passiflora', pagina: 'erbario.html', sezione: 'Erbario', alias: ['passiflora incarnata'] },
        { nome: 'Cardo Mariano', pagina: 'erbario.html', sezione: 'Erbario', alias: ['silybum marianum', 'silimarina'] },
        { nome: 'Carciofo', pagina: 'erbario.html', sezione: 'Erbario', alias: ['cynara scolymus', 'cinarina'] },
        { nome: 'Finocchio', pagina: 'erbario.html', sezione: 'Erbario', alias: ['foeniculum vulgare'] },
        { nome: 'Tarassaco', pagina: 'erbario.html', sezione: 'Erbario', alias: ['taraxacum officinale', 'dente di leone'] },
        { nome: 'Biancospino', pagina: 'erbario.html', sezione: 'Erbario', alias: ['crataegus oxyacantha'] },
        { nome: 'Aloe Vera', pagina: 'erbario.html', sezione: 'Erbario', alias: ['aloe barbadensis'] },
        { nome: 'Zenzero', pagina: 'erbario.html', sezione: 'Erbario', alias: ['zingiber officinale', 'ginger'] },
        { nome: 'Anice Verde', pagina: 'erbario.html', sezione: 'Erbario', alias: ['pimpinella anisum', 'anetolo'] },
        { nome: 'Tiglio', pagina: 'erbario.html', sezione: 'Erbario', alias: ['tilia cordata'] },
        { nome: 'Lavanda', pagina: 'erbario.html', sezione: 'Erbario', alias: ['lavandula angustifolia'] },

        // --- Plant-based ---
        { nome: 'Erio Tuss', pagina: 'plant-based.html', sezione: 'Plant-based', alias: ['nespolo', 'sciroppo tosse'] },
        { nome: 'Mucillagine di malva', pagina: 'plant-based.html', sezione: 'Plant-based', alias: ['malva'] },
        { nome: 'Estratto Rosa Canina', pagina: 'plant-based.html', sezione: 'Plant-based', alias: ['rosa canina', 'vitamina c'] },
        { nome: 'Elisine sciroppo', pagina: 'plant-based.html', sezione: 'Plant-based', alias: ['elisine', 'drosera', 'timo'] },

        // --- Calendario (piante stagionali) ---
        { nome: 'Ortica', pagina: 'calendario.html', sezione: 'Calendario · Primavera' },
        { nome: 'Piantaggine', pagina: 'calendario.html', sezione: 'Calendario · Primavera' },
        { nome: 'Achillea', pagina: 'calendario.html', sezione: 'Calendario · Primavera' },
        { nome: 'Malva', pagina: 'calendario.html', sezione: 'Calendario · Estate' },
        { nome: 'Sambuco', pagina: 'calendario.html', sezione: 'Calendario · Autunno' },
        { nome: 'Rosa canina', pagina: 'calendario.html', sezione: 'Calendario · Autunno' },
        { nome: 'Viburno', pagina: 'calendario.html', sezione: 'Calendario · Autunno' },
        { nome: 'Equiseto', pagina: 'calendario.html', sezione: 'Calendario · Autunno' },
        { nome: 'Pino', pagina: 'calendario.html', sezione: 'Calendario · Inverno' },
        { nome: 'Liquirizia', pagina: 'calendario.html', sezione: 'Calendario · Inverno' },
        { nome: 'Timo', pagina: 'calendario.html', sezione: 'Calendario · Inverno' },
        { nome: 'Alloro', pagina: 'calendario.html', sezione: 'Calendario · Inverno' },

        // --- Pagine ---
        { nome: 'Blog', pagina: 'blog.html', sezione: 'Pagina', ancora: null },
        { nome: 'Erbario', pagina: 'erbario.html', sezione: 'Pagina', ancora: null },
        { nome: 'Calendario delle piante', pagina: 'calendario.html', sezione: 'Pagina', ancora: null }
    ].map(v => ({ ...v, ancora: v.ancora === null ? null : 'pianta-' + slug(v.nome) }));

    /* Se il backend è attivo, arricchisco l'indice con le piante del DB */
    async function caricaDalServer() {
        for (const url of ['/api/erbario', '/api/erbario/piante']) {
            try {
                const r = await fetch(url);
                if (!r.ok) continue;
                const dati = await r.json();
                const lista = Array.isArray(dati) ? dati : (dati.piante || dati.data || []);
                lista.forEach(p => {
                    if (!p || !p.nome) return;
                    const a = 'pianta-' + slug(p.nome);
                    if (INDICE.some(v => v.ancora === a && v.pagina === 'erbario.html')) return;
                    INDICE.push({ nome: p.nome, pagina: 'erbario.html', sezione: 'Erbario', ancora: a, alias: [] });
                });
                return;
            } catch (_) { /* server offline: uso l'indice statico */ }
        }
    }

    /* ---------- 2. ASSEGNAZIONE AUTOMATICA DEGLI ID ---------- */

    function etichetta(li) {
        const t = li.querySelector('h1,h2,h3,h4,strong,.nome-pianta');
        return (t ? t.textContent : li.textContent).trim().split('\n')[0];
    }

    function assegnaId() {
        // Erbario: <li> generati da client_erb.js
        document.querySelectorAll('#contenitore-piante > li').forEach(li => {
            if (!li.id) li.id = 'pianta-' + slug(li.dataset.nome || etichetta(li));
        });
        // Plant-based
        document.querySelectorAll('#plant-based > ul > li').forEach(li => {
            if (!li.id) li.id = 'pianta-' + slug(etichetta(li));
        });
        // Calendario
        document.querySelectorAll('#calendario .lista-piante > li').forEach(li => {
            if (!li.id) li.id = 'pianta-' + slug(li.textContent);
        });
    }

    /* ---------- 3. SCROLL + EVIDENZIAZIONE SULL'ANCORA ---------- */

    function evidenzia(el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('risultato-evidenziato');
        setTimeout(() => el.classList.remove('risultato-evidenziato'), 2600);
    }

    // I contenuti sono dinamici: aspetto che l'elemento esista (max 6 secondi)
    function vaiAdAncora(ancora, tentativi = 60) {
        if (!ancora) return;
        assegnaId();
        const el = document.getElementById(ancora);
        if (el) { evidenzia(el); return; }
        if (tentativi > 0) setTimeout(() => vaiAdAncora(ancora, tentativi - 1), 100);
    }

    /* ---------- 4. RICERCA ---------- */

    function cerca(q) {
        const n = norm(q);
        if (!n) return [];
        const punteggio = (v) => {
            const nome = norm(v.nome);
            if (nome === n) return 0;
            if (nome.startsWith(n)) return 1;
            if (nome.includes(n)) return 2;
            if ((v.alias || []).some(a => norm(a).includes(n))) return 3;
            return 99;
        };
        return INDICE
            .map(v => ({ v, p: punteggio(v) }))
            .filter(x => x.p < 99)
            .sort((a, b) => a.p - b.p || a.v.nome.localeCompare(b.v.nome))
            .slice(0, 8)
            .map(x => x.v);
    }

    function vaiA(voce) {
        if (voce.pagina === paginaCorrente) {
            if (voce.ancora) {
                history.replaceState(null, '', '#' + voce.ancora);
                vaiAdAncora(voce.ancora);
            }
        } else {
            location.href = voce.pagina + (voce.ancora ? '#' + voce.ancora : '');
        }
    }

    /* ---------- 5. INTERFACCIA (tendina sotto la barra) ---------- */

    const CSS = `
    .search { position: relative; }
    .search-risultati {
        position: absolute; z-index: 999; left: 0; right: 0; top: 100%;
        margin-top: 6px; background: #fff; border: 1px solid #cfdac9;
        border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,.14);
        list-style: none; padding: 6px; max-height: 340px; overflow-y: auto;
        text-align: left; font-family: inherit;
    }
    .search-risultati[hidden] { display: none; }
    .search-risultati li {
        padding: 9px 12px; border-radius: 8px; cursor: pointer;
        display: flex; justify-content: space-between; align-items: center; gap: 12px;
    }
    .search-risultati li:hover,
    .search-risultati li.attivo { background: #eef4ea; }
    .search-risultati .voce-nome { color: #2f4f3a; font-weight: 600; font-size: .95rem; }
    .search-risultati .voce-pagina { color: #6b8a72; font-size: .78rem; white-space: nowrap; }
    .search-risultati .vuoto { color: #8a8a8a; cursor: default; justify-content: center; }
    .risultato-evidenziato {
        animation: pulsaRisultato 2.4s ease;
        outline: 2px solid #3b6b4c; outline-offset: 4px; border-radius: 10px;
    }
    @keyframes pulsaRisultato {
        0%, 100% { background-color: transparent; }
        20%, 60%  { background-color: #e5f0e2; }
    }`;

    function iniettaCss() {
        const st = document.createElement('style');
        st.textContent = CSS;
        document.head.appendChild(st);
    }

    function init() {
        const input = document.getElementById('cerca');
        if (!input) return;
        const box = input.closest('.search') || input.parentElement;
        box.style.position = 'relative';

        const lista = document.createElement('ul');
        lista.className = 'search-risultati';
        lista.hidden = true;
        box.appendChild(lista);

        let voci = [];
        let sel = -1;

        const chiudi = () => { lista.hidden = true; sel = -1; };

        function disegna() {
            voci = cerca(input.value);
            lista.innerHTML = '';
            if (!input.value.trim()) return chiudi();

            if (!voci.length) {
                const li = document.createElement('li');
                li.className = 'vuoto';
                li.textContent = 'Nessun risultato';
                lista.appendChild(li);
                lista.hidden = false;
                return;
            }

            voci.forEach((v, i) => {
                const li = document.createElement('li');
                li.innerHTML = `<span class="voce-nome"></span><span class="voce-pagina"></span>`;
                li.querySelector('.voce-nome').textContent = v.nome;
                li.querySelector('.voce-pagina').textContent = v.sezione + ' › ' + v.pagina;
                li.addEventListener('mousedown', (e) => { e.preventDefault(); vaiA(v); chiudi(); });
                li.addEventListener('mouseenter', () => { sel = i; aggiornaSel(); });
                lista.appendChild(li);
            });
            sel = 0;
            aggiornaSel();
            lista.hidden = false;
        }

        function aggiornaSel() {
            [...lista.children].forEach((li, i) => li.classList.toggle('attivo', i === sel));
        }

        input.setAttribute('autocomplete', 'off');
        input.addEventListener('input', disegna);
        input.addEventListener('focus', () => { if (input.value.trim()) disegna(); });
        document.addEventListener('click', (e) => { if (!box.contains(e.target)) chiudi(); });

        // capture: ha la precedenza sugli handler inline (es. quello di home.html)
        input.addEventListener('keydown', (e) => {
            if (lista.hidden) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault(); sel = Math.min(sel + 1, voci.length - 1); aggiornaSel();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault(); sel = Math.max(sel - 1, 0); aggiornaSel();
            } else if (e.key === 'Enter') {
                if (voci[sel]) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    vaiA(voci[sel]);
                    chiudi();
                }
            } else if (e.key === 'Escape') {
                chiudi();
            }
        }, true);

        // il form di home.html non deve più fare il redirect generico
        const form = input.closest('form');
        if (form) form.addEventListener('submit', (e) => {
            if (voci[sel]) { e.preventDefault(); e.stopImmediatePropagation(); vaiA(voci[sel]); chiudi(); }
        }, true);

        // contenuti caricati via fetch: riassegno gli id quando cambiano
        const obs = new MutationObserver(() => assegnaId());
        obs.observe(document.body, { childList: true, subtree: true });

        assegnaId();
        if (location.hash) vaiAdAncora(location.hash.slice(1));
        window.addEventListener('hashchange', () => vaiAdAncora(location.hash.slice(1)));

        caricaDalServer();
    }

    iniettaCss();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

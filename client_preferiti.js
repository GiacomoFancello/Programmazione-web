document.addEventListener('DOMContentLoaded', async () => {
    const auth = window.auth;

    if (!auth.isAuthenticated()) {
        window.location.href = 'login.html';
        return;
    }

    const listaPreferiti = document.getElementById('lista-preferiti');

    try {
        const res = await fetch('/api/preferiti/lista', {
            headers: {
                'Authorization': `Bearer ${auth.getToken()}`
            }
        });

        const piante = await res.json();

        if (piante.length === 0) {
            listaPreferiti.innerHTML = '<p>Non hai ancora preferiti salvati.</p>';
            return;
        }

        listaPreferiti.innerHTML = `
            <ul style="list-style:none; display:flex; flex-wrap:wrap; gap:25px; justify-content:center;">
                ${piante.map(p => `
                    <li style="max-width:300px; padding:15px; border:1px solid #e6dfd5; border-radius:6px; background:#ffffff;">
                        <img src="/${p.immagine}" style="width:100%; height:200px; object-fit:cover; border-radius:4px;" alt="${p.nome}">
                        <h3 style="margin-top:10px;">${p.nome}</h3>
                        <p>${p.descrizione.substring(0, 100)}...</p>
                    </li>
                `).join('')}
            </ul>
        `;
    } catch (err) {
        listaPreferiti.innerHTML = '<p>Errore nel caricamento preferiti</p>';
    }
});

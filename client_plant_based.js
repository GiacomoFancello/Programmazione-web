document.addEventListener('DOMContentLoaded', () => {
    const auth = window.auth;

    document.querySelectorAll('.btn-preferito').forEach(async (btn) => {
        const piantaId = Number(btn.dataset.piantaId);

        if (!auth || !auth.isAuthenticated()) {
            btn.disabled = true;
            btn.title = 'Registrati per salvare preferiti';
            return;
        }

        try {
            const res = await fetch(`/api/preferiti/check/${piantaId}`, {
                headers: { Authorization: `Bearer ${auth.getToken()}` }
            });
            const data = await res.json();

            if (data.isFavorite) {
                btn.textContent = '♥ Preferito';
                btn.classList.add('favorite');
            }
        } catch (err) {
            // ...existing code...
        }
    });

    document.querySelectorAll('.btn-preferito').forEach((btn) => {
        btn.addEventListener('click', async () => {
            if (!auth || !auth.isAuthenticated()) {
                alert('Devi essere registrato per salvare preferiti');
                window.location.href = 'login.html';
                return;
            }

            const piantaId = Number(btn.dataset.piantaId);

            try {
                const isFavorite = btn.classList.contains('favorite');
                const url = isFavorite
                    ? `/api/preferiti/remove/${piantaId}`
                    : '/api/preferiti/add';

                const method = isFavorite ? 'DELETE' : 'POST';
                const options = {
                    method,
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${auth.getToken()}`
                    }
                };

                if (!isFavorite) {
                    options.body = JSON.stringify({ pianta_id: piantaId });
                }

                const res = await fetch(url, options);
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || 'Errore preferiti');
                }

                btn.classList.toggle('favorite');
                btn.textContent = btn.classList.contains('favorite') ? '♥ Preferito' : '♡ Preferito';
            } catch (err) {
                alert(err.message || 'Errore nel salvataggio preferito');
            }
        });
    });
});

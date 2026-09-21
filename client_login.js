// client_login.js
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('form-login');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Evita il ricaricamento della pagina

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    alert(`Benvenuto ${data.utente.nome}!`);
                    // Reindirizza alla home page dopo il login
                    window.location.href = '/home.html';
                } else {
                    alert(`Errore: ${data.error}`);
                }
            } catch (error) {
                console.error('Errore durante la richiesta:', error);
                alert('Impossibile connettersi al server.');
            }
        });
    }
});
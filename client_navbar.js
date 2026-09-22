document.addEventListener('DOMContentLoaded', () => {
    const auth = window.auth;

    if (!auth) {
        console.error('AuthManager non disponibile');
        return;
    }

    const navbar = document.querySelector('.navbar ul');

    if (!navbar) {
        console.error('Navbar non trovata');
        return;
    }

    function renderUserIcon() { //creazione icona utente
        let userItem = navbar.querySelector('.user-item');

        if (auth.isAuthenticated()) {
            const utente = auth.getUtente();
            const firstLetter = utente.nome?.charAt(0).toUpperCase() || 'U';

            if (!userItem) {
                userItem = document.createElement('li');
                userItem.className = 'user-item';
                navbar.appendChild(userItem);
            }

            userItem.innerHTML = `
                <div class="user-icon" id="user-icon-btn">${firstLetter}</div>
                <div class="user-dropdown hidden" id="user-dropdown">
                    <ul>
                        <li onclick="navigateTo('profilo.html')">Dati</li>
                        <li onclick="navigateTo('preferiti.html')">Preferiti</li>
                        <li onclick="navigateTo('impostazioni.html')">Impostazioni</li>
                        <li onclick="logoutUser()">Logout</li>
                    </ul>
                </div>
            `;

            document.getElementById('user-icon-btn').addEventListener('click', toggleDropdown);

            document.addEventListener('click', (e) => {    //se l'utente clicca in un punto qualsiasi fuori dal blocco chiude il menu a tendina
                const dropdown = document.getElementById('user-dropdown');
                const icon = document.getElementById('user-icon-btn');
                if (!e.target.closest('.user-item') && dropdown && !dropdown.classList.contains('hidden')) {
                    dropdown.classList.add('hidden');
                }
            });
        } else {
            if (userItem) userItem.remove();
        }
    }

    window.navigateTo = (path) => {
        window.location.href = path;
    };

    window.logoutUser = () => {
        auth.logout();
        alert('Logout effettuato');
        renderUserIcon();
        window.location.href = 'home.html';
    };

    window.toggleDropdown = () => {  //visine/nascoste menu a tendina
        const dropdown = document.getElementById('user-dropdown');
        if (dropdown) {
            dropdown.classList.toggle('hidden');
        }
    };

    renderUserIcon();

    window.addEventListener('storage', () => {
        auth.token = localStorage.getItem('token');
        auth.utente = localStorage.getItem('utente') ? JSON.parse(localStorage.getItem('utente')) : null;
        renderUserIcon();
    });
});

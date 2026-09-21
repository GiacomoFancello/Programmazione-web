class AuthManager {
    constructor() {
        this.token = localStorage.getItem('token');
        this.utente = localStorage.getItem('utente') ? JSON.parse(localStorage.getItem('utente')) : null;
    }

    async signup(nome, cognome, email, password, compleanno) {
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome, cognome, email, password, compleanno })
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('utente', JSON.stringify(data.utente));
                this.token = data.token;
                this.utente = data.utente;
                return { success: true, message: 'Registrazione effettuata' };
            } else {
                return { success: false, message: data.error };
            }
        } catch (err) {
            return { success: false, message: 'Errore di connessione' };
        }
    }

    async login(email, password) {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('utente', JSON.stringify(data.utente));
                this.token = data.token;
                this.utente = data.utente;
                return { success: true, message: 'Login effettuato' };
            } else {
                return { success: false, message: data.error };
            }
        } catch (err) {
            return { success: false, message: 'Errore di connessione' };
        }
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('utente');
        this.token = null;
        this.utente = null;
    }

    isAuthenticated() {
        return !!this.token && !!this.utente;
    }

    getUtente() {
        return this.utente;
    }

    getToken() {
        return this.token;
    }
}

// Crea istanza globale
window.auth = new AuthManager();

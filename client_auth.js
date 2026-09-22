class AuthManager {
    // 1. Carica la sessione salvata dal browser
    constructor() {
        this.token = localStorage.getItem('token');
        this.utente = localStorage.getItem('utente') ? JSON.parse(localStorage.getItem('utente')) : null;
    }

    // 2. Invia i dati al server e salva il token in caso di successo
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

    // 3. Autentica l'utente e memorizza la sessione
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

    // 4. Cancella la sessione locale
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('utente');
        this.token = null;
        this.utente = null;
    }

    // 5. Verifiche e Getters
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

// Istanza accessibile globalmente
window.auth = new AuthManager();

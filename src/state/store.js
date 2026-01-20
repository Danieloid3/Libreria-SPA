let store = {
    user: null,
    books: [],
    reservations: []
};

const STORAGE_KEY = 'biblioteca_session';

export function initStore() {
    // Cargar sesión de localStorage
    const savedSession = localStorage.getItem(STORAGE_KEY);
    if (savedSession) {
        try {
            const data = JSON.parse(savedSession);
            store.user = data.user;
        } catch (error) {
            console.error('Error al cargar sesión:', error);
            localStorage.removeItem(STORAGE_KEY);
        }
    }
}

export function getStore() {
    return store;
}

export function setUser(user) {
    store.user = user;
    // Persistir en localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user }));
}

export function logout() {
    store.user = null;
    store.books = [];
    store.reservations = [];
    localStorage.removeItem(STORAGE_KEY);
}

export function setBooks(books) {
    store.books = books;
}

export function setReservations(reservations) {
    store.reservations = reservations;
}

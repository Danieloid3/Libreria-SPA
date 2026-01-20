import LoginView from '../views/login.js';
import RegisterView from '../views/register.js';
import DashboardView from '../views/dashboard.js';
import CreateBookView from '../views/createBook.js';
import EditBookView from '../views/editBook.js';
import ReservationsView from '../views/reservations.js';
import NotFoundView from '../views/notFound.js';
import { getStore } from '../state/store.js';

let mainContainer;

const routes = {
    '/': LoginView,
    '/login': LoginView,
    '/register': RegisterView,
    '/dashboard': DashboardView,
    '/dashboard/books/create': CreateBookView,
    '/dashboard/books/edit': EditBookView,
    '/dashboard/reservations': ReservationsView,
    '/not-found': NotFoundView
};

// Rutas que requieren autenticación
const protectedRoutes = [
    '/dashboard',
    '/dashboard/books/create',
    '/dashboard/books/edit',
    '/dashboard/reservations'
];

// Rutas solo para bibliotecarios
const librarianRoutes = [
    '/dashboard/books/create',
    '/dashboard/books/edit'
];

// Rutas de auth que no se pueden acceder si ya estás autenticado
const authRoutes = ['/login', '/register'];

function isAuthenticated() {
    const store = getStore();
    return store.user !== null;
}

function isLibrarian() {
    const store = getStore();
    return store.user && store.user.role === 'bibliotecario';
}

function guardRoute(path) {
    const authenticated = isAuthenticated();

    // Si intentas acceder a rutas de auth estando autenticado
    if (authenticated && authRoutes.includes(path)) {
        return '/dashboard';
    }

    // Si intentas acceder a rutas protegidas sin estar autenticado
    if (!authenticated && protectedRoutes.includes(path)) {
        return '/not-found';
    }

    // Si intentas acceder a rutas de bibliotecario sin serlo
    if (authenticated && librarianRoutes.includes(path) && !isLibrarian()) {
        return '/not-found';
    }

    return path;
}

export function navigateTo(path) {
    const guardedPath = guardRoute(path);
    window.location.hash = guardedPath;
}

function renderView() {
    let path = window.location.hash.slice(1) || '/';

    // Aplicar guardian de rutas
    const guardedPath = guardRoute(path);

    // Si el guardian redirige, actualizar el hash
    if (guardedPath !== path) {
        window.location.hash = guardedPath;
        path = guardedPath;
    }

    const ViewComponent = routes[path] || NotFoundView;

    // Limpiar contenedor
    mainContainer.innerHTML = '';

    // Renderizar nueva vista con animación
    const view = ViewComponent();
    view.classList.add('fade-in');
    mainContainer.appendChild(view);

    // Scroll al top
    window.scrollTo(0, 0);
}

export function initRouter(container) {
    mainContainer = container;

    // Escuchar cambios en el hash
    window.addEventListener('hashchange', renderView);

    // Renderizar vista inicial
    renderView();
}

export { navigateTo as navigate };

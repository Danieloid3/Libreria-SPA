import { navigateTo } from '../router/router.js';
import { getStore, logout } from '../state/store.js';

export default function Navbar() {
    const nav = document.createElement('nav');
    nav.className = 'navbar navbar-expand-lg custom-navbar sticky-top';

    const store = getStore();
    const isAuthenticated = store.user !== null;
    const isLibrarian = store.user?.role === 'bibliotecario';

    nav.innerHTML = `
        <div class="container">
            <a class="navbar-brand fw-bold" href="#/dashboard">
                <i class="bi bi-book-fill me-2"></i>
                Biblioteca Virtual
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    ${!isAuthenticated ? `
                        <li class="nav-item">
                            <a class="nav-link" href="#/login">Iniciar Sesión</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#/register">Registrarse</a>
                        </li>
                    ` : `
                        <li class="nav-item">
                            <a class="nav-link" href="#/dashboard">
                                <i class="bi bi-house-door me-1"></i>Inicio
                            </a>
                        </li>
                        ${isLibrarian ? `
                            <li class="nav-item">
                                <a class="nav-link" href="#/dashboard/books/create">
                                    <i class="bi bi-plus-circle me-1"></i>Agregar Libro
                                </a>
                            </li>
                        ` : ''}
                        <li class="nav-item">
                            <a class="nav-link" href="#/dashboard/reservations">
                                <i class="bi bi-bookmark me-1"></i>Reservas
                            </a>
                        </li>
                        <li class="nav-item">
                            <span class="nav-link">
                                <i class="bi bi-person-circle me-1"></i>${store.user.name}
                            </span>
                        </li>
                        <li class="nav-item">
                            <button class="btn btn-sm btn-outline-danger ms-2" id="logoutBtn">
                                <i class="bi bi-box-arrow-right me-1"></i>Salir
                            </button>
                        </li>
                    `}
                </ul>
            </div>
        </div>
    `;

    // Event listeners
    if (isAuthenticated) {
        const logoutBtn = nav.querySelector('#logoutBtn');
        logoutBtn?.addEventListener('click', () => {
            logout();
            navigateTo('/login');
            window.location.reload();
        });
    }

    return nav;
}

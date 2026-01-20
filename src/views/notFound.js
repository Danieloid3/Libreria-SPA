import { navigateTo } from '../router/router.js';

export default function NotFoundView() {
    const section = document.createElement('section');
    section.id = 'notFound';
    section.className = 'text-center py-5';

    section.innerHTML = `
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-6">
                    <div class="card shadow-lg p-5">
                        <i class="bi bi-exclamation-triangle-fill text-warning" style="font-size: 5rem;"></i>
                        <h1 class="display-4 mt-4">Acceso Denegado</h1>
                        <p class="lead text-muted mt-3">
                            No tienes permisos para acceder a esta página o necesitas iniciar sesión.
                        </p>
                        <div class="d-flex gap-2 justify-content-center mt-4">
                            <button class="btn btn-primary" id="loginBtn">
                                <i class="bi bi-box-arrow-in-right me-2"></i>
                                Iniciar Sesión
                            </button>
                            <button class="btn btn-secondary" id="homeBtn">
                                <i class="bi bi-house-door me-2"></i>
                                Ir al Inicio
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    section.querySelector('#loginBtn').addEventListener('click', () => {
        navigateTo('/login');
    });

    section.querySelector('#homeBtn').addEventListener('click', () => {
        navigateTo('/dashboard');
    });

    return section;
}

import { login } from '../services/authService.js';
import { navigateTo } from '../router/router.js';

export default function LoginView() {
    const section = document.createElement('section');
    section.id = 'login';

    section.innerHTML = `
        <div class="auth-container">
            <h2><i class="bi bi-lock-fill me-2"></i>Iniciar Sesión</h2>
            <form id="loginForm">
                <div class="mb-3">
                    <label for="email" class="form-label">Correo Electrónico</label>
                    <input type="email" class="form-control" id="email" required>
                </div>
                <div class="mb-3">
                    <label for="password" class="form-label">Contraseña</label>
                    <input type="password" class="form-control" id="password" required>
                </div>
                <div id="errorMsg" class="alert alert-danger d-none"></div>
                <button type="submit" class="btn btn-primary w-100 mb-3">
                    Iniciar Sesión
                </button>
                <p class="text-center mb-0">
                    ¿No tienes cuenta? 
                    <a href="#/register" class="text-decoration-none">Regístrate aquí</a>
                </p>
            </form>
            <div class="mt-4 p-3 bg-light rounded">
                <p class="mb-1 small"><strong>Usuarios de prueba:</strong></p>
                <p class="mb-1 small">📚 Bibliotecario: admin@biblioteca.com / admin123</p>
                <p class="mb-0 small">👤 Visitante: visitante@ejemplo.com / visitante123</p>
            </div>
        </div>
    `;

    const form = section.querySelector('#loginForm');
    const errorMsg = section.querySelector('#errorMsg');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = section.querySelector('#email').value;
        const password = section.querySelector('#password').value;

        const result = await login(email, password);

        if (result.success) {
            navigateTo('/dashboard');
            window.location.reload(); // Recargar para actualizar navbar
        } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('d-none');
        }
    });

    return section;
}

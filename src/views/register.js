import { register } from '../services/authService.js';
import { navigateTo } from '../router/router.js';

export default function RegisterView() {
    const section = document.createElement('section');
    section.id = 'register';

    section.innerHTML = `
        <div class="auth-container">
            <h2><i class="bi bi-person-plus-fill me-2"></i>Registro</h2>
            <form id="registerForm">
                <div class="mb-3">
                    <label for="name" class="form-label">Nombre Completo</label>
                    <input type="text" class="form-control" id="name" required>
                </div>
                <div class="mb-3">
                    <label for="email" class="form-label">Correo Electrónico</label>
                    <input type="email" class="form-control" id="email" required>
                </div>
                <div class="mb-3">
                    <label for="password" class="form-label">Contraseña</label>
                    <input type="password" class="form-control" id="password" required minlength="6">
                </div>
                <div class="mb-3">
                    <label for="role" class="form-label">Tipo de Usuario</label>
                    <select class="form-select" id="role" required>
                        <option value="visitante">Visitante</option>
                        <option value="bibliotecario">Bibliotecario</option>
                    </select>
                </div>
                <div id="errorMsg" class="alert alert-danger d-none"></div>
                <button type="submit" class="btn btn-primary w-100 mb-3">
                    Registrarse
                </button>
                <p class="text-center mb-0">
                    ¿Ya tienes cuenta? 
                    <a href="#/login" class="text-decoration-none">Inicia sesión aquí</a>
                </p>
            </form>
        </div>
    `;

    const form = section.querySelector('#registerForm');
    const errorMsg = section.querySelector('#errorMsg');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const userData = {
            name: section.querySelector('#name').value,
            email: section.querySelector('#email').value,
            password: section.querySelector('#password').value,
            role: section.querySelector('#role').value
        };

        const result = await register(userData);

        if (result.success) {
            navigateTo('/dashboard');
            window.location.reload();
        } else {
            errorMsg.textContent = result.error;
            errorMsg.classList.remove('d-none');
        }
    });

    return section;
}

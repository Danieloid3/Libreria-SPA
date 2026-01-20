export default function Modal(title, content, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    overlay.innerHTML = `
        <div class="modal-content-custom">
            <h3 class="mb-3">${title}</h3>
            <div class="modal-body-content">
                ${content}
            </div>
            <div class="d-flex gap-2 mt-3">
                <button class="btn btn-secondary flex-fill cancel-btn">Cancelar</button>
                <button class="btn btn-primary flex-fill confirm-btn">Confirmar</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    // Mostrar modal
    setTimeout(() => overlay.classList.add('active'), 10);

    // Event listeners
    overlay.querySelector('.cancel-btn').addEventListener('click', () => {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    });

    overlay.querySelector('.confirm-btn').addEventListener('click', () => {
        onConfirm();
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    });

    // Cerrar al hacer click fuera
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            setTimeout(() => overlay.remove(), 300);
        }
    });

    return overlay;
}

export default function Footer() {
    const footer = document.createElement('footer');
    footer.className = 'text-center';

    footer.innerHTML = `
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <p class="mb-0">
                        <i class="bi bi-book-heart me-2"></i>
                        &copy; 2026 Biblioteca Virtual. Sistema de Gestión SPA.
                    </p>
                    <p class="text-muted small mt-2">
                        Desarrollado con JavaScript, HTML5 y CSS3
                    </p>
                </div>
            </div>
        </div>
    `;

    return footer;
}

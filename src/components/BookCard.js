export default function BookCard(book, onReserve, onEdit, onDelete, isLibrarian) {
    const card = document.createElement('div');
    card.className = 'col-md-4 col-lg-3 mb-4';

    card.innerHTML = `
        <div class="card book-card">
            <img src="${book.image}" class="card-img-top" alt="${book.title}">
            <div class="card-body">
                <h5 class="card-title">${book.title}</h5>
                <p class="card-text text-muted mb-2">
                    <i class="bi bi-person me-1"></i>${book.author}
                </p>
                <p class="card-text small mb-2">
                    <i class="bi bi-tag me-1"></i>${book.category}
                </p>
                <p class="card-text small mb-3">
                    <span class="${book.available ? 'book-available' : 'book-unavailable'}">
                        ${book.available ? `Disponible (${book.stock})` : 'No disponible'}
                    </span>
                </p>
                <div class="d-flex gap-2">
                    ${isLibrarian ? `
                        <button class="btn btn-sm btn-warning flex-fill edit-btn" data-id="${book.id}">
                            <i class="bi bi-pencil"></i> Editar
                        </button>
                        <button class="btn btn-sm btn-danger delete-btn" data-id="${book.id}">
                            <i class="bi bi-trash"></i>
                        </button>
                    ` : `
                        <button class="btn btn-sm btn-primary flex-fill reserve-btn" 
                                data-id="${book.id}" 
                                ${!book.available ? 'disabled' : ''}>
                            <i class="bi bi-bookmark-plus"></i> Reservar
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;

    // Event listeners
    if (isLibrarian) {
        card.querySelector('.edit-btn')?.addEventListener('click', () => onEdit(book.id));
        card.querySelector('.delete-btn')?.addEventListener('click', () => onDelete(book.id));
    } else {
        card.querySelector('.reserve-btn')?.addEventListener('click', () => onReserve(book));
    }

    return card;
}

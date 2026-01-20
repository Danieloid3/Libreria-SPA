import { getBook, updateBook } from '../services/apiService.js';
import { navigateTo } from '../router/router.js';

export default function EditBookView() {
    const section = document.createElement('section');
    section.id = 'editBook';

    // Obtener ID del libro de la URL
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
    const bookId = urlParams.get('id');

    if (!bookId) {
        navigateTo('/dashboard');
        return section;
    }

    section.innerHTML = `
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card shadow">
                    <div class="card-body p-4">
                        <h2 class="mb-4">
                            <i class="bi bi-pencil-square me-2"></i>
                            Editar Libro
                        </h2>
                        <div id="formContainer">
                            <div class="loader"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    loadBookData();

    async function loadBookData() {
        try {
            const book = await getBook(bookId);

            const formHTML = `
                <form id="editBookForm">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="title" class="form-label">Título *</label>
                            <input type="text" class="form-control" id="title" value="${book.title}" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="author" class="form-label">Autor *</label>
                            <input type="text" class="form-control" id="author" value="${book.author}" required>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="isbn" class="form-label">ISBN *</label>
                            <input type="text" class="form-control" id="isbn" value="${book.isbn}" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="category" class="form-label">Categoría *</label>
                            <select class="form-select" id="category" required>
                                <option value="Ficción" ${book.category === 'Ficción' ? 'selected' : ''}>Ficción</option>
                                <option value="No Ficción" ${book.category === 'No Ficción' ? 'selected' : ''}>No Ficción</option>
                                <option value="Ciencia" ${book.category === 'Ciencia' ? 'selected' : ''}>Ciencia</option>
                                <option value="Historia" ${book.category === 'Historia' ? 'selected' : ''}>Historia</option>
                                <option value="Infantil" ${book.category === 'Infantil' ? 'selected' : ''}>Infantil</option>
                                <option value="Distopía" ${book.category === 'Distopía' ? 'selected' : ''}>Distopía</option>
                                <option value="Romance" ${book.category === 'Romance' ? 'selected' : ''}>Romance</option>
                                <option value="Tecnología" ${book.category === 'Tecnología' ? 'selected' : ''}>Tecnología</option>
                            </select>
                        </div>
                    </div>
                    <div class="mb-3">
                        <label for="description" class="form-label">Descripción *</label>
                        <textarea class="form-control" id="description" rows="3" required>${book.description}</textarea>
                    </div>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="stock" class="form-label">Stock Disponible *</label>
                            <input type="number" class="form-control" id="stock" min="0" value="${book.stock}" required>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label for="image" class="form-label">URL de Imagen</label>
                            <input type="url" class="form-control" id="image" value="${book.image}">
                        </div>
                    </div>
                    <div class="d-flex gap-2 mt-4">
                        <button type="button" class="btn btn-secondary flex-fill" id="cancelBtn">
                            <i class="bi bi-x-circle me-1"></i>Cancelar
                        </button>
                        <button type="submit" class="btn btn-primary flex-fill">
                            <i class="bi bi-save me-1"></i>Guardar Cambios
                        </button>
                    </div>
                </form>
            `;

            section.querySelector('#formContainer').innerHTML = formHTML;

            const form = section.querySelector('#editBookForm');
            const cancelBtn = section.querySelector('#cancelBtn');

            form.addEventListener('submit', async (e) => {
                e.preventDefault();

                const stock = parseInt(section.querySelector('#stock').value);

                const updatedBook = {
                    ...book,
                    title: section.querySelector('#title').value,
                    author: section.querySelector('#author').value,
                    isbn: section.querySelector('#isbn').value,
                    category: section.querySelector('#category').value,
                    description: section.querySelector('#description').value,
                    stock: stock,
                    available: stock > 0,
                    image: section.querySelector('#image').value
                };

                try {
                    await updateBook(bookId, updatedBook);
                    alert('✅ Libro actualizado exitosamente');
                    navigateTo('/dashboard');
                } catch (error) {
                    alert('❌ Error al actualizar el libro');
                }
            });

            cancelBtn.addEventListener('click', () => {
                navigateTo('/dashboard');
            });

        } catch (error) {
            section.querySelector('#formContainer').innerHTML =
                '<p class="text-danger">Error al cargar el libro</p>';
        }
    }

    return section;
}

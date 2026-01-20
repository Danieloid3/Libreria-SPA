import { createBook } from '../services/apiService.js';
import { navigateTo } from '../router/router.js';

export default function CreateBookView() {
    const section = document.createElement('section');
    section.id = 'createBook';

    section.innerHTML = `
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card shadow">
                    <div class="card-body p-4">
                        <h2 class="mb-4">
                            <i class="bi bi-plus-circle me-2"></i>
                            Agregar Nuevo Libro
                        </h2>
                        <form id="createBookForm">
                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <label for="title" class="form-label">Título *</label>
                                    <input type="text" class="form-control" id="title" required>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <label for="author" class="form-label">Autor *</label>
                                    <input type="text" class="form-control" id="author" required>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <label for="isbn" class="form-label">ISBN *</label>
                                    <input type="text" class="form-control" id="isbn" required>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <label for="category" class="form-label">Categoría *</label>
                                    <select class="form-select" id="category" required>
                                        <option value="">Seleccionar...</option>
                                        <option value="Ficción">Ficción</option>
                                        <option value="No Ficción">No Ficción</option>
                                        <option value="Ciencia">Ciencia</option>
                                        <option value="Historia">Historia</option>
                                        <option value="Infantil">Infantil</option>
                                        <option value="Distopía">Distopía</option>
                                        <option value="Romance">Romance</option>
                                        <option value="Tecnología">Tecnología</option>
                                    </select>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label for="description" class="form-label">Descripción *</label>
                                <textarea class="form-control" id="description" rows="3" required></textarea>
                            </div>
                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <label for="stock" class="form-label">Stock Disponible *</label>
                                    <input type="number" class="form-control" id="stock" min="0" required>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <label for="image" class="form-label">URL de Imagen</label>
                                    <input type="url" class="form-control" id="image" 
                                           placeholder="https://ejemplo.com/imagen.jpg">
                                </div>
                            </div>
                            <div class="d-flex gap-2 mt-4">
                                <button type="button" class="btn btn-secondary flex-fill" id="cancelBtn">
                                    <i class="bi bi-x-circle me-1"></i>Cancelar
                                </button>
                                <button type="submit" class="btn btn-primary flex-fill">
                                    <i class="bi bi-save me-1"></i>Guardar Libro
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    const form = section.querySelector('#createBookForm');
    const cancelBtn = section.querySelector('#cancelBtn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const stock = parseInt(section.querySelector('#stock').value);
        const imageUrl = section.querySelector('#image').value ||
            'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400';

        const bookData = {
            title: section.querySelector('#title').value,
            author: section.querySelector('#author').value,
            isbn: section.querySelector('#isbn').value,
            category: section.querySelector('#category').value,
            description: section.querySelector('#description').value,
            stock: stock,
            available: stock > 0,
            image: imageUrl
        };

        try {
            await createBook(bookData);
            alert('✅ Libro agregado exitosamente');
            navigateTo('/dashboard');
        } catch (error) {
            alert('❌ Error al agregar el libro');
        }
    });

    cancelBtn.addEventListener('click', () => {
        navigateTo('/dashboard');
    });

    return section;
}

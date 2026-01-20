import { getStore } from '../state/store.js';
import { getBooks, getReservations } from '../services/apiService.js';
import BookCard from '../components/BookCard.js';
import Modal from '../components/Modal.js';
import { navigateTo } from '../router/router.js';
import { createReservation, updateBook, deleteBook } from '../services/apiService.js';

export default function DashboardView() {
    const section = document.createElement('section');
    section.id = 'dashboard';

    const store = getStore();
    const isLibrarian = store.user.role === 'bibliotecario';

    section.innerHTML = `
        <div class="dashboard-header">
            <h1 class="mb-3">
                <i class="bi bi-house-door-fill me-2"></i>
                Bienvenid@ ${store.user.name}
            </h1>
            <p class="text-muted mb-0">
                <i class="bi bi-shield-check me-2"></i>
                Rol: <strong>${store.user.role === 'bibliotecario' ? 'Personal Bibliotecario' : 'Visitante'}</strong>
            </p>
        </div>
        
        <div class="row mb-4">
            <div class="col-md-4">
                <div class="stat-card">
                    <i class="bi bi-book"></i>
                    <h3 id="totalBooks">0</h3>
                    <p class="text-muted mb-0">Libros en Catálogo</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stat-card">
                    <i class="bi bi-check-circle"></i>
                    <h3 id="availableBooks">0</h3>
                    <p class="text-muted mb-0">Libros Disponibles</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stat-card">
                    <i class="bi bi-bookmark-fill"></i>
                    <h3 id="totalReservations">0</h3>
                    <p class="text-muted mb-0">${isLibrarian ? 'Total Reservas' : 'Mis Reservas'}</p>
                </div>
            </div>
        </div>
        
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2><i class="bi bi-collection me-2"></i>Catálogo de Libros</h2>
            <input type="text" class="form-control w-25" id="searchInput" placeholder="Buscar libros...">
        </div>
        
        <div id="booksContainer" class="row">
            <div class="loader"></div>
        </div>
    `;

    loadDashboardData();

    async function loadDashboardData() {
        try {
            const books = await getBooks();
            const reservations = await getReservations(isLibrarian ? null : store.user.id);

            // Actualizar estadísticas
            section.querySelector('#totalBooks').textContent = books.length;
            section.querySelector('#availableBooks').textContent = books.filter(b => b.available).length;
            section.querySelector('#totalReservations').textContent = reservations.length;

            // Renderizar libros
            renderBooks(books);

            // Búsqueda
            section.querySelector('#searchInput').addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();
                const filtered = books.filter(b =>
                    b.title.toLowerCase().includes(query) ||
                    b.author.toLowerCase().includes(query) ||
                    b.category.toLowerCase().includes(query)
                );
                renderBooks(filtered);
            });

        } catch (error) {
            console.error('Error cargando dashboard:', error);
        }
    }

    function renderBooks(books) {
        const container = section.querySelector('#booksContainer');
        container.innerHTML = '';

        if (books.length === 0) {
            container.innerHTML = '<div class="col-12 text-center"><p class="text-muted">No hay libros disponibles</p></div>';
            return;
        }

        books.forEach(book => {
            const bookCard = BookCard(
                book,
                handleReserve,
                handleEdit,
                handleDelete,
                isLibrarian
            );
            container.appendChild(bookCard);
        });
    }

    async function handleReserve(book) {
        const modal = Modal(
            'Confirmar Reserva',
            `<p>¿Deseas reservar el libro <strong>"${book.title}"</strong>?</p>`,
            async () => {
                try {
                    // Crear reserva
                    await createReservation({
                        bookId: book.id,
                        userId: store.user.id,
                        userName: store.user.name,
                        bookTitle: book.title,
                        date: new Date().toISOString().split('T')[0],
                        status: 'activa'
                    });

                    // Actualizar disponibilidad del libro
                    await updateBook(book.id, {
                        ...book,
                        stock: book.stock - 1,
                        available: book.stock - 1 > 0
                    });

                    alert('✅ Reserva realizada exitosamente');
                    loadDashboardData();
                } catch (error) {
                    alert('❌ Error al realizar la reserva');
                }
            }
        );
    }

    function handleEdit(bookId) {
        navigateTo(`/dashboard/books/edit?id=${bookId}`);
    }

    async function handleDelete(bookId) {
        const modal = Modal(
            'Confirmar Eliminación',
            `<p>¿Estás seguro de eliminar este libro del catálogo?</p>
             <p class="text-danger small">Esta acción no se puede deshacer.</p>`,
            async () => {
                try {
                    await deleteBook(bookId);
                    alert('✅ Libro eliminado exitosamente');
                    loadDashboardData();
                } catch (error) {
                    alert('❌ Error al eliminar el libro');
                }
            }
        );
    }

    return section;
}

import { getStore } from '../state/store.js';
import { getReservations, deleteReservation, getBook, updateBook } from '../services/apiService.js';

export default function ReservationsView() {
    const section = document.createElement('section');
    section.id = 'reservations';

    const store = getStore();
    const isLibrarian = store.user.role === 'bibliotecario';

    section.innerHTML = `
        <div class="card shadow">
            <div class="card-body">
                <h2 class="mb-4">
                    <i class="bi bi-bookmark-fill me-2"></i>
                    ${isLibrarian ? 'Todas las Reservas' : 'Mis Reservas'}
                </h2>
                <div id="reservationsContainer">
                    <div class="loader"></div>
                </div>
            </div>
        </div>
    `;

    loadReservations();

    async function loadReservations() {
        try {
            const reservations = await getReservations(isLibrarian ? null : store.user.id);

            const container = section.querySelector('#reservationsContainer');

            if (reservations.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-5">
                        <i class="bi bi-inbox" style="font-size: 4rem; color: #ccc;"></i>
                        <p class="text-muted mt-3">No hay reservas registradas</p>
                    </div>
                `;
                return;
            }

            const tableHTML = `
                <div class="table-responsive">
                    <table class="table table-hover">
                        <thead class="table-light">
                            <tr>
                                ${isLibrarian ? '<th>Usuario</th>' : ''}
                                <th>Libro</th>
                                <th>Fecha</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${reservations.map(res => `
                                <tr>
                                    ${isLibrarian ? `<td>${res.userName}</td>` : ''}
                                    <td><strong>${res.bookTitle}</strong></td>
                                    <td>${res.date}</td>
                                    <td>
                                        <span class="badge bg-success">${res.status}</span>
                                    </td>
                                    <td>
                                        <button class="btn btn-sm btn-danger cancel-btn" data-id="${res.id}" data-book-id="${res.bookId}">
                                            <i class="bi bi-x-circle me-1"></i>Cancelar
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;

            container.innerHTML = tableHTML;

            // Event listeners para cancelar reservas
            container.querySelectorAll('.cancel-btn').forEach(btn => {
                btn.addEventListener('click', async () => {
                    const resId = btn.dataset.id;
                    const bookId = btn.dataset.bookId;

                    if (confirm('¿Deseas cancelar esta reserva?')) {
                        try {
                            // Eliminar reserva
                            await deleteReservation(resId);

                            // Devolver disponibilidad al libro
                            const book = await getBook(bookId);
                            await updateBook(bookId, {
                                ...book,
                                stock: book.stock + 1,
                                available: true
                            });

                            alert('✅ Reserva cancelada exitosamente');
                            loadReservations();
                        } catch (error) {
                            alert('❌ Error al cancelar la reserva');
                        }
                    }
                });
            });

        } catch (error) {
            console.error('Error cargando reservas:', error);
        }
    }

    return section;
}

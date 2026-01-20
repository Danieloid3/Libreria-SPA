export const API_URL = 'http://localhost:3000';

export async function getBooks() {
    const response = await fetch(`${API_URL}/books`);
    return response.json();
}

export async function getBook(id) {
    const response = await fetch(`${API_URL}/books/${id}`);
    return response.json();
}

export async function createBook(bookData) {
    const response = await fetch(`${API_URL}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
    });
    return response.json();
}

export async function updateBook(id, bookData) {
    const response = await fetch(`${API_URL}/books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
    });
    return response.json();
}

export async function deleteBook(id) {
    const response = await fetch(`${API_URL}/books/${id}`, {
        method: 'DELETE'
    });
    return response.ok;
}

export async function getReservations(userId = null) {
    let url = `${API_URL}/reservations`;
    if (userId) {
        url += `?userId=${userId}`;
    }
    const response = await fetch(url);
    return response.json();
}

export async function createReservation(reservationData) {
    const response = await fetch(`${API_URL}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reservationData)
    });
    return response.json();
}

export async function deleteReservation(id) {
    const response = await fetch(`${API_URL}/reservations/${id}`, {
        method: 'DELETE'
    });
    return response.ok;
}

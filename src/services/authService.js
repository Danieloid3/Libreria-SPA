import { API_URL } from './apiService.js';
import { setUser } from '../state/store.js';

export async function login(email, password) {
    try {
        const response = await fetch(`${API_URL}/users?email=${email}&password=${password}`);
        const users = await response.json();

        if (users.length === 0) {
            throw new Error('Credenciales inválidas');
        }

        const user = users[0];
        setUser(user);

        return { success: true, user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

export async function register(userData) {
    try {
        // Verificar si el email ya existe
        const checkResponse = await fetch(`${API_URL}/users?email=${userData.email}`);
        const existingUsers = await checkResponse.json();

        if (existingUsers.length > 0) {
            throw new Error('El email ya está registrado');
        }

        // Crear nuevo usuario
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        const newUser = await response.json();
        setUser(newUser);

        return { success: true, user: newUser };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

import axios from 'axios';

class AuthService {
    constructor() {
        this.app = axios.create({
            baseURL: process.env.REACT_APP_API_URL
        });

        // Interceptor para añadir el token a todas las solicitudes
        this.app.interceptors.request.use((config) => {
            const token = localStorage.getItem('authToken');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });
    }

    // Obtener el perfil del usuario actual
    getProfile = () => {
        return this.app.get('/auth/profile');
    }

    // Actualizar el perfil del usuario
    updateProfile = (profileData) => {
        return this.app.put('/auth/profile', profileData);
    }

    // Actualizar la contraseña
    updatePassword = (passwordData) => {
        return this.app.put('/auth/password', passwordData);
    }
}

export default new AuthService(); 
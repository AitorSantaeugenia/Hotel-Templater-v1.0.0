import axios from 'axios';

class UploadService {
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

	fileUpload = (formData) => {
		return this.app.post('/upload/image', formData, {
			headers: {
				'Content-Type': 'multipart/form-data'
			}
		});
	}
}

export default new UploadService();

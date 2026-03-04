const updateUser = async (userData) => {
    try {
        const response = await axios.put(`${API_URL}/users/profile`, userData, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
}; 
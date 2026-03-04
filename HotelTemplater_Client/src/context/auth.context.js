import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
const API_URL = process.env.REACT_APP_API_URL;

const AuthContext = React.createContext();

// Custom hook to use the auth context
export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error('useAuth must be used within an AuthProviderWrapper');
	}
	return context;
};

function AuthProviderWrapper(props) {
	const [ isLoggedIn, setIsLoggedIn ] = useState(false);
	const [ isLoading, setIsLoading ] = useState(true);
	const [ userData, setUserData ] = useState(null);
	const [ user, setUser ] = useState(null);
	const [ isAdmin, setIsAdmin ] = useState(false);

	const verifyStoredToken = () => {
		const storedToken = localStorage.getItem('authToken');
		
		if (storedToken) {
			axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
			
			axios
				.get(`${API_URL}/auth/verify`)
				.then((response) => {
					const user = response.data;
					setUser(user);
					setUserData(user);
					setIsLoggedIn(true);
					setIsAdmin(user.role === 'admin');
					setIsLoading(false);
				})
				.catch((error) => {
					console.error('Token verification failed:', error);
					// Si el token es inválido, lo eliminamos
					if (error.response && error.response.status === 401) {
						localStorage.removeItem('authToken');
						delete axios.defaults.headers.common['Authorization'];
					}
					setIsLoggedIn(false);
					setUser(null);
					setUserData(null);
					setIsAdmin(false);
					setIsLoading(false);
				});
		} else {
			// If the token is not available
			setIsLoading(false);
		}
	};

	const logInUser = (token) => {
		localStorage.setItem('authToken', token);
		verifyStoredToken();

		/* 
      After saving the token in the localStorage we call the
      function `verifyStoredToken` which sends a new request to the
      server to verify the token. Upon receiving the response the function 
      `verifyStoredToken` updates the state variables `isLoggedIn`, `user` and `isLoading`
    */
	};

	const logOutUser = () => {
		// Upon logout, remove the token from the localStorage
		localStorage.removeItem('authToken');

		// Update the state variables
		setIsLoggedIn(false);
		setUser(null);
		setUserData(null);
		setIsAdmin(false);
	};

	const updateUser = async (userData) => {
		const storedToken = localStorage.getItem('authToken');
		
		try {
			const response = await axios.put(
				`${API_URL}/auth/update-profile`,
				userData,
				{ headers: { Authorization: `Bearer ${storedToken}` } }
			);
			
			// Actualizar el estado con los nuevos datos del usuario
			const updatedUser = response.data.user;
			setUser(updatedUser);
			setUserData(updatedUser);
			return response.data;
		} catch (error) {
			console.error('Error updating user profile:', error);
			throw error;
		}
	};

	useEffect(() => {
		verifyStoredToken();
	}, []);

	return (
		<AuthContext.Provider value={{ 
			isLoggedIn, 
			isLoading, 
			user, 
			userData, 
			setUserData, 
			logInUser, 
			logOutUser,
			updateUser,
			isAdmin
		}}>
			{props.children}
		</AuthContext.Provider>
	);
}

export { AuthProviderWrapper, AuthContext };

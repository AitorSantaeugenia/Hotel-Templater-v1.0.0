import './App.css';
import { Switch, Route, Redirect } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Slide } from 'react-toastify';

//components
import Nav from './components/NavbarMenu/NavbarMenu.js';
import PrivateRoute from './components/PrivateRoute';
import AnonRoute from './components/AnonRoute';
import ProtectedAdminRoute from './components/ProtectedAdminRoute';
import Footer from './components/Footer/Footer.js';
import Habitaciones from './components/Habitaciones/Habitaciones';
import AvailabilityCalendar from './components/AvailabilityCalendar/AvailabilityCalendar';

//pages
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';

//Pages hotels
import Hotel from './pages/Hotel';
import Restaurante from './pages/Restaurante';
import Tienda from './pages/Tienda';
import Contacto from './pages/Contacto';
import Services from './pages/Services';

//Pages dashboard
import Paginas from './pages/Dashboard/Paginas';
import PaginasHotel from './pages/Dashboard/Paginas/Hotel';
import PaginasHabitaciones from './pages/Dashboard/Paginas/Habitaciones';
import PaginasRestaurante from './pages/Dashboard/Paginas/Restaurante';
import PaginasTienda from './pages/Dashboard/Paginas/Tienda';
import PaginasContacto from './pages/Dashboard/Paginas/Contacto';

//Dashboard
import Dashboard from './pages/Dashboard/Dashboard';
import Usuarios from './pages/Dashboard/Users';
import Estadisticas from './pages/Dashboard/Estadisticas';

//Dashboard otros
import Gestor from './pages/Dashboard/Gestor';
import Mensajes from './pages/Dashboard/Mensajes';
import Perfil from './pages/Dashboard/Perfil';
import PerfilPublic from './pages/Perfil';
import Soporte from './pages/Dashboard/Soporte';

import BookingDetails from './components/BookingDetails/BookingDetails';
import BookingConfirmation from './components/BookingConfirmation/BookingConfirmation';
import { APP_NAME, APP_VERSION } from './config';
import { useEffect } from 'react';

function App() {
	useEffect(() => {
		document.title = `${APP_NAME} · v${APP_VERSION}`;
	}, []);

	return (
		<div className="App">
			<Nav />
			<div className="main__Body">
				<Switch>
					{/* Public routes */}
					<Route exact path="/" component={HomePage} />
					<Route exact path="/rooms" component={Habitaciones} />
					<Route exact path="/services" component={Services} />
					{/* <Route exact path="/restaurant" component={Restaurante} />
					<Route exact path="/shop" component={Tienda} /> */}
					<Route exact path="/contact" component={Contacto} />
					<Route exact path="/availability-calendar" component={AvailabilityCalendar} />
					
					{/* Protected user routes */}
					<PrivateRoute exact path="/booking-details" component={BookingDetails} />
					<PrivateRoute exact path="/booking-confirmation/:bookingId" component={BookingConfirmation} />
					<PrivateRoute exact path="/dashboard/perfil" component={Perfil} />
					<PrivateRoute exact path="/profile" component={PerfilPublic} />
					<Route exact path="/perfil" render={() => <Redirect to="/profile" />} />
					
					{/* Protected admin routes */}
					<ProtectedAdminRoute path="/paginas" exact component={Paginas} />
					<ProtectedAdminRoute path="/paginas/hotel" exact component={PaginasHotel} />
					<ProtectedAdminRoute path="/paginas/habitaciones" exact component={PaginasHabitaciones} />
					<ProtectedAdminRoute path="/paginas/contacto" exact component={PaginasContacto} />
					<ProtectedAdminRoute path="/dashboard" component={Dashboard} />
					<ProtectedAdminRoute exact path="/dashboard/usuarios" component={Usuarios} />
					<ProtectedAdminRoute exact path="/dashboard/estadisticas" component={Estadisticas} />
					<ProtectedAdminRoute exact path="/gestor" component={Gestor} />
					<ProtectedAdminRoute exact path="/mensajes" component={Mensajes} />
					<ProtectedAdminRoute exact path="/soporte" component={Soporte} />

					{/* Auth routes */}
					<AnonRoute exact path="/signup" component={SignupPage} />
					<AnonRoute exact path="/login" component={LoginPage} />
				</Switch>
			</div>
			<Footer />
			<ToastContainer
				position="top-right"
				autoClose={5000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
				theme="light"
				style={{ zIndex: 9999 }}
			/>
		</div>
	);
}

export default App;

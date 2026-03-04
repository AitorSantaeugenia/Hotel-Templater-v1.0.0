import './Restaurante.css';
import { FaClock, FaUtensils, FaPhone, FaEye } from 'react-icons/fa';
import { Badge } from 'react-bootstrap';

function RestauranteComponent() {
	return (
		<div className="habitacionesDiv__Container">
			<div className="row">
				<div className="col-md-4 mb-4">
					<div className="card h-100">
						<img
							className="card-img-top"
							src="https://www.vinccihoteles.com/sites/default/files/styles/flexslider_full/public/foto-34-restaurante-desayuno.jpg?itok=BiLWei23"
							alt="Restaurant"
						/>
						<div className="card-body">
							<div className="d-flex justify-content-between align-items-start mb-2">
								<h5 className="card-title mb-0">Restaurante Principal</h5>
								<Badge bg="success">Open</Badge>
							</div>
							<div className="card-text">
								<div className="mb-2">
									<FaClock className="me-2" /> 7:00 - 23:00
								</div>
								<div className="mb-2">
									<FaUtensils className="me-2" /> Cocina Internacional
								</div>
								<div className="mb-2">
									<FaPhone className="me-2" /> +34 123 456 789
								</div>
								<div className="mb-2">
									<strong>Descripción:</strong>
									<p className="text-muted">
										Disfrute de una experiencia culinaria excepcional en nuestro restaurante principal. 
										Ofrecemos una amplia selección de platos internacionales y locales.
									</p>
								</div>
								<div className="mb-2">
									<strong>Especialidades:</strong>
									<div className="d-flex flex-wrap gap-1 mt-1">
										<Badge bg="secondary" className="me-1">Mariscos</Badge>
										<Badge bg="secondary" className="me-1">Carnes</Badge>
										<Badge bg="secondary" className="me-1">Postres</Badge>
									</div>
								</div>
							</div>
							<div className="d-flex justify-content-between align-items-center">
								<Badge bg="info" className="text-dark">
									<FaEye className="me-1" /> Ver Menú
								</Badge>
								<a className="btn btn-primary noDecoration" href="/reservar/:id">
									Reservar Mesa
								</a>
							</div>
						</div>
					</div>
				</div>

				<div className="col-md-4 mb-4">
					<div className="card h-100">
						<img
							className="card-img-top"
							src="https://www.vinccihoteles.com/sites/default/files/styles/flexslider_full/public/foto-34-restaurante-desayuno.jpg?itok=BiLWei23"
							alt="Bar"
						/>
						<div className="card-body">
							<div className="d-flex justify-content-between align-items-start mb-2">
								<h5 className="card-title mb-0">Bar Lounge</h5>
								<Badge bg="success">Open</Badge>
							</div>
							<div className="card-text">
								<div className="mb-2">
									<FaClock className="me-2" /> 12:00 - 02:00
								</div>
								<div className="mb-2">
									<FaUtensils className="me-2" /> Cócteles & Tapas
								</div>
								<div className="mb-2">
									<FaPhone className="me-2" /> +34 123 456 790
								</div>
								<div className="mb-2">
									<strong>Descripción:</strong>
									<p className="text-muted">
										Relájese en nuestro elegante bar lounge con cócteles artesanales y 
										aperitivos seleccionados. El lugar perfecto para socializar.
									</p>
								</div>
								<div className="mb-2">
									<strong>Especialidades:</strong>
									<div className="d-flex flex-wrap gap-1 mt-1">
										<Badge bg="secondary" className="me-1">Cócteles</Badge>
										<Badge bg="secondary" className="me-1">Tapas</Badge>
										<Badge bg="secondary" className="me-1">Vinos</Badge>
									</div>
								</div>
							</div>
							<div className="d-flex justify-content-between align-items-center">
								<Badge bg="info" className="text-dark">
									<FaEye className="me-1" /> Ver Menú
								</Badge>
								<a className="btn btn-primary noDecoration" href="/reservar/:id">
									Reservar Mesa
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default RestauranteComponent;

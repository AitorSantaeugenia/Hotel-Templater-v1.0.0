//import Sidebar
import Sidebar from '../Sidebar/Sidebar';

import './Dashboard.css';
//icons react bootstrap

const Dashboard = () => {
	return (
		<div>
			<Sidebar />
			<div className="dashboardDiv__container">
				<h1>Create your Hotel Webpage</h1>
				<div>Hotel name</div>
				<div>Hotel stars</div>
				<div>Hotel logo</div>
				<div>Hotel info</div>
				<div>Hotel catchphrase1</div>
				<div>Hotel catchphrase2</div>
				<div>Hotel direction</div>
				<div>Hotel CP</div>
				<div>Hotel telefono</div>
				<div>Hotel email</div>
				<div>Hotel images</div>
				<div>Hotel main image</div>
				<div>Hotel rooms id</div>
				<div>Hotel restaurant id</div>
				<div>Hotel shop id</div>
				<div>Hotel reconocimientos images</div>
				<div>Hotel restaurant id</div>
				<div>Hotel comments</div>
			</div>
		</div>
	);
};

export default Dashboard;
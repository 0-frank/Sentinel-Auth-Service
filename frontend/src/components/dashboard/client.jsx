import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();

    const userData = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate("/login");
    };

    return (
        <div className="client-dashboard">
            <nav className="sentinel-navbar client-navbar">
                <div className="navbar-logo">Panel</div>
                <button className="btn-logout" onClick={handleLogout}>Cerrar Sesion</button>
            </nav>

            <main className="client-content">
                <header>
                    <h1>Bienvenido, {userData?.username || 'Usuario'}</h1>
                </header>

                <section className="client-grid">
                    <div className="client-card">
                        <h3>Estado de la cuenta</h3>
                        <p className="status-active">Activa</p>
                    </div>

                    <div className="client-card">
                        <h3>Tu correo</h3>
                        <p>{userData?.email || 'No disponible'}</p>
                    </div>

                    <div className="client-card">
                        <h3>ultimo Acceso</h3>
                        <p>{new Date().toLocaleDateString()}</p>

                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
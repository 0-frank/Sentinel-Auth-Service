import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();

    const userData = JSON.parse(localStorage.getItem('user'));
    console.log("Datos guardados en Sentinel:", userData);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate("/login");
    };

    return (
        <div>
            <nav>
                <div>Panel</div>
                <button onClick={handleLogout}>Cerrar Sesion</button>
            </nav>

            <main>
                <header>
                    <h1>Bienvenido, {userData?.username || 'Usuario'}</h1>
                </header>

                <section>
                    <div>
                        <h3>Estado de la cuenta</h3>
                        <p>Activa</p>
                    </div>

                    <div>
                        <h3>Tu correo</h3>
                        <p>{userData?.email || 'No disponible'}</p>
                    </div>

                    <div>
                        <h3>ultimo Acceso</h3>
                        <p>{new Date().toLocaleDateString()}</p>

                    </div>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
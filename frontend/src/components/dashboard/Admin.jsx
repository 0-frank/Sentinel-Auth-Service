import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../../api/axios";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const userData = JSON.parse(localStorage.getItem('user'));
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await api.get('/users');
                setUsers(response.data);
            } catch (error) {
                console.error("Error al cargar usuarios: ", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleDeleteUser = async (userId, username) => {
        if (confirm(`¿Estás seguro de que deseas eliminar al usuario "${username}" de la base de datos?`)) {
            try {
                await api.delete(`/users/${userId}`);

                setUsers(users.filter(user => user._id !== userId));
                alert("Usuario eliminado con éxito.");
            } catch (error) {
                console.error("Error al eliminar usuario:", error);
                alert("No se pudo eliminar al usuario.");
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate("/login");
    };

    return (
        <div className="admin-dashboard">
            <nav className="sentinel-navbar admin-navbar">
                <div className="navbar-logo">Panel de Administrador</div>

                <div>
                    <span className="admin-badge"> Rol: {userData?.roles?.[0] || 'admin'}</span>
                    <button className="btn-logout" onClick={handleLogout} style={{ marginLeft: '10px' }}>
                        Cerrar sesión
                    </button>
                </div>
            </nav>

            <main className="admin-content">
                <header>
                    <h1>Consola de Administración de Usuarios</h1>
                </header>

                <section>
                    <h3>Usuarios en la Base de Datos</h3>
                    {loading ? (
                        <p>Cargando usuarios...</p>
                    ) : users.length === 0 ? (
                        <p>No hay usuarios registrados</p>
                    ) : (
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Nombre de Usuario</th>
                                    <th>Email</th>
                                    <th>Rol asignado</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map(user => (
                                    <tr key={user._id}>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            {user.roles?.map(role => (
                                                <span key={role._id || role.name}>
                                                    {role.name || role}
                                                </span>
                                            ))}
                                        </td>
                                        <td>
                                            <button
                                                onClick={() => handleDeleteUser(user._id, user.username)}
                                                style={{ color: 'red', cursor: 'pointer' }}
                                            >
                                                Eliminar Usuario
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </section>
            </main>
        </div>
    );
};

export default AdminDashboard;
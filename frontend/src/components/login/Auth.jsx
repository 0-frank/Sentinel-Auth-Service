import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../../../api/axios";

export const Auth = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const isRegister = searchParams.get("register") === "true";

    const handleSubmit = async (formData) => {
        const email = formData.get("email");
        const password = formData.get("password");
        const username = formData.get("username");

        try {
            if (isRegister) {
                await api.post('/auth/register', { username, email, password });
                alert("Registro exitoso. Ahora puedes iniciar sesión.");
                setSearchParams({ register: "false" });
            } else {
                const response = await api.post('/auth/login', { email, password });

                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data));

                const userRoles = response.data.roles || [];
                if (userRoles.includes('admin')) {
                    window.location.href = "/admin";
                } else {
                    window.location.href = "/dashboard";
                }
            }
        } catch (error) {
            console.error("Error en Auth:", error);
            alert(error.response?.data?.message || "Error de conexión con el servidor");
        }
    };

    const toggleMode = () => {
        setSearchParams({ register: isRegister ? "false" : "true" });
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h2 className="auth-title">Sentinel {isRegister ? "Registro" : "Inicio"}</h2>
                <p className="auth-subtitle">Módulo de Autenticación y Control de Acceso</p>

                <form action={handleSubmit} className="auth-form">
                    {isRegister && (
                        <div className="auth-input-group">
                            <label className="auth-label" htmlFor="username">Nombre de usuario</label>
                            <input className="auth-input" id="username" name="username" type="text" required />
                        </div>
                    )}

                    <div className="auth-input-group">
                        <label className="auth-label" htmlFor="email">Email</label>
                        <input className="auth-input" id="email" name="email" type="email" required />
                    </div>

                    <div className="auth-input-group">
                        <label className="auth-label" htmlFor="password">Contraseña</label>
                        <input className="auth-input" id="password" name="password" type="password" required />
                    </div>

                    <button type="submit" className="auth-submit-btn">
                        {isRegister ? "Crear una cuenta" : "Acceder al sistema"}
                    </button>
                </form>

                <p className="auth-switch-text">
                    {isRegister ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}
                    <button className="auth-link" onClick={toggleMode}>
                        {isRegister ? "Inicia sesión" : "Regístrate"}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Auth;
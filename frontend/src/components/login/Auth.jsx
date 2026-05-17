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
                <h2>Sentinel {isRegister ? "Registro" : "Inicio"}</h2>

                <form action={handleSubmit}>
                    {isRegister && (
                        <>
                            <label htmlFor="username">Nombre de usuario</label>
                            <input id="username" name="username" type="text" required />
                        </>
                    )}

                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required />

                    <label htmlFor="password">Contraseña</label>
                    <input id="password" name="password" type="password" required />

                    <button type="submit">
                        {isRegister ? "Crear una cuenta" : "Acceder al sistema"}
                    </button>
                </form>

                <button onClick={toggleMode} className="toggle-btn">
                    {isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
                </button>
            </div>
        </div>
    );
};

export default Auth;
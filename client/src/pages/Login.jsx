
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { login } from "../services/authService";
import "./AuthPages.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { setUser } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await login({ email, password });

            sessionStorage.setItem("token", response.token);
            setUser(response.user);

            const destination = location.state?.from?.pathname || "/tasks";
            navigate(destination, { replace: true });
        } catch (error) {
            setError("Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-card">
            <h1>Welcome Back</h1>
            <p className="auth-subtitle">Log in to your workspace</p>

            {error && <div className="error-banner">{error}</div>}

            <form onSubmit={handleSubmit}>
                <label>Email Address</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Log in"}
                </button>
            </form>

            <p className="auth-footer">
                New here? <Link to="/signup">Create a workspace</Link>
            </p>
        </div>
    );
};

export default Login;

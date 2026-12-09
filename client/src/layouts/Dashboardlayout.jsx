
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    CheckSquare,
    Activity,
    Users,
    LogOut,
    User
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";
import "./DashboardLayout.css";

const DashboardLayout = () => {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            sessionStorage.removeItem("token");
            setUser(null);
            navigate("/login", { replace: true });
        }
    };

    return (
        <div className="dashboard-layout">

            <aside className="sidebar">
                <div className="brand">
                    <h2>PulseWorks AI</h2>
                    <span>Smart Workspace</span>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/dashboard">
                        <LayoutDashboard size={19} />
                        Dashboard
                    </NavLink>

                    <NavLink to="/tasks">
                        <CheckSquare size={19} />
                        My Tasks
                    </NavLink>

                    <NavLink to="/activities">
                        <Activity size={19} />
                        Activities
                    </NavLink>

                    {user?.role === "admin" && (
                        <NavLink to="/admin">
                            <Users size={19} />
                            Admin
                        </NavLink>
                    )}
                </nav>

                <button className="logout-btn" onClick={handleLogout}>
                    <LogOut size={19} />
                    Logout
                </button>
            </aside>

            <div className="dashboard-main">
                <header className="topbar">
                    <div>
                        <h3>Workspace</h3>
                        <p>Manage your work efficiently</p>
                    </div>

                    <div className="user-info">
                        <User size={20} />
                        <span>{user?.name || user?.email || "User"}</span>
                    </div>
                </header>

                <main className="dashboard-content">
                    <Outlet />
                </main>
            </div>

        </div>
    );
};

export default DashboardLayout;

import { Outlet } from "react-router-dom";

const PublicLayout = () => {
    return (
        <div className="public-layout">
            <header className="system-banner">
                PulseWorks AI | Development
            </header>

            <main className="public-content">
                <Outlet />
            </main>
        </div>
    );
};

export default PublicLayout;
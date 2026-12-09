
import { CheckSquare, Clock, Activity, Users } from "lucide-react";

const Dashboard = () => {
    const stats = [
        { title: "Total Tasks", value: "0", icon: CheckSquare },
        { title: "Pending Tasks", value: "0", icon: Clock },
        { title: "Activities", value: "0", icon: Activity },
        { title: "Completed Tasks", value: "0", icon: Users }
    ];

    return (
        <div>
            <h1>Dashboard</h1>
            <p style={{ color: "#64748b", marginTop: 8 }}>
                Welcome to your PulseWorks workspace.
            </p>

            <div className="stats-grid">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div className="stat-card" key={item.title}>
                            <Icon size={25} color="#2563eb" />
                            <p>{item.title}</p>
                            <h2>{item.value}</h2>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Dashboard;

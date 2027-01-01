import { useEffect, useState } from 'react';
import './Dashboard.css';

const activities = [
    {
        name: 'Paracetamol 500mg',
        action: 'Medicine added',
        date: 'Today, 10:30 AM',
        status: 'Completed',
    },
    {
        name: 'Amit Sharma',
        action: 'New customer registered',
        date: 'Today, 11:15 AM',
        status: 'Completed',
    },
    {
        name: 'ABC Medical Suppliers',
        action: 'Supplier updated',
        date: 'Today, 12:00 PM',
        status: 'Completed',
    },
];

function Dashboard({ user, onNavigate }) {

    // Dashboard Statistics
    const [totalMedicines, setTotalMedicines] = useState(null);
    const [totalCustomers, setTotalCustomers] = useState(null);
    const [totalSuppliers, setTotalSuppliers] = useState(null);
    const [todaySales, setTodaySales] = useState(null);

    // API Error States
    const [medicineError, setMedicineError] = useState('');
    const [customerError, setCustomerError] = useState('');
    const [supplierError, setSupplierError] = useState('');
    const [salesError, setSalesError] = useState('');

    // Fetch Dashboard Data
    useEffect(() => {

        const fetchDashboardData = async () => {

            // Fetch Total Medicines
            try {
                const response = await fetch(
                    'http://localhost:8080/api/dashboard/total-medicines'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch medicines');
                }

                const data = await response.text();
                setTotalMedicines(Number(data));

            } catch (error) {
                console.error('Medicine API Error:', error);
                setMedicineError('Unable to load');
            }

            // Fetch Total Customers
            try {
                const response = await fetch(
                    'http://localhost:8080/api/dashboard/total-customers'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch customers');
                }

                const data = await response.text();
                setTotalCustomers(Number(data));

            } catch (error) {
                console.error('Customer API Error:', error);
                setCustomerError('Unable to load');
            }

            // Fetch Total Suppliers
            try {
                const response = await fetch(
                    'http://localhost:8080/api/dashboard/total-suppliers'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch suppliers');
                }

                const data = await response.text();
                setTotalSuppliers(Number(data));

            } catch (error) {
                console.error('Supplier API Error:', error);
                setSupplierError('Unable to load');
            }

            // Fetch Today's Sales
            try {
                const response = await fetch(
                    'http://localhost:8080/api/dashboard/today-sales'
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch today's sales");
                }

                const data = await response.text();
                setTodaySales(Number(data));

            } catch (error) {
                console.error('Sales API Error:', error);
                setSalesError('Unable to load');
            }
        };

        fetchDashboardData();

    }, []);

    // Statistics Cards
    const stats = [
        {
            title: 'Total Medicines',
            value: medicineError
                ? medicineError
                : totalMedicines === null
                    ? 'Loading...'
                    : totalMedicines.toLocaleString('en-IN'),
            icon: '💊',
            description: 'Registered medicines',
        },
        {
            title: 'Total Customers',
            value: customerError
                ? customerError
                : totalCustomers === null
                    ? 'Loading...'
                    : totalCustomers.toLocaleString('en-IN'),
            icon: '👥',
            description: 'Registered customers',
        },
        {
            title: 'Total Suppliers',
            value: supplierError
                ? supplierError
                : totalSuppliers === null
                    ? 'Loading...'
                    : totalSuppliers.toLocaleString('en-IN'),
            icon: '🚚',
            description: 'Registered suppliers',
        },
        {
            title: "Today's Sales",
            value: salesError
                ? salesError
                : todaySales === null
                    ? 'Loading...'
                    : todaySales.toLocaleString('en-IN', {
                        style: 'currency',
                        currency: 'INR',
                        maximumFractionDigits: 2,
                    }),
            icon: '💰',
            description: 'Sales generated today',
        },
    ];

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="dashboard-sidebar">

                <div className="dashboard-brand">
                    <span className="dashboard-brand-icon">✚</span>
                    <div>
                        <h2>Medical Store</h2>
                        <p>Management System</p>
                    </div>
                </div>

                <nav className="dashboard-nav">

                    <p className="nav-heading">MAIN MENU</p>

                    <a href="#" className="nav-item active">📊 Dashboard</a>
                    <button
                        type="button"
                        className="nav-item"
                        onClick={() => onNavigate('medicines')}
                    >
                        💊 Medicines
                    </button>
                    <button
                        type="button"
                        className="nav-item"
                        onClick={() => onNavigate('expiry')}
                    >
                        📦 Inventory & Expiry Alerts
                    </button>
                    <button
                        type="button"
                        className="nav-item"
                        onClick={() => onNavigate('low-stock')}
                    >
                        ⚠️ Low Stock Alerts
                    </button>
                    <a href="#" className="nav-item">👥 Customers</a>
                    <a href="#" className="nav-item">🚚 Suppliers</a>
                    <a href="#" className="nav-item">🧾 Billing</a>
                    <a href="#" className="nav-item">📈 Sales & Reports</a>

                    <p className="nav-heading settings-heading">SETTINGS</p>

                    <a href="#" className="nav-item">👤 User Management</a>
                    <a href="#" className="nav-item">⚙️ Settings</a>

                </nav>

                <div className="sidebar-footer">
                    <span>🔒</span>
                    <div>
                        <strong>Secure System</strong>
                        <p>Version 1.0.0</p>
                    </div>
                </div>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                <header className="dashboard-header">

                    <div>
                        <h1>Dashboard Overview</h1>
                        <p>Welcome back! Here's what's happening today.</p>
                    </div>

                    <div className="dashboard-user">

                        <div className="user-avatar">
                            {user?.fullName?.charAt(0).toUpperCase() || 'U'}
                        </div>

                        <div>
                            <h3>{user?.fullName || 'User'}</h3>
                            <p>{user?.role || 'STAFF'}</p>
                        </div>

                    </div>

                </header>

                {/* Statistics */}
                <section className="stats-grid">

                    {stats.map((stat) => (

                        <div className="stat-card" key={stat.title}>

                            <div className="stat-top">
                                <span>{stat.title}</span>
                                <span className="stat-icon">{stat.icon}</span>
                            </div>

                            <h2>{stat.value}</h2>
                            <p>{stat.description}</p>

                        </div>

                    ))}

                </section>

                {/* Dashboard Content */}
                <section className="dashboard-content-grid">

                    <div className="dashboard-panel sales-panel">

                        <div className="panel-header">
                            <div>
                                <h2>Sales Overview</h2>
                                <p>Your sales performance</p>
                            </div>

                            <span className="period-label">This Week</span>
                        </div>

                        <div className="sales-placeholder">
                            <span>📈</span>
                            <h3>Sales Analytics</h3>
                            <p>Real-time sales charts will appear here.</p>
                        </div>

                    </div>

                    <div className="dashboard-panel inventory-panel">

                        <div className="panel-header">
                            <div>
                                <h2>Inventory Alerts</h2>
                                <p>Medicines requiring attention</p>
                            </div>
                        </div>

                        <div className="alert-item">
                            <span className="alert-dot red"></span>
                            <div>
                                <h3>Low Stock</h3>
                                <p>Medicines running low</p>
                            </div>
                            <strong>12</strong>
                        </div>

                        <div className="alert-item">
                            <span className="alert-dot orange"></span>
                            <div>
                                <h3>Expiring Soon</h3>
                                <p>Expiring within 30 days</p>
                            </div>
                            <strong>8</strong>
                        </div>

                        <div className="alert-item">
                            <span className="alert-dot red"></span>
                            <div>
                                <h3>Out of Stock</h3>
                                <p>Currently unavailable</p>
                            </div>
                            <strong>5</strong>
                        </div>

                    </div>

                </section>

                {/* Recent Activities */}
                <section className="dashboard-panel activity-panel">

                    <div className="panel-header">

                        <div>
                            <h2>Recent Activities</h2>
                            <p>Latest activities in your medical store</p>
                        </div>

                        <button className="view-all-button">
                            View All
                        </button>

                    </div>

                    <div className="activity-table-wrapper">

                        <table className="activity-table">

                            <thead>
                            <tr>
                                <th>NAME</th>
                                <th>ACTIVITY</th>
                                <th>DATE & TIME</th>
                                <th>STATUS</th>
                            </tr>
                            </thead>

                            <tbody>

                            {activities.map((activity, index) => (

                                <tr key={index}>
                                    <td>{activity.name}</td>
                                    <td>{activity.action}</td>
                                    <td>{activity.date}</td>

                                    <td>
                                            <span className="activity-status">
                                                {activity.status}
                                            </span>
                                    </td>
                                </tr>

                            ))}

                            </tbody>

                        </table>

                    </div>

                </section>

                <footer className="dashboard-footer">
                    © {new Date().getFullYear()} Medical Store Management System
                </footer>

            </main>

        </div>
    );
}

export default Dashboard;
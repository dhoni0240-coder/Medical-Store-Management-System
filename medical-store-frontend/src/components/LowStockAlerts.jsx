import { useEffect, useState } from "react";
import "./LowStockAlerts.css";

function LowStockAlerts({ onBack }) {
    const [lowStockMedicines, setLowStockMedicines] = useState([]);
    const [outOfStockMedicines, setOutOfStockMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStockData = async () => {
            try {
                setLoading(true);
                setError("");

                const [lowResponse, outResponse] = await Promise.all([
                    fetch("http://localhost:8080/api/medicines/low-stock"),
                    fetch("http://localhost:8080/api/medicines/out-of-stock")
                ]);

                if (!lowResponse.ok || !outResponse.ok) {
                    throw new Error("Unable to fetch stock data.");
                }

                const lowData = await lowResponse.json();
                const outData = await outResponse.json();

                setLowStockMedicines(lowData);
                setOutOfStockMedicines(outData);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStockData();
    }, []);

    return (
        <div className="low-stock-page">

            <div className="low-stock-header">
                <div>
                    <h1>Low Stock Alerts</h1>
                    <p>Monitor medicines that need restocking.</p>
                </div>

                <button
                    className="low-stock-back-btn"
                    onClick={onBack}
                >
                    ← Back to Dashboard
                </button>
            </div>

            {error && (
                <div className="low-stock-error">{error}</div>
            )}

            {loading ? (
                <p className="low-stock-loading">
                    Loading stock data...
                </p>
            ) : (
                <>
                    <div className="low-stock-summary">

                        <div className="stock-card low-card">
                            <h3>Low Stock Medicines</h3>
                            <h2>{lowStockMedicines.length}</h2>
                        </div>

                        <div className="stock-card out-card">
                            <h3>Out of Stock Medicines</h3>
                            <h2>{outOfStockMedicines.length}</h2>
                        </div>

                        <div className="stock-card total-card">
                            <h3>Total Stock Alerts</h3>
                            <h2>
                                {lowStockMedicines.length +
                                    outOfStockMedicines.length}
                            </h2>
                        </div>

                    </div>

                    <section className="stock-section">
                        <h2>🔴 Out of Stock Medicines</h2>

                        {outOfStockMedicines.length === 0 ? (
                            <p className="stock-empty">
                                No out-of-stock medicines found.
                            </p>
                        ) : (
                            <div className="stock-table-container">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Medicine</th>
                                        <th>Batch No.</th>
                                        <th>Quantity</th>
                                        <th>Rack No.</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {outOfStockMedicines.map((medicine) => (
                                        <tr key={medicine.medicine_id}>
                                            <td>{medicine.medicine_id}</td>
                                            <td>{medicine.medicine_name}</td>
                                            <td>{medicine.batch_no}</td>
                                            <td>
                                                    <span className="out-stock-badge">
                                                        {medicine.quantity_in_stock}
                                                    </span>
                                            </td>
                                            <td>{medicine.rack_no || "-"}</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>

                    <section className="stock-section">
                        <h2>🟠 Low Stock Medicines</h2>

                        {lowStockMedicines.length === 0 ? (
                            <p className="stock-empty">
                                No low-stock medicines found.
                            </p>
                        ) : (
                            <div className="stock-table-container">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Medicine</th>
                                        <th>Batch No.</th>
                                        <th>Quantity</th>
                                        <th>Rack No.</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {lowStockMedicines.map((medicine) => (
                                        <tr key={medicine.medicine_id}>
                                            <td>{medicine.medicine_id}</td>
                                            <td>{medicine.medicine_name}</td>
                                            <td>{medicine.batch_no}</td>
                                            <td>
                                                    <span className="low-stock-badge">
                                                        {medicine.quantity_in_stock}
                                                    </span>
                                            </td>
                                            <td>{medicine.rack_no || "-"}</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </>
            )}

        </div>
    );
}

export default LowStockAlerts;
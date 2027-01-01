import { useEffect, useState } from "react";
import "./ExpiryAlerts.css";

function ExpiryAlerts({ onBack }) {
    const [expiredMedicines, setExpiredMedicines] = useState([]);
    const [expiringMedicines, setExpiringMedicines] = useState([]);
    const [days, setDays] = useState(30);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchExpiryData = async () => {
        try {
            setLoading(true);
            setError("");

            const [expiredResponse, expiringResponse] = await Promise.all([
                fetch("http://localhost:8080/api/medicines/expired"),
                fetch(`http://localhost:8080/api/medicines/expiring?days=${days}`)
            ]);

            if (!expiredResponse.ok || !expiringResponse.ok) {
                throw new Error("Unable to fetch expiry data.");
            }

            const expiredData = await expiredResponse.json();
            const expiringData = await expiringResponse.json();

            setExpiredMedicines(expiredData);
            setExpiringMedicines(expiringData);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpiryData();
    }, [days]);

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN");
    };

    return (
        <div className="expiry-page">
            <div className="expiry-header">
                <div>
                    <h1>Expiry Alerts</h1>
                    <p>Monitor expired and soon-to-expire medicines.</p>
                </div>

                <button className="expiry-back-btn" onClick={onBack}>
                    ← Back to Dashboard
                </button>
            </div>

            {error && <div className="expiry-error">{error}</div>}

            {loading ? (
                <p className="expiry-loading">Loading expiry data...</p>
            ) : (
                <>
                    <div className="expiry-summary">
                        <div className="expiry-card expired-card">
                            <h3>Expired Medicines</h3>
                            <h2>{expiredMedicines.length}</h2>
                        </div>

                        <div className="expiry-card expiring-card">
                            <h3>Expiring Soon</h3>
                            <h2>{expiringMedicines.length}</h2>
                        </div>
                    </div>

                    <section className="expiry-section">
                        <h2>Already Expired Medicines</h2>

                        {expiredMedicines.length === 0 ? (
                            <p className="expiry-empty">No expired medicines found.</p>
                        ) : (
                            <div className="expiry-table-container">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Medicine</th>
                                        <th>Batch No.</th>
                                        <th>Expiry Date</th>
                                        <th>Quantity</th>
                                        <th>Days Expired</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {expiredMedicines.map((medicine) => (
                                        <tr key={medicine.medicine_id}>
                                            <td>{medicine.medicine_id}</td>
                                            <td>{medicine.medicine_name}</td>
                                            <td>{medicine.batch_no}</td>
                                            <td>{formatDate(medicine.expiry_date)}</td>
                                            <td>{medicine.quantity_in_stock}</td>
                                            <td>
                                                {medicine.days_expired} days
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>

                    <section className="expiry-section">
                        <div className="expiry-section-header">
                            <h2>Medicines Expiring Soon</h2>

                            <select
                                value={days}
                                onChange={(e) => setDays(Number(e.target.value))}
                            >
                                <option value={30}>Next 30 Days</option>
                                <option value={60}>Next 60 Days</option>
                                <option value={90}>Next 90 Days</option>
                            </select>
                        </div>

                        {expiringMedicines.length === 0 ? (
                            <p className="expiry-empty">
                                No medicines expiring within {days} days.
                            </p>
                        ) : (
                            <div className="expiry-table-container">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Medicine</th>
                                        <th>Batch No.</th>
                                        <th>Expiry Date</th>
                                        <th>Quantity</th>
                                        <th>Days Remaining</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {expiringMedicines.map((medicine) => (
                                        <tr key={medicine.medicine_id}>
                                            <td>{medicine.medicine_id}</td>
                                            <td>{medicine.medicine_name}</td>
                                            <td>{medicine.batch_no}</td>
                                            <td>{formatDate(medicine.expiry_date)}</td>
                                            <td>{medicine.quantity_in_stock}</td>
                                            <td>
                                                {medicine.days_remaining} days
                                            </td>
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

export default ExpiryAlerts;
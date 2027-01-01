import { useEffect, useState } from 'react';
import './Medicines.css';

const emptyForm = {
    medicineName: '',
    formula: '',
    category: '',
    batchNo: '',
    manufactureDate: '',
    expiryDate: '',
    purchasePrice: '',
    sellingPrice: '',
    quantityInStock: '',
    rackNo: '',
    supplierId: ''
};

function Medicines({ onBack }) {
    const [medicines, setMedicines] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const response = await fetch(
                'http://localhost:8080/api/medicines'
            );

            if (!response.ok) {
                throw new Error('Failed to fetch medicines');
            }

            const data = await response.json();
            setMedicines(data);
        } catch (err) {
            console.error(err);
            setError('Unable to load medicines. Please check the backend.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const openAddForm = () => {
        setEditingId(null);
        setFormData(emptyForm);
        setError('');
        setSuccess('');
        setShowForm(true);
    };

    const handleEdit = (medicine) => {
        setEditingId(medicine.medicine_id);

        setFormData({
            medicineName: medicine.medicine_name || '',
            formula: medicine.formula || '',
            category: medicine.category || '',
            batchNo: medicine.batch_no || '',
            manufactureDate: medicine.manufacture_date
                ? String(medicine.manufacture_date).substring(0, 10)
                : '',
            expiryDate: medicine.expiry_date
                ? String(medicine.expiry_date).substring(0, 10)
                : '',
            purchasePrice: medicine.purchase_price ?? '',
            sellingPrice: medicine.selling_price ?? '',
            quantityInStock: medicine.quantity_in_stock ?? '',
            rackNo: medicine.rack_no || '',
            supplierId: medicine.supplier_id ?? ''
        });

        setError('');
        setSuccess('');
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const handleDelete = async (medicineId, medicineName) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${medicineName}?`
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `http://localhost:8080/api/medicines/${medicineId}`,
                {
                    method: "DELETE"
                }
            );

            const message = await response.text();

            if (!response.ok) {
                throw new Error(message);
            }

            setSuccess(message);
            setError("");

            fetchMedicines();

        } catch (err) {
            setError(err.message || "Unable to delete medicine.");
            setSuccess("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError('');
        setSuccess('');

        try {
            const payload = {
                ...formData,
                purchasePrice: Number(formData.purchasePrice),
                sellingPrice: Number(formData.sellingPrice),
                quantityInStock: Number(formData.quantityInStock),
                supplierId: Number(formData.supplierId)
            };

            const url = editingId
                ? `http://localhost:8080/api/medicines/${editingId}`
                : 'http://localhost:8080/api/medicines';

            const response = await fetch(url, {
                method: editingId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const message = await response.text();

            if (!response.ok) {
                throw new Error(message || 'Unable to save medicine');
            }

            setSuccess(
                editingId
                    ? 'Medicine updated successfully!'
                    : 'Medicine added successfully!'
            );

            setShowForm(false);
            setEditingId(null);
            setFormData(emptyForm);

            await fetchMedicines();

        } catch (err) {
            console.error(err);
            setError(err.message || 'Something went wrong.');
        } finally {
            setSaving(false);
        }
    };

    const filteredMedicines = medicines.filter((medicine) =>
        `${medicine.medicine_name} ${medicine.formula} ${medicine.category} ${medicine.batch_no}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="medicines-page">

            <div className="page-header">
                <div>
                    <button
                        type="button"
                        onClick={onBack}
                        className="back-btn"
                    >
                        ← Back to Dashboard
                    </button>

                    <h1>Medicine Management</h1>
                    <p>Manage your medical store medicines and inventory.</p>
                </div>

                <button
                    className="add-medicine-btn"
                    onClick={openAddForm}
                >
                    + Add Medicine
                </button>
            </div>

            {success && (
                <p className="medicine-success">{success}</p>
            )}

            {error && (
                <p className="medicine-error">{error}</p>
            )}

            {showForm && (
                <div className="medicine-form-section">

                    <h2>
                        {editingId ? 'Edit Medicine' : 'Add New Medicine'}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="medicine-form-grid">

                            <input
                                name="medicineName"
                                placeholder="Medicine Name"
                                value={formData.medicineName}
                                onChange={handleChange}
                                required
                            />

                            <input
                                name="formula"
                                placeholder="Formula"
                                value={formData.formula}
                                onChange={handleChange}
                                required
                            />

                            <input
                                name="category"
                                placeholder="Category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            />

                            <input
                                name="batchNo"
                                placeholder="Batch Number"
                                value={formData.batchNo}
                                onChange={handleChange}
                                required
                            />

                            <label>
                                Manufacture Date
                                <input
                                    type="date"
                                    name="manufactureDate"
                                    value={formData.manufactureDate}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <label>
                                Expiry Date
                                <input
                                    type="date"
                                    name="expiryDate"
                                    value={formData.expiryDate}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                name="purchasePrice"
                                placeholder="Purchase Price"
                                value={formData.purchasePrice}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                name="sellingPrice"
                                placeholder="Selling Price"
                                value={formData.sellingPrice}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="number"
                                min="0"
                                name="quantityInStock"
                                placeholder="Quantity in Stock"
                                value={formData.quantityInStock}
                                onChange={handleChange}
                                required
                            />

                            <input
                                name="rackNo"
                                placeholder="Rack Number"
                                value={formData.rackNo}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="number"
                                min="1"
                                name="supplierId"
                                placeholder="Supplier ID"
                                value={formData.supplierId}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="medicine-form-actions">

                            <button
                                type="submit"
                                className="save-medicine-btn"
                                disabled={saving}
                            >
                                {saving
                                    ? 'Saving...'
                                    : editingId
                                        ? 'Update Medicine'
                                        : 'Save Medicine'}
                            </button>

                            <button
                                type="button"
                                className="cancel-medicine-btn"
                                onClick={() => {
                                    setShowForm(false);
                                    setEditingId(null);
                                    setFormData(emptyForm);
                                }}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>
            )}

            <div className="medicine-summary">

                <div className="medicine-summary-card">
                    <h3>Total Medicines</h3>
                    <h2>{medicines.length}</h2>
                </div>

                <div className="medicine-summary-card">
                    <h3>Low Stock</h3>
                    <h2>
                        {medicines.filter(
                            medicine =>
                                Number(medicine.quantity_in_stock) <= 10 &&
                                Number(medicine.quantity_in_stock) > 0
                        ).length}
                    </h2>
                </div>

                <div className="medicine-summary-card">
                    <h3>Out of Stock</h3>
                    <h2>
                        {medicines.filter(
                            medicine =>
                                Number(medicine.quantity_in_stock) === 0
                        ).length}
                    </h2>
                </div>

            </div>

            <div className="medicine-table-section">

                <div className="medicine-table-header">
                    <h2>All Medicines</h2>

                    <input
                        type="text"
                        placeholder="Search medicine, formula, category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {loading ? (
                    <p className="medicine-message">
                        Loading medicines...
                    </p>
                ) : (
                    <div className="medicine-table-container">

                        <table className="medicine-table">

                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Medicine Name</th>
                                <th>Formula</th>
                                <th>Category</th>
                                <th>Batch No.</th>
                                <th>Expiry Date</th>
                                <th>Purchase Price</th>
                                <th>Selling Price</th>
                                <th>Stock</th>
                                <th>Rack</th>
                                <th>Action</th>
                            </tr>
                            </thead>

                            <tbody>

                            {filteredMedicines.length > 0 ? (
                                filteredMedicines.map((medicine) => (
                                    <tr key={medicine.medicine_id}>

                                        <td>{medicine.medicine_id}</td>
                                        <td>{medicine.medicine_name}</td>
                                        <td>{medicine.formula}</td>
                                        <td>{medicine.category}</td>
                                        <td>{medicine.batch_no}</td>

                                        <td>
                                            {medicine.expiry_date
                                                ? String(medicine.expiry_date).substring(0, 10)
                                                : '-'}
                                        </td>

                                        <td>₹{medicine.purchase_price}</td>
                                        <td>₹{medicine.selling_price}</td>

                                        <td>
                                                <span className={
                                                          Number(medicine.quantity_in_stock) === 0
                                                              ? 'stock-out'
                                                              : Number(medicine.quantity_in_stock) <= 10
                                                                  ? 'stock-low'
                                                                  : 'stock-good'
                                                      }>
                                                    {medicine.quantity_in_stock}
                                                </span>
                                        </td>

                                        <td>{medicine.rack_no || '-'}</td>

                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="edit-medicine-btn"
                                                    onClick={() => handleEdit(medicine)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-medicine-btn"
                                                    onClick={() =>
                                                        handleDelete(
                                                            medicine.medicine_id,
                                                            medicine.medicine_name
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="11" className="no-medicines">
                                        No medicines found.
                                    </td>
                                </tr>
                            )}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default Medicines;
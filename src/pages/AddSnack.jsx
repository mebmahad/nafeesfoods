import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import service from '../appwrite/config';

export default function AddSnack() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [error, setError] = useState(null);

    // Data states
    const [availableItems, setAvailableItems] = useState([]);
    const [snackName, setSnackName] = useState('');
    const [selectedItem, setSelectedItem] = useState('');
    const [quantity, setQuantity] = useState('');
    const [addedIngredients, setAddedIngredients] = useState([]);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await service.getItems();
                if (response && response.documents) {
                    setAvailableItems(response.documents);
                }
            } catch (err) {
                console.error("Failed to fetch items", err);
                setError("Could not load ingredients. Please refresh the page.");
            } finally {
                setPageLoading(false);
            }
        };

        fetchItems();
    }, []);

    const handleAddIngredient = () => {
        if (!selectedItem || !quantity || parseFloat(quantity) <= 0) return;

        const itemDetails = availableItems.find(item => item.$id === selectedItem);
        if (!itemDetails) return;

        const newItem = {
            itemId: itemDetails.$id,
            name: itemDetails.name,
            rate: itemDetails.rate,
            quantity: parseFloat(quantity),
            total: parseFloat(itemDetails.rate) * parseFloat(quantity)
        };

        setAddedIngredients(prev => [...prev, newItem]);
        setSelectedItem('');
        setQuantity('');
    };

    const removeIngredient = (index) => {
        setAddedIngredients(prev => prev.filter((_, i) => i !== index));
    };

    const calculateTotalCost = () => {
        return addedIngredients.reduce((sum, item) => sum + item.total, 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!snackName.trim()) {
            setError("Snack name is required");
            return;
        }
        if (addedIngredients.length === 0) {
            setError("Please add at least one ingredient");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const result = await service.createSnack({
                name: snackName,
                items: JSON.stringify(addedIngredients)
            });

            if (result) {
                console.log("Snack created:", result);
                navigate('/snacks');
            } else {
                setError("Failed to create snack. Please try again.");
            }
        } catch (err) {
            console.error(err);
            setError(err.message || "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>Loading ingredients...</div>;
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{
                backgroundColor: 'var(--color-surface)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-border)',
                maxWidth: '800px',
                margin: '0 auto'
            }}>
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-primary-dark)' }}>Create New Snack</h2>

                {error && (
                    <div style={{
                        padding: '1rem',
                        marginBottom: '1rem',
                        backgroundColor: '#fee2e2',
                        color: '#991b1b',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.875rem'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Snack Name Section */}
                    <div style={{ marginBottom: '2rem' }}>
                        <label
                            htmlFor="snackName"
                            style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: 500,
                                color: 'var(--color-text-main)'
                            }}
                        >
                            Snack Name
                        </label>
                        <input
                            type="text"
                            id="snackName"
                            value={snackName}
                            onChange={(e) => setSnackName(e.target.value)}
                            placeholder="e.g., Chocolate Cake"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                fontSize: '1rem',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '2rem 0' }} />

                    {/* Add Ingredient Section */}
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--color-text-muted)' }}>Ingredients</h3>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 1fr auto',
                        gap: '1rem',
                        alignItems: 'end',
                        marginBottom: '1.5rem',
                        backgroundColor: 'var(--color-background)',
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)'
                    }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>Item</label>
                            <select
                                value={selectedItem}
                                onChange={(e) => setSelectedItem(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    height: '42px'
                                }}
                            >
                                <option value="">Select Ingredient</option>
                                {availableItems.map(item => (
                                    <option key={item.$id} value={item.$id}>
                                        {item.name} (₹{item.rate})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>Quantity</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                min="0.1"
                                step="0.1"
                                placeholder="Qty"
                                style={{
                                    width: '100%',
                                    padding: '0.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    height: '42px'
                                }}
                            />
                        </div>
                        <button
                            type="button"
                            onClick={handleAddIngredient}
                            disabled={!selectedItem || !quantity}
                            style={{
                                height: '42px',
                                padding: '0 1.5rem',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                backgroundColor: 'var(--color-text-main)',
                                color: 'var(--color-surface)',
                                cursor: (!selectedItem || !quantity) ? 'not-allowed' : 'pointer',
                                opacity: (!selectedItem || !quantity) ? 0.5 : 1
                            }}
                        >
                            Add
                        </button>
                    </div>

                    {/* Ingredients List */}
                    <div style={{ marginBottom: '2rem' }}>
                        {addedIngredients.length > 0 ? (
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left' }}>
                                        <th style={{ padding: '0.5rem' }}>Item</th>
                                        <th style={{ padding: '0.5rem' }}>Rate</th>
                                        <th style={{ padding: '0.5rem' }}>Qty</th>
                                        <th style={{ padding: '0.5rem' }}>Total</th>
                                        <th style={{ padding: '0.5rem' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {addedIngredients.map((ing, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                            <td style={{ padding: '0.75rem 0.5rem' }}>{ing.name}</td>
                                            <td style={{ padding: '0.75rem 0.5rem' }}>₹{ing.rate}</td>
                                            <td style={{ padding: '0.75rem 0.5rem' }}>{ing.quantity}</td>
                                            <td style={{ padding: '0.75rem 0.5rem' }}>₹{ing.total.toFixed(2)}</td>
                                            <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                                                <button
                                                    type="button"
                                                    onClick={() => removeIngredient(idx)}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        color: '#ef4444',
                                                        cursor: 'pointer',
                                                        fontSize: '1.2rem'
                                                    }}
                                                >
                                                    ×
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    <tr style={{ fontWeight: 'bold', backgroundColor: 'var(--color-background)' }}>
                                        <td colSpan="3" style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Total Cost:</td>
                                        <td colSpan="2" style={{ padding: '0.75rem 0.5rem' }}>₹{calculateTotalCost().toFixed(2)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        ) : (
                            <div style={{
                                textAlign: 'center',
                                padding: '2rem',
                                color: 'var(--color-text-muted)',
                                border: '2px dashed var(--color-border)',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                No ingredients added yet
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            style={{
                                padding: '0.75rem 1.5rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                backgroundColor: 'transparent',
                                color: 'var(--color-text-muted)',
                                fontWeight: 500,
                                transition: 'all 0.2s'
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading || addedIngredients.length === 0}
                            style={{
                                padding: '0.75rem 2rem',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                backgroundColor: 'var(--color-primary)',
                                color: 'var(--color-text-main)',
                                fontWeight: 600,
                                opacity: (loading || addedIngredients.length === 0) ? 0.7 : 1,
                                cursor: (loading || addedIngredients.length === 0) ? 'not-allowed' : 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            {loading ? 'Saving...' : 'Save Snack'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

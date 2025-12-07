import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import service from '../appwrite/config';

export default function Items() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await service.getItems();
                if (response && response.documents) {
                    setItems(response.documents);
                }
            } catch (err) {
                console.error("Failed to fetch items", err);
                setError("Could not load items.");
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, []);

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)' }}>
                Loading items...
            </div>
        );
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', color: 'var(--color-text-main)' }}>Items</h1>
                <Link
                    to="/items/add"
                    style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: 'var(--color-primary)',
                        color: 'var(--color-text-main)',
                        borderRadius: 'var(--radius-md)',
                        textDecoration: 'none',
                        fontWeight: 600
                    }}
                >
                    Add New Item
                </Link>
            </div>

            {error && (
                <div style={{
                    padding: '1rem',
                    marginBottom: '1rem',
                    backgroundColor: '#fee2e2',
                    color: '#991b1b',
                    borderRadius: 'var(--radius-md)'
                }}>
                    {error}
                </div>
            )}

            <div style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-border)',
                overflow: 'hidden'
            }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: 'var(--color-background)', borderBottom: '1px solid var(--color-border)' }}>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Rate</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.length > 0 ? (
                            items.map((item) => (
                                <tr key={item.$id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td style={{ padding: '1rem', color: 'var(--color-text-main)' }}>{item.name}</td>
                                    <td style={{ padding: '1rem', color: 'var(--color-text-main)' }}>
                                        ₹{item.rate}
                                    </td>
                                    <td style={{ padding: '1rem', fontFamily: 'monospace', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                                        {item.$id}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                                    No items found. Create your first item!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
    const location = useLocation();
    const links = [
        { path: '/', label: 'Home', icon: '🏠' },
        { path: '/items', label: 'Items', icon: '📦' },
        { path: '/snacks', label: 'Snacks', icon: '🍪' },
        { path: '/snacks/add', label: 'Add Snack', icon: '🍰' },
        { path: '/accounts', label: 'Accounts', icon: '👥' },
    ];

    return (
        <aside style={{
            width: '250px',
            height: '100vh',
            backgroundColor: 'var(--color-surface)',
            borderRight: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                <h2 style={{ color: 'var(--color-primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>Nafees Foods</h2>
            </div>

            <nav style={{ flex: 1, padding: '1rem' }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {links.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1rem',
                                        borderRadius: 'var(--radius-md)',
                                        textDecoration: 'none',
                                        color: isActive ? 'var(--color-primary-dark)' : 'var(--color-text-muted)',
                                        backgroundColor: isActive ? 'hsl(var(--primary-hue), var(--primary-sat), 95%)' : 'transparent',
                                        fontWeight: isActive ? 600 : 400,
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <span>{link.icon}</span>
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div style={{ padding: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>v1.0.0</p>
            </div>
        </aside>
    );
}

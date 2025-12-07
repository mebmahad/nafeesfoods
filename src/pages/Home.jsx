export default function Home() {
    return (
        <div>
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>Overview of your daily operations.</p>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
            }}>
                {/* Quick Stats Cards */}
                <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Total Snacks</h3>
                    <p style={cardValueStyle}>0</p>
                </div>
                <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Active Accounts</h3>
                    <p style={cardValueStyle}>0</p>
                </div>
                <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Pending Orders</h3>
                    <p style={cardValueStyle}>0</p>
                </div>
            </div>
        </div>
    );
}

const cardStyle = {
    backgroundColor: 'var(--color-surface)',
    padding: '1.5rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--color-border)'
};

const cardHeaderStyle = {
    fontSize: '1rem',
    color: 'var(--color-text-muted)',
    marginBottom: '0.5rem',
    fontWeight: 500
};

const cardValueStyle = {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: 'var(--color-text-main)'
};

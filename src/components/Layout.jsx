import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{
                flex: 1,
                marginLeft: '250px',
                padding: '2rem',
                backgroundColor: 'var(--color-background)'
            }}>
                <div className="container">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

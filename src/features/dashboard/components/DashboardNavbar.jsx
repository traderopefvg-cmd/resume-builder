import { useAuth } from '../../auth/AuthContext';
import { Button } from '../../../components/ui/Button';
import styles from '../../landing/components/Navbar.module.css'; // Reusing styles for consistency

export const DashboardNavbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className={styles.nav}>
            <div className={`container ${styles.container}`}>
                <div className={styles.logo}>
                    <svg className={styles.logoIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <line x1="10" y1="9" x2="8" y2="9" />
                    </svg>
                    <span className={styles.logoText}>ResumeAI</span>
                </div>

                <div className={styles.actions}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                        {user?.email}
                    </span>
                    <Button variant="outline" size="sm" onClick={logout}>Log Out</Button>
                </div>
            </div>
        </nav>
    );
};

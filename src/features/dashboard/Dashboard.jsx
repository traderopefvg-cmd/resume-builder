import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DashboardNavbar } from './components/DashboardNavbar';
import styles from './Dashboard.module.css';

// Mock data
const mockResumes = [
    { id: 1, title: 'Software Engineer CV', status: 'Draft', updatedAt: '2 mins ago' },
    { id: 2, title: 'Product Manager Resume', status: 'Completed', updatedAt: '2 days ago' },
];

import { SEO } from '../../components/common/SEO';

export const Dashboard = () => {
    const navigate = useNavigate();
    return (
        <div className={styles.page}>
            <SEO
                title="Dashboard"
                description="Manage your professional resumes. Create, edit, and download your resumes."
            />
            <DashboardNavbar />

            <main className="container" style={{ marginTop: '80px' }}>
                <div className={styles.header}>
                    <h1 className={styles.title}>My Resumes</h1>
                    <Button
                        variant="primary"
                        className={styles.createBtn}
                        onClick={() => navigate('/templates')}
                    >
                        + Create New Resume
                    </Button>
                </div>

                <div className={styles.grid}>
                    {mockResumes.map((resume) => (
                        <Card key={resume.id} className={styles.resumeCard} padding="md">
                            <div className={styles.previewPlaceholder}></div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.resumeTitle}>{resume.title}</h3>
                                <div className={styles.meta}>
                                    <span className={styles.status}>{resume.status}</span>
                                    <span className={styles.date}>{resume.updatedAt}</span>
                                </div>
                                <div className={styles.actions}>
                                    <Button variant="outline" size="sm" style={{ flex: 1 }}>Edit</Button>
                                    <Button variant="ghost" size="sm">⬇️</Button>
                                </div>
                            </div>
                        </Card>
                    ))}

                    {/* New Resume Placeholder Card */}
                    <button className={styles.newCard} onClick={() => navigate('/templates')}>
                        <div className={styles.plusIcon}>+</div>
                        <span>New Resume</span>
                    </button>
                </div>
            </main>
        </div>
    );
};

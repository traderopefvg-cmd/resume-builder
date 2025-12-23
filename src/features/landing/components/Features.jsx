import { Card } from '../../../components/ui/Card';
import { BrainCircuit, Layout, Download } from 'lucide-react';
import styles from './Features.module.css';

export const Features = () => {
    const features = [
        {
            title: 'AI Resume Writing',
            description: 'Our AI analyzes your experience and writes professional bullet points for you.',
            icon: <BrainCircuit size={32} color="#2563eb" />
        },
        {
            title: 'Modern Templates',
            description: 'Templates designed to pass Applicant Tracking Systems used by top companies.',
            icon: <Layout size={32} color="#2563eb" />
        },
        {
            title: 'Fast PDF Export',
            description: 'Download your resume in high-quality PDF format ready to send to employers.',
            icon: <Download size={32} color="#2563eb" />
        }
    ];

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Why use our builder?</h2>
                    <p className={styles.subtitle}>Everything you need to get hired faster.</p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <Card key={index} className={styles.card} padding="lg">
                            <div className={styles.iconContainer}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDesc}>{feature.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

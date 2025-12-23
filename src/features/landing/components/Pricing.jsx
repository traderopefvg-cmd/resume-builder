import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import styles from './Pricing.module.css';

export const Pricing = () => {
    return (
        <section className={styles.section} id="pricing">
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Simple, Transparent Pricing</h2>
                    <p className={styles.subtitle}>Pay only when you're ready to download.</p>
                </div>

                <div className={styles.grid}>
                    <Card className={styles.card} padding="lg">
                        <div className={styles.planName}>Single Resume</div>
                        <div className={styles.price}>
                            <span className={styles.currency}>$</span>
                            <span className={styles.amount}>2.99</span>
                        </div>
                        <p className={styles.period}>per download</p>

                        <ul className={styles.features}>
                            <li>✅ Unlimited edits</li>
                            <li>✅ AI Content Generation</li>
                            <li>✅ PDF Download</li>
                            <li>✅ No watermark</li>
                            <li>✅ ATS-Friendly Template</li>
                        </ul>

                        <Link to="/templates" style={{ width: '100%' }}>
                            <Button variant="primary" className={styles.button}>Create Resume</Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </section>
    );
};

import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import styles from './PaymentModal.module.css';
import { CryptoPayment } from './CryptoPayment';

export const PaymentModal = ({ isOpen, onClose, onSuccess }) => {
    if (!isOpen) return null;



    return (
        <div className={styles.overlay}>
            <div className={styles.backdrop} onClick={onClose} />
            <Card className={styles.modal} padding="lg">
                <div className={styles.header}>
                    <h2 className={styles.title}>Upgrade to Premium</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </div>

                <div className={styles.content}>
                    <div className={styles.priceTag}>
                        <span className={styles.currency}>$</span>
                        <span className={styles.amount}>2.99</span>
                    </div>
                    <p className={styles.description}>
                        One-time payment to download this resume without watermarks.
                    </p>

                    <div className={styles.features}>
                        <div className={styles.feature}>✨ High-Res PDF</div>
                        <div className={styles.feature}>🚫 Remove Watermark</div>
                        <div className={styles.feature}>🤖 AI Access</div>
                    </div>

                    <p className={styles.secure} style={{ marginBottom: '15px' }}>
                        🔒 Secure payment via Blockchain
                    </p>

                    <CryptoPayment onSuccess={onSuccess} />
                </div>
            </Card>
        </div>
    );
};

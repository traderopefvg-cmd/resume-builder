import styles from './Card.module.css';

export const Card = ({ children, className = '', padding = 'md' }) => {
    return (
        <div className={`${styles.card} ${styles['padding-' + padding]} ${className}`}>
            {children}
        </div>
    );
};

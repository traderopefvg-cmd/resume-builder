import styles from './TemplateSelector.module.css';

const templates = [
    { id: 'professional', name: 'Professional', color: '#1a365d' },
    { id: 'modern', name: 'Modern', color: '#3b82f6' },
    { id: 'executive', name: 'Executive', color: '#1a202c' },
    { id: 'creative', name: 'Creative', color: '#4f46e5' },
    { id: 'minimalist', name: 'Minimalist', color: '#718096' },
    { id: 'ats', name: 'ATS', color: '#000' }
];

export const TemplateSelector = ({ currentTemplate, onSelect }) => {
    return (
        <div className={styles.container}>
            <h3 className={styles.label}>Choose Template</h3>
            <div className={styles.grid}>
                {templates.map((t) => (
                    <div
                        key={t.id}
                        className={`${styles.option} ${currentTemplate === t.id ? styles.active : ''}`}
                        onClick={() => onSelect(t.id)}
                    >
                        <div className={styles.preview} style={{ borderColor: t.color }}>
                            <div className={styles.miniHeader} style={{ background: t.color }} />
                            <div className={styles.miniBody}>
                                <div className={styles.line} />
                                <div className={styles.line} />
                            </div>
                        </div>
                        <span className={styles.name}>{t.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

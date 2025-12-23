import { X, Plus, Sparkles, Upload, Linkedin, FileText, ChevronRight } from 'lucide-react';
import styles from './GetStartedModal.module.css';

export const GetStartedModal = ({ isOpen, onClose, onSelect, templateId }) => {
    if (!isOpen) return null;

    const options = [
        {
            id: 'new',
            title: 'Create new resume',
            icon: <Plus className={styles.icon} />,
            description: 'Start from scratch with a blank canvas'
        },
        {
            id: 'ai',
            title: 'Create with AI assistance',
            icon: <Sparkles className={styles.iconAI} />,
            badge: 'New',
            description: 'Let AI help you write and structure your content'
        },
        {
            id: 'upload',
            title: 'Upload resume',
            icon: <Upload className={styles.icon} />,
            description: 'Import your existing resume to save time'
        }
    ];

    return (
        <div className={styles.overlay}>
            <div className={styles.backdrop} onClick={onClose} />
            <div className={styles.modal}>
                <button className={styles.closeBtn} onClick={onClose}>
                    <X size={20} />
                </button>

                <div className={styles.header}>
                    <h2 className={styles.title}>Let's get started</h2>
                    <p className={styles.subtitle}>How do you want to create your resume?</p>
                </div>

                <div className={styles.options}>
                    {options.map((option) => (
                        <button
                            key={option.id}
                            className={styles.option}
                            onClick={() => onSelect(option.id, templateId)}
                        >
                            <div className={styles.optionIcon}>
                                {option.icon}
                            </div>
                            <div className={styles.optionContent}>
                                <div className={styles.optionHeader}>
                                    <span className={styles.optionTitle}>{option.title}</span>
                                    {option.badge && <span className={styles.badge}>{option.badge}</span>}
                                </div>
                            </div>
                            <ChevronRight className={styles.chevron} size={20} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

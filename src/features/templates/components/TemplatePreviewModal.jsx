import { Button } from '../../../components/ui/Button';
import { ResumePreview } from '../../editor/components/ResumePreview';
import styles from './TemplatePreviewModal.module.css';

const MOCK_DATA = {
    personalInfo: {
        fullName: 'Sophie Walton',
        email: 'sophie.walton@example.com',
        phone: '+1 234 567 8900',
        title: 'Senior Marketing Manager',
        linkedin: 'linkedin.com/in/sophiewalton',
        website: 'sophiewalton.com'
    },
    summary: 'A results-oriented Marketing Manager with over 10 years of experience in driving brand growth through data-driven strategies and innovative campaigns. Proven track record of leading cross-functional teams and managing multi-million dollar budgets.',
    experience: [
        {
            company: 'Global Brands Corp',
            position: 'Marketing Director',
            duration: '2019 - Present',
            description: 'Responsible for global marketing strategy and brand positioning for a portfolio of consumer goods. Successfully increased market share by 15% within the first year.'
        },
        {
            company: 'Creative Media Agency',
            position: 'Strategy Lead',
            duration: '2015 - 2018',
            description: 'Developed and executed integrated marketing campaigns for Fortune 500 clients, focusing on digital transformation and audience engagement.'
        }
    ],
    education: [
        {
            school: 'London School of Economics',
            degree: 'Master of Science in Marketing',
            duration: '2012 - 2014'
        }
    ],
    skills: ['Strategic Planning', 'Brand Management', 'Digital Marketing', 'Data Analytics', 'Team Leadership', 'Budget Optimization']
};

export const TemplatePreviewModal = ({ templateId, isOpen, onClose, onUse }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.backdrop} onClick={onClose} />
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Template Preview</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </div>

                <div className={styles.content}>
                    <div className={styles.previewContainer}>
                        <ResumePreview data={MOCK_DATA} isPaid={true} template={templateId} />
                    </div>
                </div>

                <div className={styles.footer}>
                    <Button variant="outline" onClick={onClose}>Close Preview</Button>
                    <Button variant="primary" onClick={() => onUse(templateId)}>Use This Template</Button>
                </div>
            </div>
        </div>
    );
};

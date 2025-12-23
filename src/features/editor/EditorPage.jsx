import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { ResumeForm } from './components/ResumeForm';
import { ResumePreview } from './components/ResumePreview';
import { TemplateSelector } from './components/TemplateSelector';
import { PaymentModal } from './components/PaymentModal';
import { generatePDF } from '../../lib/pdfService';
import styles from './EditorPage.module.css';

const initialResumeState = {
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        title: '',
        address: '',
        city: '',
        state: '',
        country: '',
        linkedin: '',
        website: ''
    },
    summary: '',
    experience: [{
        id: 'initial-exp',
        company: '',
        position: '',
        duration: '',
        city: '',
        state: '',
        description: ''
    }],
    education: [{
        id: 'initial-edu',
        school: '',
        degree: '',
        duration: '',
        city: '',
        description: ''
    }],
    skills: [],
    languages: [],
    references: [],
    certifications: [],
    projects: [],
    awards: [],
    volunteer: [],
    tools: [],
    hobbies: []
};

import { SEO } from '../../components/common/SEO';

const STEPS = [
    { id: 'personal', title: 'Personal Details' },
    { id: 'summary', title: 'Professional Summary' },
    { id: 'employment', title: 'Employment History' },
    { id: 'education', title: 'Education' },
    { id: 'skills_tools', title: 'Skills & Tools' },
    { id: 'projects', title: 'Projects' },
    { id: 'certs_awards', title: 'Certifications & Awards' },
    { id: 'volunteer', title: 'Volunteer Experience' },
    { id: 'others', title: 'Languages & References' }
];

export const EditorPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const initialTemplate = queryParams.get('template') || 'professional';
    const initialMode = queryParams.get('mode') || 'new';

    const [resumeData, setResumeData] = useState(initialResumeState);
    const [template, setTemplate] = useState(initialTemplate);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);

    // Effect to handle incoming data from AI or Upload flows
    useEffect(() => {
        if (location.state?.resumeData) {
            setResumeData(location.state.resumeData);
        }
    }, [location.state]);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [isPaid, setIsPaid] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleDownload = async () => {
        if (!isPaid) {
            setShowPaymentModal(true);
            return;
        }

        setIsGenerating(true);
        try {
            await generatePDF('resume-preview-container', `Resume - ${resumeData.personalInfo.fullName || 'Untitled'}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF');
        } finally {
            setIsGenerating(false);
        }
    };

    const handlePaymentSuccess = () => {
        setIsPaid(true);
        setShowPaymentModal(false);
        setTimeout(() => handleDownload(), 500);
    };

    const nextStep = () => {
        if (currentStepIndex < STEPS.length - 1) {
            setCurrentStepIndex(currentStepIndex + 1);
        } else {
            handleDownload();
        }
    };

    const prevStep = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(currentStepIndex - 1);
        }
    };

    return (
        <div className={styles.page}>
            <SEO
                title={`${resumeData.personalInfo.fullName || 'New Resume'} - Editor`}
                description="Edit and customize your professional resume using our advanced resume editor."
            />
            <header className={styles.header}>
                <div className={styles.left}>
                    <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>← Back</Button>
                    <span className={styles.docTitle}>
                        {resumeData.personalInfo.fullName || 'Untitled Resume'}
                    </span>
                </div>
                <div className={styles.right}>
                    <span className={styles.stepIndicator}>
                        Step {currentStepIndex + 1} of {STEPS.length}: {STEPS[currentStepIndex].title}
                    </span>
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={handleDownload}
                        isLoading={isGenerating}
                    >
                        {isPaid ? 'Download PDF' : 'Download PDF ($2.99)'}
                    </Button>
                </div>
            </header>

            <div className={styles.layout}>
                <div className={styles.editorPanel}>
                    <ResumeForm
                        data={resumeData}
                        onChange={setResumeData}
                        currentStep={STEPS[currentStepIndex].id}
                        onNext={nextStep}
                        onBack={prevStep}
                        stepIndex={currentStepIndex}
                        totalSteps={STEPS.length}
                    />
                </div>

                <div className={styles.previewPanel}>
                    <div id="resume-preview-container" className={styles.previewContainer}>
                        <ResumePreview data={resumeData} isPaid={isPaid} template={template} />
                    </div>
                </div>
            </div>

            <PaymentModal
                isOpen={showPaymentModal}
                onClose={() => setShowPaymentModal(false)}
                onSuccess={handlePaymentSuccess}
            />
        </div>
    );
};

export default EditorPage;

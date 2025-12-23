import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Sparkles, ChevronRight, ArrowLeft, BrainCircuit, Rocket } from 'lucide-react';
import { aiService } from '../../lib/aiService';
import styles from './AIGenerator.module.css';
import { SEO } from '../../components/common/SEO';

const STEPS = [
    { id: 'role', title: 'Target Role', desc: 'What position are you aiming for?' },
    { id: 'experience', title: 'Career Level', desc: 'How many years of experience do you have?' },
    { id: 'details', title: 'Key Highlights', desc: 'Briefly describe your main responsibilities or achievements.' },
    { id: 'generating', title: 'Generating', desc: 'Sit back and relax...' }
];

export const AIGenerator = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const templateId = searchParams.get('template') || 'professional';

    const [currentStep, setCurrentStep] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);
    const [formData, setFormData] = useState({
        targetRole: '',
        careerLevel: 'Entry Level',
        details: ''
    });

    const handleNext = () => {
        if (currentStep < 2) {
            setCurrentStep(currentStep + 1);
        } else {
            handleGenerate();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        } else {
            navigate('/templates');
        }
    };

    const handleGenerate = async () => {
        setIsGenerating(true);
        setCurrentStep(3);

        try {
            // Simulate AI delay
            await new Promise(resolve => setTimeout(resolve, 3000));

            // Call mock AI service to get resume data
            const generatedData = await aiService.generateFullResume(formData);

            // Navigate to editor with generated data
            // In a real app, we might save this to a database first
            // For now, we'll pass it via state or use a global store
            navigate(`/editor/new?template=${templateId}&mode=ai`, {
                state: { resumeData: generatedData }
            });
        } catch (error) {
            console.error('Generation failed:', error);
            setIsGenerating(false);
            setCurrentStep(2);
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.questionTitle}>{STEPS[0].desc}</h3>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Job Title</label>
                            <input
                                className={styles.input}
                                placeholder="e.g. Senior Product Designer"
                                value={formData.targetRole}
                                onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                                autoFocus
                            />
                        </div>
                    </div>
                );
            case 1:
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.questionTitle}>{STEPS[1].desc}</h3>
                        <div className={styles.grid}>
                            {['Student', 'Entry Level', 'Mid-Level', 'Senior', 'Executive'].map(level => (
                                <button
                                    key={level}
                                    className={`${styles.input} ${formData.careerLevel === level ? styles.activeInput : ''}`}
                                    style={{ marginBottom: '12px', textAlign: 'left', background: formData.careerLevel === level ? '#eff6ff' : '' }}
                                    onClick={() => setFormData({ ...formData, careerLevel: level })}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.questionTitle}>{STEPS[2].desc}</h3>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Summary of your path</label>
                            <textarea
                                className={styles.textarea}
                                placeholder="I have been working on building scalable web apps with React and Node for 5 years..."
                                value={formData.details}
                                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                autoFocus
                            />
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className={styles.generating}>
                        <div className={styles.loadingSpinner} />
                        <h3 className={styles.generatingTitle}>Crafting your future...</h3>
                        <p className={styles.generatingStatus}>
                            Our AI is analyzing your career path and selecting the best content for your target role.
                        </p>
                        <div style={{ marginTop: '24px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
                            <BrainCircuit className={styles.iconAI} />
                            <Rocket className={styles.iconAI} />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };



    return (
        <div className={styles.page}>
            <SEO
                title="AI Resume Generator - Create Resume with AI"
                description="Use our advanced AI to generate a professional resume tailored to your target role in seconds."
            />
            <div className={styles.container}>
                <div className={styles.header}>
                    <Sparkles className={styles.sparkleDecoration} size={120} />
                    <h1 className={styles.headerTitle}>AI Resume Builder</h1>
                    <p className={styles.headerDesc}>Answer 3 quick questions to generate a world-class resume.</p>
                </div>

                <div className={styles.content}>
                    {currentStep < 3 && (
                        <div className={styles.stepIndicator}>
                            {STEPS.slice(0, 3).map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`${styles.dot} ${idx <= currentStep ? styles.activeDot : ''}`}
                                />
                            ))}
                        </div>
                    )}

                    {renderStep()}

                    {currentStep < 3 && (
                        <div className={styles.footer}>
                            <button className={styles.backBtn} onClick={handleBack}>
                                <ArrowLeft size={18} style={{ marginRight: '8px' }} />
                                Back
                            </button>
                            <button
                                className={styles.nextBtn}
                                onClick={handleNext}
                                disabled={currentStep === 0 && !formData.targetRole}
                            >
                                {currentStep === 2 ? 'Generate Resume' : 'Next Step'}
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

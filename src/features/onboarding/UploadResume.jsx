import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Upload, FileText, CheckCircle, ArrowLeft, Loader2 } from 'lucide-react';
import styles from './UploadResume.module.css';
import { SEO } from '../../components/common/SEO';

export const UploadResume = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const templateId = searchParams.get('template') || 'professional';

    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('');

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        setStatus('Uploading file...');

        // Simulate upload & parsing progress
        for (let i = 0; i <= 100; i += 20) {
            setProgress(i);
            if (i === 40) setStatus('Analyzing structure...');
            if (i === 80) setStatus('Extracting key sections...');
            await new Promise(r => setTimeout(r, 600));
        }

        // Mock parsed data
        const parsedData = {
            personalInfo: {
                fullName: 'Extracted Candidate Name',
                email: 'extracted.email@example.com',
                phone: '+1 (123) 456-7890',
                title: 'Senior Professional',
                address: 'Parsed Street Address',
                city: 'Parsed City',
                state: 'NY',
                country: 'USA'
            },
            summary: 'A highly motivated professional with extensive experience in the field, as extracted from the uploaded document.',
            experience: [
                {
                    id: 'ext-exp1',
                    company: 'Previous Company Ltd',
                    position: 'Core Specialist',
                    duration: '2018 - 2023',
                    city: 'New York',
                    description: 'Handled high-level operations and strategy as per the uploaded resume details.'
                }
            ],
            education: [
                {
                    id: 'ext-edu1',
                    school: 'Global University',
                    degree: 'Master of Excellence',
                    duration: '2014 - 2018',
                    city: 'Boston'
                }
            ],
            skills: ['Extracted Skill 1', 'Extracted Skill 2', 'Extracted Skill 3'],
            tools: ['Software A', 'Tool B'],
            languages: [{ name: 'English', level: 'Fluent' }]
        };

        setStatus('Complete! Opening editor...');
        setTimeout(() => {
            navigate(`/editor/new?template=${templateId}&mode=upload`, {
                state: { resumeData: parsedData }
            });
        }, 1000);
    };



    return (
        <div className={styles.page}>
            <SEO
                title="Upload Resume - Import & Edit"
                description="Upload your existing resume (PDF, DOCX, TXT) to automatically import your data into our builder."
            />
            <div className={styles.container}>
                <h1 className={styles.title}>Upload your existing resume</h1>
                <p className={styles.subtitle}>We'll extract your information to give you a head start.</p>

                {!isUploading ? (
                    <div className={styles.dropzone}>
                        <div className={styles.iconContainer}>
                            <Upload size={32} />
                        </div>
                        <p className={styles.dropText}>Drag and drop your file here</p>
                        <p className={styles.dropSubtext}>Supports PDF, DOCX, or TXT (Max 5MB)</p>
                        <input
                            type="file"
                            className={styles.fileInput}
                            onChange={handleFileChange}
                            accept=".pdf,.doc,.docx,.txt"
                        />
                    </div>
                ) : (
                    <div className={styles.uploading}>
                        <div className={styles.progressBar}>
                            <div
                                className={styles.progressFill}
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <div className={styles.statusText}>
                            {progress < 100 ? (
                                <Loader2 className="animate-spin" size={18} />
                            ) : (
                                <CheckCircle size={18} color="#10b981" />
                            )}
                            {status}
                        </div>
                    </div>
                )}

                <button
                    className={styles.backBtn}
                    onClick={() => navigate('/templates')}
                    disabled={isUploading}
                >
                    <ArrowLeft size={18} />
                    Back to templates
                </button>
            </div>
        </div>
    );
};

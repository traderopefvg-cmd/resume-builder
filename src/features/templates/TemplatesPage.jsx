import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { TemplatePreviewModal } from './components/TemplatePreviewModal';
import { GetStartedModal } from './components/GetStartedModal';
import { ResumePreview } from '../editor/components/ResumePreview';
import styles from './TemplatesPage.module.css';

const TEMPLATE_CATEGORIES = ['All', 'Professional', 'Modern', 'Creative', 'ATS', 'Minimalist'];

const TEMPLATES = [
    // Microsoft Word Inspired - Premium Templates
    { id: 'modern-teal', name: 'Modern Teal', category: 'Modern', description: 'Professional teal design with clean layout and modern typography.' },
    { id: 'professional-red', name: 'Professional Red', category: 'Professional', description: 'Bold red sidebar design perfect for corporate roles.' },
    { id: 'bold-geometric', name: 'Bold Geometric', category: 'Creative', description: 'Striking black and white geometric header with modern appeal.' },
    { id: 'classic-blue', name: 'Classic Blue', category: 'Professional', description: 'Timeless blue header design for traditional industries.' },
    { id: 'elegant-purple', name: 'Elegant Purple', category: 'Creative', description: 'Sophisticated purple accents with elegant typography.' },

    // Reactive Resume Inspired
    { id: 'onyx', name: 'Onyx', category: 'Minimalist', description: 'Deeply minimalist, focused on content and clarity.' },
    { id: 'pikachu', name: 'Pikachu', category: 'Modern', description: 'Dynamic sidebar layout with a bold header.' },
    { id: 'gengar', name: 'Gengar', category: 'Creative', description: 'Dark theme elements with an elegant, modern aesthetic.' },

    // Original Templates
    { id: 'professional', name: 'Professional', category: 'Professional', description: 'Clean, crisp, and classic. Perfect for corporate roles.' },
    { id: 'executive', name: 'Executive', category: 'Professional', description: 'Formal and authoritative for leadership roles.' },
    { id: 'modern', name: 'Modern', category: 'Modern', description: 'Bold headers with a sleek sidebar. Ideal for creative fields.' },
    { id: 'creative', name: 'Creative', category: 'Creative', description: 'Vibrant and unique to make you stand out.' },
    { id: 'minimalist', name: 'Minimalist', category: 'Minimalist', description: 'Less is more. A clean, modern aesthetic.' },
    { id: 'ats', name: 'ATS Friendly', category: 'ATS', description: 'Optimized for Applicant Tracking Systems.' },
];

const DUMMY_DATA = {
    personalInfo: {
        fullName: 'John Doe',
        title: 'Senior Software Engineer',
        email: 'john.doe@example.com',
        phone: '+1 234 567 890',
        location: 'New York, NY'
    },
    summary: 'Experienced software engineer with a strong background in web development and cloud architecture. Proven track record of delivering high-quality solutions.',
    experience: [
        {
            company: 'Tech Solutions Inc.',
            position: 'Senior Developer',
            duration: '2020 - Present',
            description: 'Lead engineering teams and architecture for enterprise applications.'
        }
    ],
    education: [
        {
            school: 'State University',
            degree: 'BS Computer Science',
            duration: '2012 - 2016'
        }
    ],
    skills: ['React', 'Node.js', 'Typescript', 'AWS', 'PostgreSQL']
};

import { SEO } from '../../components/common/SEO';

export const TemplatesPage = () => {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState('All');
    const [previewTemplateId, setPreviewTemplateId] = useState(null);
    const [selectedTemplateId, setSelectedTemplateId] = useState(null);
    const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);

    const filteredTemplates = activeCategory === 'All'
        ? TEMPLATES
        : TEMPLATES.filter(t => t.category === activeCategory);

    const handleSelectTemplate = (id) => {
        setSelectedTemplateId(id);
        setIsGetStartedOpen(true);
        setPreviewTemplateId(null); // Close preview if open
    };

    const handleGetStartedSelect = (mode, templateId) => {
        setIsGetStartedOpen(false);
        if (mode === 'ai') {
            navigate(`/ai-generator?template=${templateId}`);
        } else if (mode === 'upload') {
            navigate(`/upload-resume?template=${templateId}`);
        } else {
            navigate(`/editor/new?template=${templateId}&mode=${mode}`);
        }
    };

    const handlePreview = (id) => {
        setPreviewTemplateId(id);
    };

    const closePreview = () => {
        setPreviewTemplateId(null);
    };

    return (
        <div className={styles.page}>
            <SEO
                title="Resume Templates - Choose Your Design"
                description="Choose from our collection of professional, creative, and modern resume templates. Optimized for ATS and designed to get you hired."
                keywords="resume templates, cv templates, modern resume, professional resume designs"
            />
            <header className={styles.header}>
                <h1 className={styles.title}>Please choose a template</h1>
                <p className={styles.subtitle}>A variety of curated designs to help you land your dream job.</p>

                <div className={styles.filterBar}>
                    {TEMPLATE_CATEGORIES.map(category => (
                        <button
                            key={category}
                            className={`${styles.filterBtn} ${activeCategory === category ? styles.activeFilter : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </header>

            <main className="container">
                <div className={styles.grid}>
                    {filteredTemplates.map((template, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.preview}>
                                <div className={styles.previewContainer}>
                                    <ResumePreview
                                        data={DUMMY_DATA}
                                        template={template.id}
                                        isPaid={true}
                                    />
                                </div>
                                <div className={styles.overlay}>
                                    <Button
                                        variant="primary"
                                        onClick={() => handleSelectTemplate(template.id)}
                                    >
                                        Use This Template
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className={styles.previewBtn}
                                        onClick={() => handlePreview(template.id)}
                                    >
                                        Preview
                                    </Button>
                                </div>
                            </div>
                            <div className={styles.info}>
                                <h3 className={styles.templateName}>{template.name}</h3>
                                <div className={styles.badge}>{template.category}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <TemplatePreviewModal
                templateId={previewTemplateId}
                isOpen={!!previewTemplateId}
                onClose={closePreview}
                onUse={handleSelectTemplate}
            />

            <GetStartedModal
                isOpen={isGetStartedOpen}
                onClose={() => setIsGetStartedOpen(false)}
                onSelect={handleGetStartedSelect}
                templateId={selectedTemplateId}
            />
        </div>
    );
};

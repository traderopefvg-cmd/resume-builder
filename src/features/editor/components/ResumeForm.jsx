import { useState } from 'react';
import { Plus, ChevronDown, ChevronUp, Sparkles, Trash2, Edit2, CheckCircle, Loader2 } from 'lucide-react';
import { aiService } from '../../../lib/aiService';
import styles from './ResumeForm.module.css';

export const ResumeForm = ({
    data,
    onChange,
    currentStep,
    onNext,
    onBack,
    stepIndex,
    totalSteps
}) => {
    const [expandedIds, setExpandedIds] = useState(['initial-exp', 'initial-edu']);
    const [showOptionalDetails, setShowOptionalDetails] = useState(false);
    const [validationError, setValidationError] = useState('');
    const [isRewriting, setIsRewriting] = useState(false);

    const toggleExpand = (id) => {
        setExpandedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const handlePersonalChange = (field, value) => {
        onChange({
            ...data,
            personalInfo: { ...data.personalInfo, [field]: value }
        });
    };

    const handleSummaryChange = (value) => {
        onChange({ ...data, summary: value });
    };

    const addExperience = () => {
        const id = Date.now().toString();
        const newExp = {
            id,
            company: '',
            position: '',
            duration: '',
            city: '',
            state: '',
            description: ''
        };
        onChange({
            ...data,
            experience: [...data.experience, newExp]
        });
        setExpandedIds([...expandedIds, id]);
    };

    const updateExperience = (id, field, value) => {
        const newExp = data.experience.map(exp =>
            exp.id === id ? { ...exp, [field]: value } : exp
        );
        onChange({ ...data, experience: newExp });
    };

    const removeExperience = (id) => {
        onChange({
            ...data,
            experience: data.experience.filter(exp => exp.id !== id)
        });
    };

    const addEducation = () => {
        const id = Date.now().toString();
        const newEdu = {
            id,
            school: '',
            degree: '',
            duration: '',
            city: '',
            state: '',
            description: ''
        };
        onChange({
            ...data,
            education: [...data.education, newEdu]
        });
        setExpandedIds([...expandedIds, id]);
    };

    const updateEducation = (id, field, value) => {
        const newEdu = data.education.map(edu =>
            edu.id === id ? { ...edu, [field]: value } : edu
        );
        onChange({ ...data, education: newEdu });
    };

    const removeEducation = (id) => {
        onChange({
            ...data,
            education: data.education.filter(edu => edu.id !== id)
        });
    };

    const addSkill = (skill) => {
        if (skill && !data.skills.includes(skill)) {
            onChange({ ...data, skills: [...data.skills, skill] });
        }
    };

    const removeSkill = (skill) => {
        onChange({ ...data, skills: data.skills.filter(s => s !== skill) });
    };

    const addTool = (tool) => {
        if (tool && !data.tools.includes(tool)) {
            onChange({ ...data, tools: [...data.tools, tool] });
        }
    };

    const removeTool = (tool) => {
        onChange({ ...data, tools: data.tools.filter(t => t !== tool) });
    };

    const addHobby = (hobby) => {
        if (hobby && !data.hobbies.includes(hobby)) {
            onChange({ ...data, hobbies: [...data.hobbies, hobby] });
        }
    };

    const removeHobby = (hobby) => {
        onChange({ ...data, hobbies: data.hobbies.filter(h => h !== hobby) });
    };

    const addItem = (field, initialValue) => {
        const id = Date.now().toString();
        const newItem = { id, ...initialValue };
        onChange({ ...data, [field]: [...data[field], newItem] });
        setExpandedIds([...expandedIds, id]);
    };

    const updateItem = (field, id, updates) => {
        const newList = data[field].map(item =>
            item.id === id ? { ...item, ...updates } : item
        );
        onChange({ ...data, [field]: newList });
    };

    const removeItem = (field, id) => {
        onChange({ ...data, [field]: data[field].filter(item => item.id !== id) });
    };

    // Validation function for each step
    const validateCurrentStep = () => {
        setValidationError('');

        switch (currentStep) {
            case 'personal':
                if (!data.personalInfo.fullName || !data.personalInfo.fullName.trim()) {
                    setValidationError('Please enter your full name');
                    return false;
                }
                if (!data.personalInfo.email || !data.personalInfo.email.trim()) {
                    setValidationError('Please enter your email address');
                    return false;
                }
                if (!data.personalInfo.phone || !data.personalInfo.phone.trim()) {
                    setValidationError('Please enter your phone number');
                    return false;
                }
                if (!data.personalInfo.title || !data.personalInfo.title.trim()) {
                    setValidationError('Please enter your job title');
                    return false;
                }
                return true;

            case 'summary':
                if (!data.summary || data.summary.trim().length < 50) {
                    setValidationError('Please write a professional summary (at least 50 characters)');
                    return false;
                }
                return true;

            case 'employment':
                const validExperiences = data.experience.filter(exp =>
                    exp.position && exp.position.trim() &&
                    exp.company && exp.company.trim() &&
                    exp.description && exp.description.trim()
                );
                if (validExperiences.length === 0) {
                    setValidationError('Please add at least one complete work experience');
                    return false;
                }
                return true;

            case 'education':
                // Education is optional - no validation required
                return true;

            case 'skills_tools':
                // Skills are optional - no validation required
                return true;

            // Optional sections - no validation required
            case 'projects':
            case 'certs_awards':
            case 'volunteer':
            case 'others':
                return true;

            default:
                return true;
        }
    };

    const handleNext = () => {
        if (validateCurrentStep()) {
            onNext();
        }
    };

    // Sub-renders
    const renderStepHeader = () => {
        // Comprehensive score calculation based on all resume sections
        let totalPoints = 0;
        let earnedPoints = 0;

        // Personal Info (20 points)
        const personalFields = Object.values(data.personalInfo).filter(v => !!v).length;
        earnedPoints += Math.min(personalFields * 2, 20); // Max 20 points
        totalPoints += 20;

        // Professional Summary (15 points)
        if (data.summary && data.summary.trim().length > 50) {
            earnedPoints += 15;
        } else if (data.summary && data.summary.trim().length > 0) {
            earnedPoints += 7;
        }
        totalPoints += 15;

        // Experience (25 points)
        const validExperience = data.experience.filter(exp =>
            exp.position && exp.company && exp.description
        ).length;
        earnedPoints += Math.min(validExperience * 12, 25); // Max 25 points
        totalPoints += 25;

        // Education (15 points)
        const validEducation = data.education.filter(edu =>
            edu.school && edu.degree
        ).length;
        earnedPoints += Math.min(validEducation * 8, 15); // Max 15 points
        totalPoints += 15;

        // Skills (10 points)
        if (data.skills.length >= 5) {
            earnedPoints += 10;
        } else if (data.skills.length > 0) {
            earnedPoints += data.skills.length * 2;
        }
        totalPoints += 10;

        // Additional Sections (15 points total)
        // Projects (5 points)
        if (data.projects && data.projects.length > 0) earnedPoints += 5;
        totalPoints += 5;

        // Certifications/Awards (5 points)
        if ((data.certifications && data.certifications.length > 0) ||
            (data.awards && data.awards.length > 0)) {
            earnedPoints += 5;
        }
        totalPoints += 5;

        // Languages/Tools/Volunteer (5 points)
        if ((data.languages && data.languages.length > 0) ||
            (data.tools && data.tools.length > 0) ||
            (data.volunteer && data.volunteer.length > 0)) {
            earnedPoints += 5;
        }
        totalPoints += 5;

        const score = Math.round((earnedPoints / totalPoints) * 100);

        return (
            <div className={styles.stepHeader}>
                <div className={styles.scoreContainer}>
                    <div className={styles.scoreCircle}>
                        <span className={styles.scoreValue}>{score}%</span>
                    </div>
                    <span className={styles.scoreLabel}>Your resume score</span>
                </div>
                {score < 50 && (
                    <div className={styles.addPrompt}>
                        <CheckCircle size={16} />
                        <span>+25% Add job title</span>
                    </div>
                )}
            </div>
        );
    };

    const renderPersonal = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>
                Personal Details
            </div>
            <div className={styles.grid}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Wanted Job Title</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. Senior Software Engineer"
                        value={data.personalInfo.title}
                        onChange={(e) => handlePersonalChange('title', e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Full Name</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. John Doe"
                        value={data.personalInfo.fullName}
                        onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Email</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. john@example.com"
                        value={data.personalInfo.email}
                        onChange={(e) => handlePersonalChange('email', e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Phone</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. +1 234 567 890"
                        value={data.personalInfo.phone}
                        onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Country</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. United States"
                        value={data.personalInfo.country}
                        onChange={(e) => handlePersonalChange('country', e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>City</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. New York"
                        value={data.personalInfo.city}
                        onChange={(e) => handlePersonalChange('city', e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Address</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. 123 Main St"
                        value={data.personalInfo.address}
                        onChange={(e) => handlePersonalChange('address', e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>State</label>
                    <input
                        className={styles.input}
                        placeholder="e.g. NY"
                        value={data.personalInfo.state}
                        onChange={(e) => handlePersonalChange('state', e.target.value)}
                    />
                </div>
                {showOptionalDetails && (
                    <>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>LinkedIn</label>
                            <input
                                className={styles.input}
                                placeholder="linkedin.com/in/username"
                                value={data.personalInfo.linkedin}
                                onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Website</label>
                            <input
                                className={styles.input}
                                placeholder="example.com"
                                value={data.personalInfo.website}
                                onChange={(e) => handlePersonalChange('website', e.target.value)}
                            />
                        </div>
                    </>
                )}
            </div>
            <button className={styles.expandLink} onClick={() => setShowOptionalDetails(!showOptionalDetails)}>
                {showOptionalDetails ? 'Hide additional details' : 'Add more details'} {showOptionalDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
        </div>
    );

    const renderEmployment = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>
                Employment History
            </div>
            <p className={styles.sectionDesc}>
                Show your relevant experience (last 10 years). Use bullet points to note your achievements, if possible - use numbers/facts.
            </p>
            <div className={styles.entryList}>
                {data.experience.map((exp) => (
                    <div key={exp.id} className={styles.entryCard} onClick={() => !expandedIds.includes(exp.id) && toggleExpand(exp.id)}>
                        <div className={styles.entryHeader}>
                            <div>
                                <div className={styles.entryTitle}>{exp.position || '(Not specified)'}</div>
                                <div className={styles.entrySub}>{exp.company || 'Employer'} {exp.duration ? `| ${exp.duration}` : ''}</div>
                            </div>
                            <div className={styles.entryActions}>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); toggleExpand(exp.id); }}>
                                    {expandedIds.includes(exp.id) ? <ChevronUp /> : <ChevronDown />}
                                </button>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); removeExperience(exp.id); }}>
                                    <Trash2 size={18} color="#ef4444" />
                                </button>
                            </div>
                        </div>
                        {expandedIds.includes(exp.id) && (
                            <div className={styles.expandedEditor} onClick={(e) => e.stopPropagation()}>
                                <div className={styles.grid} style={{ marginTop: '20px' }}>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Job title</label>
                                        <input
                                            className={styles.input}
                                            value={exp.position}
                                            onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Employer</label>
                                        <input
                                            className={styles.input}
                                            value={exp.company}
                                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Start & End Date</label>
                                        <input
                                            className={styles.input}
                                            placeholder="MM/YYYY - MM/YYYY"
                                            value={exp.duration}
                                            onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>City</label>
                                        <input
                                            className={styles.input}
                                            value={exp.city}
                                            onChange={(e) => updateExperience(exp.id, 'city', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className={styles.inputGroup} style={{ marginTop: '20px' }}>
                                    <label className={styles.label}>Description</label>
                                    <textarea
                                        className={styles.textarea}
                                        value={exp.description}
                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                    />
                                    <button
                                        className={styles.aiButton}
                                        onClick={async () => {
                                            const newText = await aiService.rewriteText(exp.description);
                                            updateExperience(exp.id, 'description', newText);
                                        }}
                                    >
                                        <Sparkles size={16} />
                                        Get help with writing
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <button className={styles.addBtn} onClick={addExperience}>
                <Plus size={18} /> Add one more employment
            </button>
        </div>
    );

    const renderEducation = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>
                Education
            </div>
            <p className={styles.sectionDesc}>
                A varied education on your resume sums up the value that you are adding to the organization.
            </p>
            <div className={styles.entryList}>
                {data.education.map((edu) => (
                    <div key={edu.id} className={styles.entryCard} onClick={() => !expandedIds.includes(edu.id) && toggleExpand(edu.id)}>
                        <div className={styles.entryHeader}>
                            <div>
                                <div className={styles.entryTitle}>{edu.school || '(Not specified)'}</div>
                                <div className={styles.entrySub}>{edu.degree || 'Degree'} {edu.duration ? `| ${edu.duration}` : ''}</div>
                            </div>
                            <div className={styles.entryActions}>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); toggleExpand(edu.id); }}>
                                    {expandedIds.includes(edu.id) ? <ChevronUp /> : <ChevronDown />}
                                </button>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); removeEducation(edu.id); }}>
                                    <Trash2 size={18} color="#ef4444" />
                                </button>
                            </div>
                        </div>
                        {expandedIds.includes(edu.id) && (
                            <div className={styles.expandedEditor} onClick={(e) => e.stopPropagation()}>
                                <div className={styles.grid} style={{ marginTop: '20px' }}>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>School</label>
                                        <input
                                            className={styles.input}
                                            value={edu.school}
                                            onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Degree</label>
                                        <input
                                            className={styles.input}
                                            value={edu.degree}
                                            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Start & End Date</label>
                                        <input
                                            className={styles.input}
                                            placeholder="MM/YYYY - MM/YYYY"
                                            value={edu.duration}
                                            onChange={(e) => updateEducation(edu.id, 'duration', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>City</label>
                                        <input
                                            className={styles.input}
                                            value={edu.city}
                                            onChange={(e) => updateEducation(edu.id, 'city', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className={styles.inputGroup} style={{ marginTop: '20px' }}>
                                    <label className={styles.label}>Description</label>
                                    <textarea
                                        className={styles.textarea}
                                        value={edu.description}
                                        onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <button className={styles.addBtn} onClick={addEducation}>
                <Plus size={18} /> Add one more education
            </button>
        </div>
    );

    const renderSkillsTools = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>Skills & Tools</div>
            <p className={styles.sectionDesc}>Highlight your core competencies and the software you master.</p>

            <div className={styles.inputGroup} style={{ marginBottom: '24px' }}>
                <label className={styles.label}>Soft & Hard Skills</label>
                <input
                    className={styles.input}
                    placeholder="Press Enter to add skill (e.g. Project Management)"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            addSkill(e.target.value);
                            e.target.value = '';
                        }
                    }}
                />
                <div className={styles.skillList} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                    {data.skills.map(skill => (
                        <div key={skill} className={styles.badge} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f1f5f9', padding: '6px 12px', borderRadius: '4px', fontSize: '14px' }}>
                            {skill}
                            <Trash2 size={14} style={{ cursor: 'pointer', color: '#64748b' }} onClick={() => removeSkill(skill)} />
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.inputGroup}>
                <label className={styles.label}>Software & Technical Tools</label>
                <input
                    className={styles.input}
                    placeholder="Press Enter to add tool (e.g. Figma, Adobe Suite, React)"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            addTool(e.target.value);
                            e.target.value = '';
                        }
                    }}
                />
                <div className={styles.skillList} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                    {data.tools.map(tool => (
                        <div key={tool} className={styles.badge} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#eff6ff', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '4px', fontSize: '14px', color: '#1e40af' }}>
                            {tool}
                            <Trash2 size={14} style={{ cursor: 'pointer', color: '#3b82f6' }} onClick={() => removeTool(tool)} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderProjects = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>Projects</div>
            <p className={styles.sectionDesc}>Showcase your best work, side projects, or open-source contributions.</p>
            <div className={styles.entryList}>
                {data.projects.map((proj) => (
                    <div key={proj.id} className={styles.entryCard} onClick={() => !expandedIds.includes(proj.id) && toggleExpand(proj.id)}>
                        <div className={styles.entryHeader}>
                            <div>
                                <div className={styles.entryTitle}>{proj.name || '(Not specified)'}</div>
                                <div className={styles.entrySub}>{proj.link || 'Project Link'}</div>
                            </div>
                            <div className={styles.entryActions}>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); toggleExpand(proj.id); }}>
                                    {expandedIds.includes(proj.id) ? <ChevronUp /> : <ChevronDown />}
                                </button>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); removeItem('projects', proj.id); }}>
                                    <Trash2 size={18} color="#ef4444" />
                                </button>
                            </div>
                        </div>
                        {expandedIds.includes(proj.id) && (
                            <div className={styles.expandedEditor} onClick={(e) => e.stopPropagation()} style={{ marginTop: '20px' }}>
                                <div className={styles.grid}>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Project Name</label>
                                        <input className={styles.input} value={proj.name} onChange={(e) => updateItem('projects', proj.id, { name: e.target.value })} />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Link</label>
                                        <input className={styles.input} placeholder="https://..." value={proj.link} onChange={(e) => updateItem('projects', proj.id, { link: e.target.value })} />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Duration</label>
                                        <input className={styles.input} placeholder="Jan 2023 - Present" value={proj.duration} onChange={(e) => updateItem('projects', proj.id, { duration: e.target.value })} />
                                    </div>
                                </div>
                                <div className={styles.inputGroup} style={{ marginTop: '20px' }}>
                                    <label className={styles.label}>Description</label>
                                    <textarea className={styles.textarea} value={proj.description} onChange={(e) => updateItem('projects', proj.id, { description: e.target.value })} />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <button className={styles.addBtn} onClick={() => addItem('projects', { name: '', link: '', description: '', duration: '' })}>
                <Plus size={18} /> Add project
            </button>
        </div>
    );

    const renderCertsAwards = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>Certifications & Awards</div>
            <p className={styles.sectionDesc}>List your relevant certificates, licenses, and honors.</p>

            <div style={{ marginBottom: '32px' }}>
                <h4 className={styles.label} style={{ marginBottom: '12px' }}>Certifications</h4>
                <div className={styles.entryList}>
                    {data.certifications.map((cert) => (
                        <div key={cert.id} className={styles.entryCard}>
                            <div className={styles.grid}>
                                <input className={styles.input} placeholder="Certification Name" value={cert.name} onChange={(e) => updateItem('certifications', cert.id, { name: e.target.value })} />
                                <input className={styles.input} placeholder="Issuer" value={cert.issuer} onChange={(e) => updateItem('certifications', cert.id, { issuer: e.target.value })} />
                                <input className={styles.input} placeholder="Date" value={cert.date} onChange={(e) => updateItem('certifications', cert.id, { date: e.target.value })} />
                            </div>
                            <button className={styles.expandLink} onClick={() => removeItem('certifications', cert.id)}><Trash2 size={16} color="#ef4444" /></button>
                        </div>
                    ))}
                </div>
                <button className={styles.addBtn} onClick={() => addItem('certifications', { name: '', issuer: '', date: '' })}><Plus size={18} /> Add certification</button>
            </div>

            <div>
                <h4 className={styles.label} style={{ marginBottom: '12px' }}>Awards & Honors</h4>
                <div className={styles.entryList}>
                    {data.awards.map((award) => (
                        <div key={award.id} className={styles.entryCard}>
                            <div className={styles.grid}>
                                <input className={styles.input} placeholder="Award Title" value={award.title} onChange={(e) => updateItem('awards', award.id, { title: e.target.value })} />
                                <input className={styles.input} placeholder="Issuer" value={award.issuer} onChange={(e) => updateItem('awards', award.id, { issuer: e.target.value })} />
                                <input className={styles.input} placeholder="Date" value={award.date} onChange={(e) => updateItem('awards', award.id, { date: e.target.value })} />
                            </div>
                            <button className={styles.expandLink} onClick={() => removeItem('awards', award.id)}><Trash2 size={16} color="#ef4444" /></button>
                        </div>
                    ))}
                </div>
                <button className={styles.addBtn} onClick={() => addItem('awards', { title: '', issuer: '', date: '' })}><Plus size={18} /> Add award</button>
            </div>
        </div>
    );

    const renderVolunteer = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>Volunteer Experience</div>
            <p className={styles.sectionDesc}>Volunteer work shows character and can be a great way to show experience.</p>
            <div className={styles.entryList}>
                {data.volunteer.map((vol) => (
                    <div key={vol.id} className={styles.entryCard} onClick={() => !expandedIds.includes(vol.id) && toggleExpand(vol.id)}>
                        <div className={styles.entryHeader}>
                            <div>
                                <div className={styles.entryTitle}>{vol.role || '(Not specified)'}</div>
                                <div className={styles.entrySub}>{vol.organization || 'Organization'}</div>
                            </div>
                            <div className={styles.entryActions}>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); toggleExpand(vol.id); }}>
                                    {expandedIds.includes(vol.id) ? <ChevronUp /> : <ChevronDown />}
                                </button>
                                <button className={styles.expandLink} onClick={(e) => { e.stopPropagation(); removeItem('volunteer', vol.id); }}>
                                    <Trash2 size={18} color="#ef4444" />
                                </button>
                            </div>
                        </div>
                        {expandedIds.includes(vol.id) && (
                            <div className={styles.expandedEditor} onClick={(e) => e.stopPropagation()} style={{ marginTop: '20px' }}>
                                <div className={styles.grid}>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Role</label>
                                        <input className={styles.input} value={vol.role} onChange={(e) => updateItem('volunteer', vol.id, { role: e.target.value })} />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Organization</label>
                                        <input className={styles.input} value={vol.organization} onChange={(e) => updateItem('volunteer', vol.id, { organization: e.target.value })} />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label className={styles.label}>Duration</label>
                                        <input className={styles.input} placeholder="2019 - 2021" value={vol.duration} onChange={(e) => updateItem('volunteer', vol.id, { duration: e.target.value })} />
                                    </div>
                                </div>
                                <div className={styles.inputGroup} style={{ marginTop: '20px' }}>
                                    <label className={styles.label}>Description</label>
                                    <textarea className={styles.textarea} value={vol.description} onChange={(e) => updateItem('volunteer', vol.id, { description: e.target.value })} />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <button className={styles.addBtn} onClick={() => addItem('volunteer', { role: '', organization: '', duration: '', description: '' })}>
                <Plus size={18} /> Add volunteer experience
            </button>
        </div>
    );

    const renderOthers = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>Languages, References & Hobbies</div>

            <div style={{ marginBottom: '32px' }}>
                <h4 className={styles.label} style={{ marginBottom: '12px' }}>Languages</h4>
                <div className={styles.entryList}>
                    {data.languages.map((lang, idx) => (
                        <div key={idx} className={styles.entryCard}>
                            <div className={styles.grid}>
                                <input className={styles.input} placeholder="Language" value={lang.name} onChange={(e) => {
                                    const newLangs = [...data.languages];
                                    newLangs[idx].name = e.target.value;
                                    onChange({ ...data, languages: newLangs });
                                }} />
                                <select className={styles.input} value={lang.level} onChange={(e) => {
                                    const newLangs = [...data.languages];
                                    newLangs[idx].level = e.target.value;
                                    onChange({ ...data, languages: newLangs });
                                }}>
                                    <option value="">Select Level</option>
                                    <option value="Native">Native</option>
                                    <option value="Fluent">Fluent</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Beginner">Beginner</option>
                                </select>
                            </div>
                            <button className={styles.expandLink} onClick={() => onChange({ ...data, languages: data.languages.filter((_, i) => i !== idx) })}><Trash2 size={16} color="#ef4444" /></button>
                        </div>
                    ))}
                </div>
                <button className={styles.addBtn} onClick={() => onChange({ ...data, languages: [...data.languages, { name: '', level: '' }] })}><Plus size={18} /> Add language</button>
            </div>

            <div style={{ marginBottom: '32px' }}>
                <h4 className={styles.label} style={{ marginBottom: '12px' }}>References (Optional)</h4>
                <div className={styles.entryList}>
                    {data.references.map((ref, idx) => (
                        <div key={idx} className={styles.entryCard}>
                            <div className={styles.grid}>
                                <input className={styles.input} placeholder="Name" value={ref.name} onChange={(e) => {
                                    const newRefs = [...data.references];
                                    newRefs[idx].name = e.target.value;
                                    onChange({ ...data, references: newRefs });
                                }} />
                                <input className={styles.input} placeholder="Contact Info" value={ref.contact} onChange={(e) => {
                                    const newRefs = [...data.references];
                                    newRefs[idx].contact = e.target.value;
                                    onChange({ ...data, references: newRefs });
                                }} />
                            </div>
                            <button className={styles.expandLink} onClick={() => onChange({ ...data, references: data.references.filter((_, i) => i !== idx) })}><Trash2 size={16} color="#ef4444" /></button>
                        </div>
                    ))}
                </div>
                <button className={styles.addBtn} onClick={() => onChange({ ...data, references: [...data.references, { name: '', contact: '' }] })}><Plus size={18} /> Add reference</button>
            </div>

            <div>
                <h4 className={styles.label} style={{ marginBottom: '12px' }}>Hobbies & Interests</h4>
                <input
                    className={styles.input}
                    placeholder="Press Enter to add hobby"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            addHobby(e.target.value);
                            e.target.value = '';
                        }
                    }}
                />
                <div className={styles.skillList} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                    {data.hobbies.map(hobby => (
                        <div key={hobby} className={styles.badge} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f1f5f9', padding: '6px 12px', borderRadius: '4px', fontSize: '14px' }}>
                            {hobby}
                            <Trash2 size={14} style={{ cursor: 'pointer', color: '#64748b' }} onClick={() => removeHobby(hobby)} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderSummary = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>
                Professional Summary
            </div>
            <p className={styles.sectionDesc}>
                Write 2-4 short & energetic sentences to focus on the role you can play at the new organization.
            </p>
            <div className={styles.inputGroup}>
                <textarea
                    className={styles.textarea}
                    rows="8"
                    placeholder="e.g. Passionate software engineer with..."
                    value={data.summary}
                    onChange={(e) => handleSummaryChange(e.target.value)}
                />
                <button
                    className={styles.aiButton}
                    disabled={isRewriting}
                    onClick={async () => {
                        setIsRewriting(true);
                        try {
                            const newText = await aiService.rewriteText(data.summary);
                            handleSummaryChange(newText);
                        } finally {
                            setIsRewriting(false);
                        }
                    }}
                >
                    {isRewriting ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
                    {isRewriting ? 'Rewriting...' : 'Rewrite with AI'}
                </button>
            </div>
        </div>
    );

    const renderFooter = () => (
        <div className={styles.footer}>
            <button className={styles.backBtn} onClick={onBack} disabled={stepIndex === 0}>
                {stepIndex === 0 ? 'Back' : 'Back'}
            </button>
            <div className={styles.progressDots}>
                {Array.from({ length: totalSteps }).map((_, i) => (
                    <div key={i} className={`${styles.dot} ${i === stepIndex ? styles.activeDot : ''}`} />
                ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                {validationError && (
                    <div style={{ color: '#ef4444', fontSize: '14px', fontWeight: 500 }}>
                        {validationError}
                    </div>
                )}
                <button className={styles.nextBtn} onClick={handleNext}>
                    {stepIndex === totalSteps - 1 ? 'Finish & Download' : `Next: ${totalSteps > stepIndex + 1 ? 'Next Section' : 'Finish'}`}
                </button>
            </div>
        </div>
    );

    const renderLanguages = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>Languages</div>
            <p className={styles.sectionDesc}>Adding languages helps you stand out in international roles.</p>
            <div className={styles.entryList}>
                {data.languages.map((lang, idx) => (
                    <div key={idx} className={styles.entryCard}>
                        <div className={styles.grid}>
                            <input
                                className={styles.input}
                                placeholder="Language (e.g. Spanish)"
                                value={lang.name}
                                onChange={(e) => {
                                    const newLangs = [...data.languages];
                                    newLangs[idx].name = e.target.value;
                                    onChange({ ...data, languages: newLangs });
                                }}
                            />
                            <select
                                className={styles.input}
                                value={lang.level}
                                onChange={(e) => {
                                    const newLangs = [...data.languages];
                                    newLangs[idx].level = e.target.value;
                                    onChange({ ...data, languages: newLangs });
                                }}
                            >
                                <option value="">Select Level</option>
                                <option value="Native">Native</option>
                                <option value="Fluent">Fluent</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Beginner">Beginner</option>
                            </select>
                        </div>
                        <button className={styles.expandLink} onClick={() => onChange({ ...data, languages: data.languages.filter((_, i) => i !== idx) })}>
                            <Trash2 size={16} color="#ef4444" />
                        </button>
                    </div>
                ))}
            </div>
            <button className={styles.addBtn} onClick={() => onChange({ ...data, languages: [...data.languages, { name: '', level: '' }] })}>
                <Plus size={18} /> Add language
            </button>
        </div>
    );

    const renderReferences = () => (
        <div className={styles.section}>
            <div className={styles.sectionTitle}>References</div>
            <p className={styles.sectionDesc}>Professional references can validate your skills and experience.</p>
            <div className={styles.entryList}>
                {data.references.map((ref, idx) => (
                    <div key={idx} className={styles.entryCard}>
                        <div className={styles.grid}>
                            <input className={styles.input} placeholder="Name" value={ref.name} onChange={(e) => {
                                const newRefs = [...data.references];
                                newRefs[idx].name = e.target.value;
                                onChange({ ...data, references: newRefs });
                            }} />
                            <input className={styles.input} placeholder="Company" value={ref.company} onChange={(e) => {
                                const newRefs = [...data.references];
                                newRefs[idx].company = e.target.value;
                                onChange({ ...data, references: newRefs });
                            }} />
                            <input className={styles.input} placeholder="Contact Detail" value={ref.contact} onChange={(e) => {
                                const newRefs = [...data.references];
                                newRefs[idx].contact = e.target.value;
                                onChange({ ...data, references: newRefs });
                            }} />
                        </div>
                        <button className={styles.expandLink} onClick={() => onChange({ ...data, references: data.references.filter((_, i) => i !== idx) })}>
                            <Trash2 size={16} color="#ef4444" />
                        </button>
                    </div>
                ))}
            </div>
            <button className={styles.addBtn} onClick={() => onChange({ ...data, references: [...data.references, { name: '', company: '', contact: '' }] })}>
                <Plus size={18} /> Add reference
            </button>
        </div>
    );

    const renderStepContent = () => {
        switch (currentStep) {
            case 'personal': return renderPersonal();
            case 'summary': return renderSummary();
            case 'employment': return renderEmployment();
            case 'education': return renderEducation();
            case 'skills_tools': return renderSkillsTools();
            case 'projects': return renderProjects();
            case 'certs_awards': return renderCertsAwards();
            case 'volunteer': return renderVolunteer();
            case 'others': return renderOthers();
            default: return renderPersonal();
        }
    };

    return (
        <div className={styles.formContainer}>
            {renderStepHeader()}
            {renderStepContent()}
            {renderFooter()}
        </div>
    );
};

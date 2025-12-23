import professionalStyles from './ResumePreview.module.css';
import modernStyles from './Modern.module.css';
import executiveStyles from './Executive.module.css';
import creativeStyles from './Creative.module.css';
import minimalistStyles from './Minimalist.module.css';
import atsStyles from './ATS.module.css';
import onyxStyles from './Onyx.module.css';
import pikachuStyles from './Pikachu.module.css';
import gengarStyles from './Gengar.module.css';
import modernTealStyles from './ModernTeal.module.css';
import professionalRedStyles from './ProfessionalRed.module.css';
import boldGeometricStyles from './BoldGeometric.module.css';
import classicBlueStyles from './ClassicBlue.module.css';
import elegantPurpleStyles from './ElegantPurple.module.css';

export const ResumePreview = ({ data, isPaid, template = 'professional' }) => {
    const preventCopy = (e) => {
        if (!isPaid) {
            e.preventDefault();
            return false;
        }
    };

    const previewStyle = !isPaid ? {
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
    } : {};

    const getStyles = () => {
        switch (template) {
            case 'modern': return modernStyles;
            case 'executive': return executiveStyles;
            case 'creative': return creativeStyles;
            case 'minimalist': return minimalistStyles;
            case 'ats': return atsStyles;
            case 'onyx': return onyxStyles;
            case 'pikachu': return pikachuStyles;
            case 'gengar': return gengarStyles;
            case 'modern-teal': return modernTealStyles;
            case 'professional-red': return professionalRedStyles;
            case 'bold-geometric': return boldGeometricStyles;
            case 'classic-blue': return classicBlueStyles;
            case 'elegant-purple': return elegantPurpleStyles;
            default: return professionalStyles;
        }
    };

    const styles = getStyles();

    const renderHeader = () => (
        <header className={styles.header}>
            <div className={styles.headerContent}>
                <h1 className={styles.name}>{data.personalInfo.fullName}</h1>
                <p className={styles.title}>{data.personalInfo.title}</p>
                <div className={styles.contact}>
                    <span className={styles.contactItem}>{data.personalInfo.email}</span>
                    <span className={styles.separator}>•</span>
                    <span className={styles.contactItem}>{data.personalInfo.phone}</span>
                    {data.personalInfo.linkedin && (
                        <>
                            <span className={styles.separator}>•</span>
                            <span className={styles.contactItem}>{data.personalInfo.linkedin}</span>
                        </>
                    )}
                    {data.personalInfo.website && (
                        <>
                            <span className={styles.separator}>•</span>
                            <span className={styles.contactItem}>{data.personalInfo.website}</span>
                        </>
                    )}
                    {(data.personalInfo.city || data.personalInfo.country) && (
                        <>
                            <span className={styles.separator}>•</span>
                            <span className={styles.contactItem}>
                                {[data.personalInfo.address, data.personalInfo.city, data.personalInfo.state, data.personalInfo.country].filter(Boolean).join(', ')}
                            </span>
                        </>
                    )}
                </div>
            </div>
            {template === 'creative' && <div className={styles.headerDecoration} />}
        </header>
    );

    const renderExperience = () => (
        <section className={`${styles.section} ${styles.experienceSection}`}>
            <h3 className={styles.sectionTitle}>Professional Experience</h3>
            <div className={styles.sectionContent}>
                {data.experience.map((exp, index) => (
                    <div key={index} className={styles.item}>
                        <div className={styles.itemHeader}>
                            <span className={styles.itemPosition}>{exp.position}</span>
                            <span className={styles.itemDuration}>{exp.duration}</span>
                        </div>
                        <div className={styles.itemSubHeader}>
                            {exp.company} {exp.city ? `• ${exp.city}` : ''} {exp.state ? `, ${exp.state}` : ''}
                        </div>
                        <p className={styles.itemText}>{exp.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );

    const renderEducation = () => (
        <section className={`${styles.section} ${styles.educationSection}`}>
            <h3 className={styles.sectionTitle}>Education</h3>
            <div className={styles.sectionContent}>
                {data.education.map((edu, index) => (
                    <div key={index} className={styles.item}>
                        <div className={styles.itemHeader}>
                            <span className={styles.itemDegree}>{edu.degree}</span>
                            <span className={styles.itemDuration}>{edu.duration}</span>
                        </div>
                        <div className={styles.itemSubHeader}>
                            {edu.school} {edu.city ? `• ${edu.city}` : ''}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );

    const renderSkills = () => (
        <section className={`${styles.section} ${styles.skillsSection}`}>
            <h3 className={styles.sectionTitle}>Skills</h3>
            <div className={styles.skillsGrid}>
                {data.skills.map((skill, index) => (
                    <span key={index} className={styles.skillBadge}>
                        {skill}
                    </span>
                ))}
            </div>
            {data.tools?.length > 0 && (
                <div className={styles.toolsContainer} style={{ marginTop: '16px' }}>
                    <h4 className={styles.itemTitle} style={{ fontSize: '13px', marginBottom: '8px' }}>Tools & Technologies</h4>
                    <div className={styles.skillsGrid}>
                        {data.tools.map((tool, index) => (
                            <span key={index} className={styles.toolBadge} style={{ fontSize: '12px', opacity: 0.8 }}>
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );

    const renderSummary = () => (
        <section className={`${styles.section} ${styles.summarySection}`}>
            <h3 className={styles.sectionTitle}>Profile</h3>
            <p className={styles.text}>{data.summary}</p>
        </section>
    );

    const renderLanguages = () => data.languages?.length > 0 && (
        <section className={`${styles.section} ${styles.languagesSection}`}>
            <h3 className={styles.sectionTitle}>Languages</h3>
            <div className={styles.languagesGrid}>
                {data.languages.map((lang, index) => (
                    <div key={index} className={styles.languageItem}>
                        <span className={styles.languageName} style={{ fontWeight: 600 }}>{lang.name}</span>
                        {lang.level && <span className={styles.languageLevel}> ({lang.level})</span>}
                    </div>
                ))}
            </div>
        </section>
    );

    const renderProjects = () => data.projects?.length > 0 && (
        <section className={`${styles.section} ${styles.projectsSection}`}>
            <h3 className={styles.sectionTitle}>Key Projects</h3>
            <div className={styles.sectionContent}>
                {data.projects.map((proj, index) => (
                    <div key={index} className={styles.item}>
                        <div className={styles.itemHeader}>
                            <span className={styles.itemPosition}>{proj.name}</span>
                            <span className={styles.itemDuration}>{proj.duration}</span>
                        </div>
                        {proj.link && <div className={styles.itemSubHeader} style={{ color: '#3b82f6' }}>{proj.link}</div>}
                        <p className={styles.itemText}>{proj.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );

    const renderCertsAwards = () => (data.certifications?.length > 0 || data.awards?.length > 0) && (
        <section className={`${styles.section} ${styles.certsAwardsSection}`}>
            <h3 className={styles.sectionTitle}>Achievements & Certifications</h3>
            <div className={styles.grid2Col} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {data.certifications?.length > 0 && (
                    <div>
                        <h4 style={{ fontSize: '14px', marginBottom: '8px', color: '#64748b' }}>Certifications</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {data.certifications.map((cert, i) => (
                                <li key={i} style={{ marginBottom: '4px', fontSize: '13px' }}>
                                    <strong>{cert.name}</strong> — {cert.issuer} ({cert.date})
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                {data.awards?.length > 0 && (
                    <div>
                        <h4 style={{ fontSize: '14px', marginBottom: '8px', color: '#64748b' }}>Awards</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {data.awards.map((award, i) => (
                                <li key={i} style={{ marginBottom: '4px', fontSize: '13px' }}>
                                    <strong>{award.title}</strong> — {award.issuer} ({award.date})
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </section>
    );

    const renderVolunteer = () => data.volunteer?.length > 0 && (
        <section className={`${styles.section} ${styles.volunteerSection}`}>
            <h3 className={styles.sectionTitle}>Volunteer Work</h3>
            <div className={styles.sectionContent}>
                {data.volunteer.map((vol, index) => (
                    <div key={index} className={styles.item}>
                        <div className={styles.itemHeader}>
                            <span className={styles.itemPosition}>{vol.role}</span>
                            <span className={styles.itemDuration}>{vol.duration}</span>
                        </div>
                        <div className={styles.itemSubHeader}>{vol.organization}</div>
                        <p className={styles.itemText}>{vol.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );

    const renderReferences = () => data.references?.length > 0 && (
        <section className={`${styles.section} ${styles.referencesSection}`}>
            <h3 className={styles.sectionTitle}>References</h3>
            <div className={styles.referencesGrid} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                {data.references.map((ref, index) => (
                    <div key={index} className={styles.referenceItem}>
                        <div className={styles.refName} style={{ fontWeight: 600 }}>{ref.name}</div>
                        <div className={styles.refContact} style={{ fontSize: '13px', color: '#64748b' }}>{ref.contact}</div>
                    </div>
                ))}
            </div>
        </section>
    );

    const renderHobbies = () => data.hobbies?.length > 0 && (
        <section className={`${styles.section} ${styles.hobbiesSection}`}>
            <h3 className={styles.sectionTitle}>Interests</h3>
            <div className={styles.skillsGrid}>
                {data.hobbies.map((hobby, index) => (
                    <span key={index} className={styles.skillBadge} style={{ background: '#f8fafc', fontStyle: 'italic' }}>
                        {hobby}
                    </span>
                ))}
            </div>
        </section>
    );

    const renderWatermark = () => !isPaid && (
        <div className={professionalStyles.watermark}>
            {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className={professionalStyles.watermarkTile}>
                    ResumeAI Draft
                </div>
            ))}
        </div>
    );

    // Layout: Sidebar on Left (Creative, Modern, Pikachu, Gengar)
    if (template === 'creative' || template === 'modern' || template === 'pikachu' || template === 'gengar') {
        return (

            <div
                className={`${styles.page} ${styles[`template-${template}`]}`}
                onContextMenu={preventCopy}
                style={previewStyle}
            >
                <aside className={styles.sidebar}>
                    {template === 'creative' && renderHeader()}
                    {(template === 'pikachu' || template === 'gengar') && (
                        <div className={styles.header}>
                            <h1 className={styles.name}>{data.personalInfo.fullName}</h1>
                            <p className={styles.title}>{data.personalInfo.title}</p>
                            <div className={styles.contact}>
                                {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                                {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
                                {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
                            </div>
                        </div>
                    )}
                    <div className={styles.sidebarContent}>
                        {template === 'modern' && (
                            <div className={styles.sidebarContact}>
                                <h4 className={styles.sidebarTitle}>Contact</h4>
                                <span>{data.personalInfo.email}</span>
                                <span>{data.personalInfo.phone}</span>
                            </div>
                        )}
                        {renderSkills()}
                    </div>
                </aside>
                <main className={styles.main}>
                    {(template === 'modern') && renderHeader()}
                    {renderSummary()}
                    {renderExperience()}
                    {renderEducation()}
                    {renderProjects()}
                    {renderCertsAwards()}
                    {renderVolunteer()}
                    {renderLanguages()}
                    {renderReferences()}
                    {renderHobbies()}
                </main>
                {renderWatermark()}
            </div>
        );
    }

    // Layout: Onyx Special (Minimalist, centered)
    if (template === 'onyx') {
        return (

            <div
                className={`${styles.page} ${styles[`template-${template}`]}`}
                onContextMenu={preventCopy}
                style={previewStyle}
            >
                <header className={styles.header}>
                    <div className={styles.headerContent}>
                        <h1 className={styles.name}>{data.personalInfo.fullName}</h1>
                        <p className={styles.title}>{data.personalInfo.title}</p>
                        <div className={styles.contact}>
                            <span>{data.personalInfo.email}</span>
                            <span>•</span>
                            <span>{data.personalInfo.phone}</span>
                            <span>•</span>
                            <span>{data.personalInfo.location}</span>
                        </div>
                    </div>
                </header>
                <main className={styles.main}>
                    {renderSummary()}
                    {renderExperience()}
                    {renderEducation()}
                    {renderSkills()}
                </main>
                {renderWatermark()}
            </div>
        );
    }

    // Layout: Single Column / Centered (Executive, Minimalist, ATS, Professional)
    return (

        <div
            className={`${styles.page} ${styles[`template-${template}`]}`}
            onContextMenu={preventCopy}
            style={previewStyle}
        >
            {renderHeader()}
            <main className={styles.main}>
                {renderSummary()}
                {renderExperience()}
                {renderEducation()}
                {renderSkills()}
                {renderProjects()}
                {renderCertsAwards()}
                {renderVolunteer()}
                {renderLanguages()}
                {renderReferences()}
                {renderHobbies()}
            </main>
            {renderWatermark()}
        </div>
    );
};

import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import styles from './Hero.module.css';

export const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>
                        <span className={styles.badgeNew}>New</span>
                        <span>AI-Powered Resume Builder V2.0</span>
                    </div>

                    <h1 className={styles.title}>
                        Build a job-ready <br />
                        <span className={styles.highlight}>resume in minutes</span>
                    </h1>

                    <p className={styles.subtitle}>
                        Don't let a bad resume hold you back. Our AI writes your resume for you,
                        so you can get hired faster at your dream job.
                    </p>

                    <div className={styles.ctaGroup}>
                        <Link to="/templates">
                            <Button size="lg" className={styles.ctaButton}>Create my resume</Button>
                        </Link>
                        <p className={styles.note}>No credit card required to start</p>
                    </div>

                    <div className={styles.trust}>
                        <p>Trusted by professionals from</p>
                        <div className={styles.logos}>
                            <span>Google</span>
                            <span>Amazon</span>
                            <span>Netflix</span>
                            <span>Meta</span>
                        </div>
                    </div>
                </div>

                <div className={styles.visual}>
                    <img
                        src="/C:/Users/Opeoluwa/.gemini/antigravity/brain/e3218c7c-5acc-4a42-bc51-770313128f87/hero_resume_mockup_1766398081231.png"
                        alt="Resume Builder Mockup"
                        className={styles.heroImage}
                    />
                    {/* Decorative elements */}
                    <div className={styles.decoration1}></div>
                    <div className={styles.decoration2}></div>
                    <div className={styles.decoration3}></div>
                </div>
            </div>
        </section>
    );
};

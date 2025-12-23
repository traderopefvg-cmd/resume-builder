import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';

import { SEO } from '../../components/common/SEO';

const LandingPage = () => {
    return (
        <div style={{ position: 'relative' }}>
            <SEO
                title="Free AI Resume Builder - Create Professional Resumes Online"
                description="Build ATS-friendly resumes in minutes with our AI-powered resume builder. Choose from modern templates and download PDF instantly."
                keywords="resume builder, ai resume, cv maker, free resume templates"
            />
            <Navbar />
            <main>
                <Hero />
                <Features />
                <Pricing />
            </main>
            <footer style={{
                textAlign: 'center',
                padding: '40px',
                borderTop: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
                fontSize: '0.875rem'
            }}>
                © {new Date().getFullYear()} ResumeAI. All rights reserved.
            </footer>
        </div>
    );
};

export default LandingPage;

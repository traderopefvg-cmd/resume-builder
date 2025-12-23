import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import styles from './AuthPage.module.css';

import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { useNavigate } from 'react-router-dom';

import { SEO } from '../../components/common/SEO';

export const AuthPage = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isLogin) {
                await signInWithEmailAndPassword(auth, formData.email, formData.password);
            } else {
                await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            }
            navigate('/dashboard');
        } catch (error) {
            console.error(error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <SEO
                title={isLogin ? "Login" : "Sign Up"}
                description={isLogin ? "Log in to your Resume Builder account." : "Create a new account to start building your resume."}
            />
            <Card className={styles.authCard} padding="xl">
                <h1 className={styles.title}>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                <p className={styles.subtitle}>
                    {isLogin ? 'Log in to access your resumes' : 'Start building your professional resume'}
                </p>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <Input
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />

                    <Button
                        className={styles.submitBtn}
                        type="submit"
                        isLoading={loading}
                    >
                        {isLogin ? 'Log In' : 'Sign Up'}
                    </Button>
                </form>

                <div className={styles.footer}>
                    <p>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            className={styles.linkBtn}
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? 'Sign up' : 'Log in'}
                        </button>
                    </p>
                </div>
            </Card>
        </div>
    );
};

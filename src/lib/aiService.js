export const aiService = {
    // Real AI function to rewrite text using Gemini API
    rewriteText: async (text) => {
        if (!text || text.trim().length === 0) {
            return text;
        }

        try {
            const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

            // If no API key is set, use mock immediately
            if (!API_KEY || API_KEY === 'AIzaSyBPgQmDqPGiciWmFQ1rrsGAo0SiDlEGUE4') {
                return await aiService.mockRewrite(text);
            }

            const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${API_KEY}`;

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `Rewrite the following professional summary or job description to make it more impactful, professional, and ATS-friendly. Use strong action verbs and quantify achievements where possible. Keep it concise and focused:\n\n"${text}"\n\nProvide only the rewritten text without any explanations or additional commentary.`
                        }]
                    }]
                })
            });

            if (!response.ok) {
                throw new Error('AI service unavailable');
            }

            const data = await response.json();
            const rewrittenText = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (rewrittenText) {
                return rewrittenText.trim().replace(/^"|"$/g, '');
            }

            return await aiService.mockRewrite(text);
        } catch (error) {
            console.warn('AI API failed, using fallback:', error);
            // Fallback to mock generation if API fails
            return await aiService.mockRewrite(text);
        }
    },

    // Mock Rewrite Fallback
    mockRewrite: async (text) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Heuristic based enhancements
                if (text.length < 50) {
                    resolve("Dedicated professional with a proven track record of delivering results. Highly motivated and eager to contribute strong organizational and technical skills to a dynamic team.");
                } else {
                    // Simple enhancements for longer text if real AI fails
                    const improved = text
                        .replace(/I did/g, "Orchestrated")
                        .replace(/worked on/g, "Spearheaded")
                        .replace(/helped/g, "Facilitated")
                        .replace(/made/g, "Developed")
                        .replace(/good/g, "exceptional")
                        .replace(/fast/g, "rapid");
                    resolve(improved);
                }
            }, 1000);
        });
    },

    // Mock function to generate bullet points
    generatePoints: async (role, company) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    `Spearheaded the development of key features for ${role} at ${company}.`,
                    'Optimized performance by 30% through code refactoring.',
                    'Collaborated with cross-functional teams to deliver projects on time.',
                ]);
            }, 1500);
        });
    },

    // Mock function to generate full resume from sparse details
    generateFullResume: async (details) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    personalInfo: {
                        fullName: 'AI Generated Name',
                        email: 'ai.candidate@example.com',
                        phone: '+1 (555) 000-0000',
                        title: details.targetRole,
                        address: '123 Innovation Drive',
                        city: 'Tech Valley',
                        state: 'CA',
                        country: 'USA',
                        linkedin: 'linkedin.com/in/aicandidate',
                        website: 'aicandidate.me'
                    },
                    summary: `Results-driven ${details.targetRole} with expertise in high-impact projects. ${details.details || 'Dedicated professional with a focus on excellence.'}`,
                    experience: [
                        {
                            id: 'exp1',
                            company: 'Global Innovations',
                            position: details.targetRole,
                            duration: '2021 - Present',
                            city: 'Remote',
                            description: 'Leading digital transformation initiatives and optimizing system architecture.'
                        },
                        {
                            id: 'exp2',
                            company: 'StartUp Hub',
                            position: `Junior ${details.targetRole}`,
                            duration: '2019 - 2021',
                            city: 'San Francisco',
                            description: 'Developed core features for high-traffic web applications using modern stacks.'
                        }
                    ],
                    education: [
                        {
                            id: 'edu1',
                            school: 'Tech Institute of Technology',
                            degree: 'BS in Computer Science',
                            duration: '2015 - 2019',
                            city: 'Austin, TX'
                        }
                    ],
                    skills: ['Strategic Planning', 'Problem Solving', 'Team Leadership', 'Technical Architecture'],
                    tools: ['React', 'Node.js', 'Cloud Services', 'Docker'],
                    languages: [{ name: 'English', level: 'Native' }],
                    certifications: [{ name: 'Certified Professional', issuer: 'Industry Leader', date: '2022' }]
                });
            }, 3000);
        });
    }
};

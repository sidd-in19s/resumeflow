import { useState, createContext, useContext } from 'react';

const ResumeContext = createContext();

const initialResumeData = {
    personalInfo: {
        fullName: 'Siddhant Thorve',
        jobTitle: 'Software Engineer',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        address: 'New York, NY',
        photoUrl: '/default-avatar.png',
    },
    summary: 'Passionate software engineer with 5+ years of experience in building scalable web applications. Expert in React, Node.js, and cloud architecture.',
    education: [
        {
            id: 1,
            school: 'University of Technology',
            degree: 'Bachelor of Science in Computer Science',
            year: '2023 - 2026',
        },
    ],
    experience: [
        {
            id: 1,
            company: 'Tech Solutions Inc.',
            position: 'Senior Developer',
            year: '2020 - Present',
            description: 'Leading a team of 5 developers to build next-gen SaaS products.',
        },
    ],
    skills: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'TypeScript', 'GraphQL'],
    selectedTemplate: 1,
};

export const ResumeProvider = ({ children }) => {
    const [resumeData, setResumeData] = useState(initialResumeData);

    const updatePersonalInfo = (field, value) => {
        setResumeData((prev) => ({
            ...prev,
            personalInfo: {
                ...prev.personalInfo,
                [field]: value,
            },
        }));
    };

    const updateSummary = (value) => {
        setResumeData((prev) => ({ ...prev, summary: value }));
    };

    const addEducation = () => {
        setResumeData((prev) => ({
            ...prev,
            education: [
                ...prev.education,
                { id: Date.now(), school: '', degree: '', year: '' },
            ],
        }));
    };

    const updateEducation = (id, field, value) => {
        setResumeData((prev) => ({
            ...prev,
            education: prev.education.map((edu) =>
                edu.id === id ? { ...edu, [field]: value } : edu
            ),
        }));
    };

    const removeEducation = (id) => {
        setResumeData((prev) => ({
            ...prev,
            education: prev.education.filter((edu) => edu.id !== id),
        }));
    };

    const addExperience = () => {
        setResumeData((prev) => ({
            ...prev,
            experience: [
                ...prev.experience,
                { id: Date.now(), company: '', position: '', year: '', description: '' },
            ],
        }));
    };

    const updateExperience = (id, field, value) => {
        setResumeData((prev) => ({
            ...prev,
            experience: prev.experience.map((exp) =>
                exp.id === id ? { ...exp, [field]: value } : exp
            ),
        }));
    };

    const removeExperience = (id) => {
        setResumeData((prev) => ({
            ...prev,
            experience: prev.experience.filter((exp) => exp.id !== id),
        }));
    };

    const updateSkills = (value) => {
        const skillsArray = value.split(',').map(s => s.trim()).filter(s => s);
        setResumeData((prev) => ({ ...prev, skills: skillsArray }));
    };

    const setTemplate = (id) => {
        setResumeData((prev) => ({ ...prev, selectedTemplate: id }));
    };

    const handlePhotoUpload = (file) => {
        if (file) {
            const url = URL.createObjectURL(file);
            setResumeData((prev) => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, photoUrl: url },
            }));
        }
    };

    const value = {
        resumeData,
        updatePersonalInfo,
        updateSummary,
        addEducation,
        updateEducation,
        removeEducation,
        addExperience,
        updateExperience,
        removeExperience,
        updateSkills,
        setTemplate,
        handlePhotoUpload,
    };

    return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
};

export const useResume = () => {
    const context = useContext(ResumeContext);
    if (!context) {
        throw new Error('useResume must be used within a ResumeProvider');
    }
    return context;
};

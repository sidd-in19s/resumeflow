import React, { useState } from 'react';
import { useResume } from '../../hooks/useResume';
import { ChevronDown, ChevronUp, Plus, Trash2, Upload } from 'lucide-react';

const Section = ({ title, isOpen, onToggle, children }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-4 overflow-hidden transition-colors duration-300">
        <button
            onClick={onToggle}
            className="w-full px-6 py-4 flex justify-between items-center bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left"
        >
            <span className="font-semibold text-gray-700 dark:text-gray-200">{title}</span>
            {isOpen ? <ChevronUp size={20} className="text-gray-500" /> : <ChevronDown size={20} className="text-gray-500" />}
        </button>
        {isOpen && <div className="p-6">{children}</div>}
    </div>
);

const FormEditor = () => {
    const {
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
    } = useResume();

    const [openSection, setOpenSection] = useState('personal');

    const toggleSection = (section) => setOpenSection(openSection === section ? null : section);

    return (
        <div className="p-6 max-w-2xl mx-auto pb-20 dark:text-gray-100">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Resume Editor</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8">Fill in your details and choose a template.</p>

            {/* Template Selection */}
            <Section title="Select Template" isOpen={openSection === 'templates'} onToggle={() => toggleSection('templates')}>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
                        <button
                            key={id}
                            onClick={() => setTemplate(id)}
                            className={`aspect-[3/4] rounded border-2 flex flex-col items-center justify-center gap-2 transition-all
                        ${resumeData.selectedTemplate === id
                                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 ring-2 ring-blue-200 dark:ring-blue-800'
                                    : 'border-gray-200 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-500 dark:text-gray-400'}
                    `}
                        >
                            <span className="text-lg font-bold">{id}</span>
                            <span className="text-[10px] uppercase tracking-wider">{id <= 3 ? 'Designed' : 'Draft'}</span>
                        </button>
                    ))}
                </div>
            </Section>

            {/* Personal Info */}
            <Section title="Personal Information" isOpen={openSection === 'personal'} onToggle={() => toggleSection('personal')}>
                <div className="grid gap-4">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center overflow-hidden border border-gray-300 dark:border-gray-600 relative group">
                            {resumeData.personalInfo.photoUrl ? (
                                <img src={resumeData.personalInfo.photoUrl} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <Upload size={24} className="text-gray-400" />
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handlePhotoUpload(e.target.files[0])}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Profile Photo</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Click to upload</p>
                        </div>
                    </div>
                    <Input label="Full Name" value={resumeData.personalInfo.fullName} onChange={(val) => updatePersonalInfo('fullName', val)} />
                    <Input label="Job Title" value={resumeData.personalInfo.jobTitle} onChange={(val) => updatePersonalInfo('jobTitle', val)} />
                    <Input label="Email" value={resumeData.personalInfo.email} onChange={(val) => updatePersonalInfo('email', val)} />
                    <Input label="Phone" value={resumeData.personalInfo.phone} onChange={(val) => updatePersonalInfo('phone', val)} />
                    <Input label="Address" value={resumeData.personalInfo.address} onChange={(val) => updatePersonalInfo('address', val)} />
                </div>
            </Section>

            {/* Summary */}
            <Section title="Professional Summary" isOpen={openSection === 'summary'} onToggle={() => toggleSection('summary')}>
                <textarea
                    value={resumeData.summary}
                    onChange={(e) => updateSummary(e.target.value)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white rounded focus:ring-2 focus:ring-blue-500 min-h-[120px] text-sm"
                    placeholder="Write a brief professional summary..."
                />
            </Section>

            {/* Experience */}
            <Section title="Experience" isOpen={openSection === 'experience'} onToggle={() => toggleSection('experience')}>
                <div className="space-y-6">
                    {resumeData.experience.map((exp) => (
                        <div key={exp.id} className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded border border-gray-200 dark:border-gray-700 relative group">
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="absolute top-2 right-2 text-red-400 hover:text-red-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="grid gap-3">
                                <Input label="Company" value={exp.company} onChange={(val) => updateExperience(exp.id, 'company', val)} />
                                <Input label="Position" value={exp.position} onChange={(val) => updateExperience(exp.id, 'position', val)} />
                                <Input label="Period (Year)" value={exp.year} onChange={(val) => updateExperience(exp.id, 'year', val)} />
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Description</label>
                                    <textarea
                                        value={exp.description}
                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                        className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white rounded text-sm focus:ring-1 focus:ring-blue-500"
                                        rows={3}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addExperience}
                        className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded text-gray-500 dark:text-gray-400 hover:text-blue-600 hover:border-blue-400 transition-colors"
                    >
                        <Plus size={18} /> Add Experience
                    </button>
                </div>
            </Section>

            {/* Education */}
            <Section title="Education" isOpen={openSection === 'education'} onToggle={() => toggleSection('education')}>
                <div className="space-y-6">
                    {resumeData.education.map((edu) => (
                        <div key={edu.id} className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded border border-gray-200 dark:border-gray-700 relative group">
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="absolute top-2 right-2 text-red-400 hover:text-red-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="grid gap-3">
                                <Input label="School / University" value={edu.school} onChange={(val) => updateEducation(edu.id, 'school', val)} />
                                <Input label="Degree / Major" value={edu.degree} onChange={(val) => updateEducation(edu.id, 'degree', val)} />
                                <Input label="Year" value={edu.year} onChange={(val) => updateEducation(edu.id, 'year', val)} />
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addEducation}
                        className="w-full py-2 flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded text-gray-500 dark:text-gray-400 hover:text-blue-600 hover:border-blue-400 transition-colors"
                    >
                        <Plus size={18} /> Add Education
                    </button>
                </div>
            </Section>

            {/* Skills */}
            <Section title="Skills" isOpen={openSection === 'skills'} onToggle={() => toggleSection('skills')}>
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Skills (Comma separated)</label>
                    <textarea
                        value={resumeData.skills.join(', ')}
                        onChange={(e) => updateSkills(e.target.value)}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white rounded focus:ring-2 focus:ring-blue-500 min-h-[80px] text-sm"
                        placeholder="React, JavaScript, Node.js..."
                    />
                </div>
            </Section>

            <div className="mt-8 text-center text-xs text-gray-400">
                <p>Changes are auto-saved to session.</p>
            </div>
        </div>
    );
};

const Input = ({ label, value, onChange, placeholder }) => (
    <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">{label}</label>
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder={placeholder}
        />
    </div>
);

export default FormEditor;

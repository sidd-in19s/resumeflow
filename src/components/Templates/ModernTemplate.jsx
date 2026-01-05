import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const ModernTemplate = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="flex w-full h-full bg-white text-gray-800">
            {/* Sidebar */}
            <div className="w-1/3 bg-slate-900 text-white p-6 flex flex-col gap-6">
                <div className="flex flex-col items-center gap-4">
                    {personalInfo.photoUrl && (
                        <img
                            src={personalInfo.photoUrl}
                            alt="Profile"
                            className="w-32 h-32 rounded-full object-cover border-4 border-slate-700"
                        />
                    )}
                    <h2 className="text-xl font-bold uppercase tracking-wider text-center border-b border-slate-700 pb-2 w-full">Contact</h2>
                    <div className="text-sm space-y-3 w-full">
                        <div className="flex items-center gap-2">
                            <Mail size={16} /> <span className="break-all">{personalInfo.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone size={16} /> <span>{personalInfo.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin size={16} /> <span>{personalInfo.address}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold uppercase tracking-wider border-b border-slate-700 pb-2 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, index) => (
                            <span key={index} className="px-2 py-1 bg-slate-800 text-xs rounded text-gray-300">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold uppercase tracking-wider border-b border-slate-700 pb-2 mb-4">Education</h2>
                    <div className="flex flex-col gap-4">
                        {education.map((edu) => (
                            <div key={edu.id}>
                                <h3 className="font-semibold text-sm">{edu.school}</h3>
                                <p className="text-xs text-gray-400">{edu.degree}</p>
                                <p className="text-xs text-slate-500 italic">{edu.year}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="w-2/3 p-8 flex flex-col gap-6">
                <header className="border-b-2 border-slate-900 pb-6">
                    <h1 className="text-4xl font-extrabold text-slate-900 uppercase tracking-tight">{personalInfo.fullName}</h1>
                    <p className="text-xl text-slate-500 tracking-widest mt-2 uppercase">{personalInfo.jobTitle || 'Professional Title'}</p>
                </header>

                <section>
                    <h3 className="text-lg font-bold uppercase tracking-wider text-slate-900 border-b border-gray-200 pb-1 mb-4">Profile</h3>
                    <p className="text-sm leading-relaxed text-gray-600">{summary}</p>
                </section>

                <section>
                    <h3 className="text-lg font-bold uppercase tracking-wider text-slate-900 border-b border-gray-200 pb-1 mb-4">Experience</h3>
                    <div className="flex flex-col gap-6">
                        {experience.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-lg text-slate-800">{exp.position}</h4>
                                    <span className="text-sm text-slate-500 font-medium">{exp.year}</span>
                                </div>
                                <h5 className="text-slate-600 font-semibold text-sm mb-2">{exp.company}</h5>
                                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ModernTemplate;

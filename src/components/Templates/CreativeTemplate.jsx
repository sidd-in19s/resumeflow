import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const CreativeTemplate = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-gray-800 font-sans">

            {/* Header Banner */}
            <div className="bg-teal-600 text-white p-8 flex items-center gap-6">
                {personalInfo.photoUrl && (
                    <div className="w-32 h-32 bg-white p-1 shadow-lg -mb-16 z-10 rotate-3">
                        <img src={personalInfo.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                )}
                <div className="flex-1">
                    <h1 className="text-4xl font-extrabold tracking-tighter">{personalInfo.fullName}</h1>
                    <p className="text-teal-100 text-xl font-light">{personalInfo.jobTitle || 'Creative Professional'}</p>
                </div>
            </div>

            <div className="p-8 pt-12 flex gap-8">
                {/* Main Column */}
                <div className="w-2/3 space-y-8">
                    <section>
                        <h3 className="text-2xl font-bold text-teal-600 mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 bg-teal-600 rounded-full"></span> Profile
                        </h3>
                        <p className="text-gray-600 leading-relaxed bg-teal-50 p-4 rounded-lg border-l-4 border-teal-500">
                            {summary}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-2xl font-bold text-teal-600 mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-teal-600 rounded-full"></span> Experience
                        </h3>
                        <div className="relative border-l-2 border-teal-100 ml-3 space-y-8 pl-8">
                            {experience.map((exp) => (
                                <div key={exp.id} className="relative">
                                    <span className="absolute -left-[39px] top-1 w-5 h-5 bg-teal-500 rounded-full border-4 border-white"></span>
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                                        <h4 className="font-bold text-lg">{exp.position}</h4>
                                        <span className="text-xs font-bold text-teal-500 bg-teal-50 px-2 py-1 rounded-full uppercase">{exp.year}</span>
                                    </div>
                                    <h5 className="text-teal-700 font-medium mb-2">{exp.company}</h5>
                                    <p className="text-sm text-gray-600">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-2xl font-bold text-teal-600 mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-teal-600 rounded-full"></span> Education
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="bg-gray-50 p-4 rounded hover:bg-teal-50 transition-colors">
                                    <h4 className="font-bold">{edu.school}</h4>
                                    <p className="text-sm text-gray-600">{edu.degree}</p>
                                    <p className="text-xs text-teal-500 font-semibold mt-1">{edu.year}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar Column */}
                <div className="w-1/3 flex flex-col gap-8 pt-4">
                    <div className="bg-slate-900 text-white p-5 rounded-xl shadow-xl">
                        <h3 className="font-bold text-teal-400 mb-4 uppercase text-xs tracking-widest">Contact Info</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <Mail className="text-teal-400 shrink-0" size={16} />
                                <span className="break-all">{personalInfo.email}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="text-teal-400 shrink-0" size={16} />
                                <span>{personalInfo.phone}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="text-teal-400 shrink-0" size={16} />
                                <span>{personalInfo.address}</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-4">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-white border border-teal-200 text-teal-700 text-sm rounded shadow-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreativeTemplate;

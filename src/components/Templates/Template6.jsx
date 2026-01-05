import React from 'react';

const Template6 = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-gray-900 p-10 font-sans">
            <header className="mb-12">
                <h1 className="text-5xl font-thin tracking-tight text-gray-800 mb-4">{personalInfo.fullName}</h1>
                <div className="flex gap-6 text-sm text-gray-500 uppercase tracking-widest">
                    <span>{personalInfo.email}</span>
                    <span>{personalInfo.phone}</span>
                </div>
                <div className="text-sm text-gray-400 mt-1 uppercase tracking-widest">{personalInfo.address}</div>
            </header>

            <div className="flex gap-12">
                <div className="w-1/4 space-y-10">
                    <section>
                        <h6 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-t-2 border-gray-100 pt-2">Education</h6>
                        <div className="flex flex-col gap-6">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="font-bold text-sm">{edu.school}</div>
                                    <div className="text-xs text-gray-500 mb-1">{edu.year}</div>
                                    <div className="text-xs text-gray-600">{edu.degree}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h6 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-t-2 border-gray-100 pt-2">Skills</h6>
                        <ul className="text-sm text-gray-600 space-y-2">
                            {skills.map((skill, index) => (
                                <li key={index}>{skill}</li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div className="w-3/4 space-y-10">
                    {summary && (
                        <section>
                            <h6 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-t-2 border-gray-100 pt-2">Profile</h6>
                            <p className="text-sm text-gray-700 leading-relaxed font-light">{summary}</p>
                        </section>
                    )}

                    <section>
                        <h6 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-t-2 border-gray-100 pt-2">Experience</h6>
                        <div className="flex flex-col gap-8">
                            {experience.map((exp) => (
                                <div key={exp.id}>
                                    <h4 className="text-lg font-light text-gray-800 mb-1">{exp.position}</h4>
                                    <div className="flex text-xs text-gray-400 uppercase tracking-wider mb-3 gap-2">
                                        <span className="font-semibold text-gray-500">{exp.company}</span>
                                        <span>|</span>
                                        <span>{exp.year}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed font-light">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Template6;

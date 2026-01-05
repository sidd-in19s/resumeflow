import React from 'react';

const Template7 = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-gray-900 p-8 font-sans text-sm">
            <header className="border-b-4 border-gray-300 pb-4 mb-4 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-black uppercase text-gray-800">{personalInfo.fullName}</h1>
                    <p className="text-lg font-medium text-gray-500">{personalInfo.jobTitle}</p>
                </div>
                <div className="text-right text-xs text-gray-600 space-y-1">
                    <p>{personalInfo.email}</p>
                    <p>{personalInfo.phone}</p>
                    <p>{personalInfo.address}</p>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-8">
                <div className="space-y-6">
                    <section>
                        <h3 className="font-bold text-gray-800 border-b border-gray-300 mb-2 uppercase tracking-tight">Summary</h3>
                        <p className="text-gray-600 text-justify leading-snug">{summary}</p>
                    </section>

                    <section>
                        <h3 className="font-bold text-gray-800 border-b border-gray-300 mb-2 uppercase tracking-tight">Experience</h3>
                        <div className="space-y-4">
                            {experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between font-bold text-gray-700">
                                        <span>{exp.company}</span>
                                        <span className="text-xs pt-1">{exp.year}</span>
                                    </div>
                                    <div className="text-xs font-semibold text-gray-500 mb-1">{exp.position}</div>
                                    <p className="text-xs text-gray-600 leading-snug">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    <section>
                        <h3 className="font-bold text-gray-800 border-b border-gray-300 mb-2 uppercase tracking-tight">Education</h3>
                        <div className="space-y-3">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="font-bold text-gray-700">{edu.school}</div>
                                    <div className="text-xs">{edu.degree}</div>
                                    <div className="text-xs text-gray-500">{edu.year}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="font-bold text-gray-800 border-b border-gray-300 mb-2 uppercase tracking-tight">Skills</h3>
                        <div className="flex flex-wrap gap-1">
                            {skills.map((skill, index) => (
                                <span key={index} className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-700 border border-gray-200">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Template7;

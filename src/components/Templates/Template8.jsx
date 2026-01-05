import React from 'react';

const Template8 = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-gray-800 font-sans flex flex-col">
            <div className="bg-gray-900 text-white p-10 flex flex-col items-center text-center">
                {personalInfo.photoUrl && (
                    <img src={personalInfo.photoUrl} alt="Me" className="w-24 h-24 rounded-full border-4 border-yellow-500 mb-4 object-cover" />
                )}
                <h1 className="text-4xl font-bold uppercase tracking-wider">{personalInfo.fullName}</h1>
                <p className="text-yellow-500 text-lg mt-2 font-medium tracking-widest uppercase">{personalInfo.jobTitle}</p>
                <div className="flex gap-4 mt-6 text-sm text-gray-400">
                    <span>{personalInfo.email}</span>
                    <span>|</span>
                    <span>{personalInfo.phone}</span>
                    <span>|</span>
                    <span>{personalInfo.address}</span>
                </div>
            </div>

            <div className="flex-1 p-10 flex gap-8">
                <div className="w-2/5 border-r border-gray-200 pr-8 space-y-8">
                    <section>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 border-l-4 border-yellow-500 pl-3">Education</h3>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <h4 className="font-bold">{edu.school}</h4>
                                    <p className="text-sm text-gray-600">{edu.degree}</p>
                                    <p className="text-xs text-yellow-600 font-semibold mt-1">{edu.year}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 border-l-4 border-yellow-500 pl-3">Skills</h3>
                        <ul className="grid grid-cols-2 gap-2 text-sm">
                            {skills.map((skill, index) => (
                                <li key={index} className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div className="w-3/5 space-y-8">
                    <section>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 border-l-4 border-yellow-500 pl-3">About Me</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{summary}</p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 border-l-4 border-yellow-500 pl-3">Experience</h3>
                        <div className="space-y-6">
                            {experience.map((exp) => (
                                <div key={exp.id} className="relative pl-6 border-l-2 border-gray-100 pb-4 last:border-0 last:pb-0">
                                    <span className="absolute -left-[5px] top-2 w-2 h-2 bg-yellow-500 rounded-full"></span>
                                    <h4 className="text-lg font-bold text-gray-800">{exp.position}</h4>
                                    <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
                                        <span className="font-semibold">{exp.company}</span>
                                        <span>{exp.year}</span>
                                    </div>
                                    <p className="text-sm text-gray-600">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Template8;

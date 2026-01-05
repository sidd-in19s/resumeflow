import React from 'react';

const Template4 = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-gray-800 p-8 font-sans">
            <header className="flex border-b-4 border-gray-800 pb-8 mb-8">
                {personalInfo.photoUrl && (
                    <div className="w-40 h-40 mr-8 shrink-0">
                        <img
                            src={personalInfo.photoUrl}
                            alt="Profile"
                            className="w-full h-full object-cover shadow-lg rounded-sm"
                        />
                    </div>
                )}
                <div className="flex flex-col justify-between py-2">
                    <div>
                        <h1 className="text-4xl font-bold uppercase text-gray-900">{personalInfo.fullName}</h1>
                        <p className="text-xl text-gray-600 mt-2 font-light">{personalInfo.jobTitle}</p>
                    </div>
                    <div className="text-sm text-gray-500 flex flex-wrap gap-x-6 gap-y-1 mt-4">
                        <span>{personalInfo.email}</span>
                        <span>{personalInfo.phone}</span>
                        <span>{personalInfo.address}</span>
                    </div>
                </div>
            </header>

            <div className="flex gap-10">
                <main className="w-2/3 flex flex-col gap-8">
                    <section>
                        <h3 className="text-lg font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-4 text-gray-800">Profile</h3>
                        <p className="text-gray-700 leading-relaxed text-sm text-justify">
                            {summary}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-4 text-gray-800">Experience</h3>
                        <div className="flex flex-col gap-6">
                            {experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-gray-900 text-lg">{exp.position}</h4>
                                        <span className="text-sm font-semibold text-gray-500">{exp.year}</span>
                                    </div>
                                    <h5 className="text-gray-700 italic mb-2">{exp.company}</h5>
                                    <ul className="list-disc list-outside ml-4 text-sm text-gray-600 space-y-1">
                                        {exp.description.split('\n').map((line, i) => (
                                            <li key={i}>{line.replace(/^-\s*/, '')}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <aside className="w-1/3 flex flex-col gap-8">
                    <section>
                        <h3 className="text-lg font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-4 text-gray-800">Skills</h3>
                        <div className="flex flex-col gap-2">
                            {skills.map((skill, index) => (
                                <div key={index} className="flex flex-col">
                                    <span className="text-sm font-semibold text-gray-700">{skill}</span>
                                    <div className="w-full h-1 bg-gray-200 mt-1">
                                        <div className="h-full bg-gray-800" style={{ width: `${Math.random() * 40 + 60}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold uppercase tracking-wider border-b border-gray-300 pb-2 mb-4 text-gray-800">Education</h3>
                        <div className="flex flex-col gap-4">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <h4 className="font-bold text-gray-900">{edu.school}</h4>
                                    <p className="text-sm text-gray-600">{edu.degree}</p>
                                    <p className="text-xs text-gray-500 mt-1">{edu.year}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
};

export default Template4;

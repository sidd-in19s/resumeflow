import React from 'react';

const Template5 = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-black p-12 font-serif leading-tight">
            <header className="text-center mb-6">
                <h1 className="text-2xl font-bold uppercase mb-2">{personalInfo.fullName}</h1>
                <div className="text-sm">
                    {personalInfo.address} • {personalInfo.phone} • {personalInfo.email}
                </div>
            </header>

            {summary && (
                <section className="mb-4">
                    <h3 className="font-bold border-b border-black mb-2 text-sm uppercase">Summary</h3>
                    <p className="text-sm text-justify">{summary}</p>
                </section>
            )}

            <section className="mb-4">
                <h3 className="font-bold border-b border-black mb-3 text-sm uppercase">Education</h3>
                <div className="flex flex-col gap-3">
                    {education.map((edu) => (
                        <div key={edu.id} className="flex justify-between items-start">
                            <div className="max-w-[80%]">
                                <div className="font-bold text-sm">{edu.school}</div>
                                <div className="text-sm italic">{edu.degree}</div>
                            </div>
                            <div className="text-sm text-right shrink-0">{edu.year}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-4">
                <h3 className="font-bold border-b border-black mb-3 text-sm uppercase">Experience</h3>
                <div className="flex flex-col gap-4">
                    {experience.map((exp) => (
                        <div key={exp.id}>
                            <div className="flex justify-between items-baseline mb-1">
                                <div className="font-bold text-sm">{exp.company}</div>
                                <div className="text-sm text-right">{exp.year}</div>
                            </div>
                            <div className="italic text-sm mb-1">{exp.position}</div>
                            <ul className="list-disc list-outside ml-4 text-sm space-y-1">
                                {exp.description.split('\n').map((line, i) => (
                                    <li key={i}>{line}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h3 className="font-bold border-b border-black mb-2 text-sm uppercase">Skills</h3>
                <p className="text-sm">{skills.join(', ')}</p>
            </section>
        </div>
    );
};

export default Template5;

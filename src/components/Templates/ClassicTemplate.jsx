import React from 'react';

const ClassicTemplate = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-gray-900 p-12 font-serif">
            {/* Header */}
            <div className="text-center border-b-2 border-gray-900 pb-6 mb-8">
                <h1 className="text-3xl font-bold uppercase tracking-widest">{personalInfo.fullName}</h1>
                <div className="mt-3 flex justify-center gap-4 text-sm italic text-gray-700">
                    <span>{personalInfo.email}</span>
                    <span>&bull;</span>
                    <span>{personalInfo.phone}</span>
                    <span>&bull;</span>
                    <span>{personalInfo.address}</span>
                </div>
            </div>

            {/* Summary */}
            <div className="mb-6">
                <h3 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 text-gray-800">Professional Summary</h3>
                <p className="text-sm text-justify leading-relaxed">{summary}</p>
            </div>

            {/* Experience */}
            <div className="mb-6">
                <h3 className="text-lg font-bold uppercase border-b border-gray-400 mb-4 text-gray-800">Experience</h3>
                <div className="space-y-5">
                    {experience.map((exp) => (
                        <div key={exp.id}>
                            <div className="flex justify-between font-bold text-md">
                                <span>{exp.company}</span>
                                <span>{exp.year}</span>
                            </div>
                            <div className="italic text-sm mb-2">{exp.position}</div>
                            <p className="text-sm text-gray-700 leading-snug whitespace-pre-wrap">{exp.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Education */}
            <div className="mb-6">
                <h3 className="text-lg font-bold uppercase border-b border-gray-400 mb-4 text-gray-800">Education</h3>
                <div className="space-y-3">
                    {education.map((edu) => (
                        <div key={edu.id} className="flex justify-between items-start">
                            <div>
                                <div className="font-bold text-md">{edu.school}</div>
                                <div className="text-sm italic">{edu.degree}</div>
                            </div>
                            <div className="text-sm font-semibold">{edu.year}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Skills */}
            <div>
                <h3 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 text-gray-800">Skills</h3>
                <p className="text-sm leading-relaxed">
                    {skills.join(' • ')}
                </p>
            </div>
        </div>
    );
};

export default ClassicTemplate;

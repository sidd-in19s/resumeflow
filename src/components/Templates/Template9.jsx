import React from 'react';

const Template9 = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-slate-50 text-slate-800 font-sans p-6">
            <div className="bg-white rounded-xl shadow-lg h-full overflow-hidden flex">
                {/* Sidebar */}
                <div className="w-1/3 bg-indigo-900 text-indigo-50 p-6 flex flex-col gap-6">
                    <div className="text-center">
                        {personalInfo.photoUrl && (
                            <div className="w-28 h-28 mx-auto bg-indigo-800 rounded-full p-1 mb-4">
                                <img src={personalInfo.photoUrl} alt="Me" className="w-full h-full rounded-full object-cover" />
                            </div>
                        )}
                        <h3 className="text-lg font-bold border-b border-indigo-700 pb-2 mb-2">Contact</h3>
                        <div className="text-xs space-y-2 text-indigo-200 text-left px-2">
                            <p>{personalInfo.email}</p>
                            <p>{personalInfo.phone}</p>
                            <p>{personalInfo.address}</p>
                        </div>
                    </div>

                    <div className="flex-1">
                        <h3 className="text-lg font-bold border-b border-indigo-700 pb-2 mb-4">Education</h3>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="bg-indigo-800/50 p-3 rounded-lg">
                                    <h4 className="font-bold text-sm text-white">{edu.school}</h4>
                                    <p className="text-xs text-indigo-200">{edu.degree}</p>
                                    <p className="text-[10px] text-indigo-300 mt-1">{edu.year}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold border-b border-indigo-700 pb-2 mb-4">Expertise</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                <span key={index} className="px-2 py-1 bg-indigo-700 rounded text-xs text-white">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="w-2/3 p-8 flex flex-col gap-8">
                    <header>
                        <h1 className="text-4xl font-extrabold text-indigo-900">{personalInfo.fullName}</h1>
                        <p className="text-xl text-indigo-500 font-medium">{personalInfo.jobTitle}</p>
                    </header>

                    <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
                        <p className="text-sm text-indigo-900 font-medium italic">"{summary}"</p>
                    </div>

                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
                            <div className="w-8 h-1 bg-indigo-500 rounded-full"></div> Experience
                        </h3>
                        <div className="space-y-8">
                            {experience.map((exp) => (
                                <div key={exp.id} className="relative">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-100 rounded-full -ml-3"></div>
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="text-lg font-bold text-slate-800">{exp.position}</h4>
                                        <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-1 rounded">{exp.year}</span>
                                    </div>
                                    <h5 className="text-indigo-500 font-semibold text-sm mb-2">{exp.company}</h5>
                                    <p className="text-sm text-slate-600 leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Template9;

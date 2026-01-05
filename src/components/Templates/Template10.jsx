import React from 'react';

const Template10 = ({ data }) => {
    const { personalInfo, summary, education, experience, skills } = data;

    return (
        <div className="w-full h-full bg-white text-gray-800 font-sans grid grid-cols-12 h-full">
            {/* Left Stripe */}
            <div className="col-span-1 bg-rose-500 h-full"></div>

            <div className="col-span-11 p-10 flex flex-col h-full">
                <header className="flex justify-between items-end border-b-4 border-gray-900 pb-6 mb-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-6xl font-black text-gray-900 tracking-tighter -ml-16 bg-white px-4 py-2 w-max shadow-xl">
                            {personalInfo.fullName.split(' ')[0]}
                        </h1>
                        <h1 className="text-4xl font-light text-gray-600 tracking-widest pl-2">
                            {personalInfo.fullName.split(' ').slice(1).join(' ')}
                        </h1>
                    </div>
                    <div className="text-right">
                        <p className="text-xl font-bold text-rose-500">{personalInfo.jobTitle}</p>
                    </div>
                </header>

                <div className="flex gap-10 h-full">
                    <div className="w-2/3 flex flex-col gap-10">
                        <section>
                            <h3 className="text-2xl font-black text-gray-900 mb-4 bg-rose-100 inline-block px-2 transform -skew-x-12">EXPERIENCE</h3>
                            <div className="space-y-8">
                                {experience.map((exp) => (
                                    <div key={exp.id}>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h4 className="text-xl font-bold text-gray-800">{exp.company}</h4>
                                            <div className="h-px bg-gray-300 flex-1"></div>
                                            <span className="text-sm font-bold text-rose-500">{exp.year}</span>
                                        </div>
                                        <div className="text-md font-semibold text-gray-600 mb-2">{exp.position}</div>
                                        <p className="text-sm text-gray-500 leading-relaxed font-medium">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3 className="text-2xl font-black text-gray-900 mb-4 bg-rose-100 inline-block px-2 transform -skew-x-12">ABOUT</h3>
                            <p className="text-gray-700 text-lg font-light leading-relaxed">
                                {summary}
                            </p>
                        </section>
                    </div>

                    <div className="w-1/3 flex flex-col gap-10">
                        <div className="text-right text-sm space-y-2 text-gray-500 font-medium">
                            <p className="flex justify-end gap-2 items-center"><span className="w-2 h-2 bg-rose-500 rounded-full"></span> {personalInfo.email}</p>
                            <p className="flex justify-end gap-2 items-center"><span className="w-2 h-2 bg-rose-500 rounded-full"></span> {personalInfo.phone}</p>
                            <p className="flex justify-end gap-2 items-center"><span className="w-2 h-2 bg-rose-500 rounded-full"></span> {personalInfo.address}</p>
                        </div>

                        <section className="text-right">
                            <h3 className="text-xl font-black text-gray-900 mb-4 border-b-2 border-rose-500 pb-1 inline-block">EDUCATION</h3>
                            <div className="flex flex-col gap-4">
                                {education.map((edu) => (
                                    <div key={edu.id}>
                                        <h4 className="font-bold text-gray-800">{edu.school}</h4>
                                        <p className="text-xs text-gray-500">{edu.degree}</p>
                                        <p className="text-xs text-rose-500 font-bold">{edu.year}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="text-right">
                            <h3 className="text-xl font-black text-gray-900 mb-4 border-b-2 border-rose-500 pb-1 inline-block">SKILLS</h3>
                            <div className="flex flex-wrap justify-end gap-2">
                                {skills.map((skill, index) => (
                                    <span key={index} className="px-3 py-1 bg-gray-900 text-white text-xs font-bold uppercase tracking-wider">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Template10;

import React from 'react';
import { useResume } from '../../hooks/useResume';
import ModernTemplate from './ModernTemplate';
import ClassicTemplate from './ClassicTemplate';
import CreativeTemplate from './CreativeTemplate';
import Template4 from './Template4';
import Template5 from './Template5';
import Template6 from './Template6';
import Template7 from './Template7';
import Template8 from './Template8';
import Template9 from './Template9';
import Template10 from './Template10';

const TemplateEngine = () => {
    const { resumeData } = useResume();
    const { selectedTemplate } = resumeData;

    const pageStyle = "w-[210mm] min-h-[297mm] bg-white text-gray-900 overflow-hidden relative shadow-lg";

    const renderTemplate = () => {
        switch (selectedTemplate) {
            case 1: return <ModernTemplate data={resumeData} />;
            case 2: return <ClassicTemplate data={resumeData} />;
            case 3: return <CreativeTemplate data={resumeData} />;
            case 4: return <Template4 data={resumeData} />;
            case 5: return <Template5 data={resumeData} />;
            case 6: return <Template6 data={resumeData} />;
            case 7: return <Template7 data={resumeData} />;
            case 8: return <Template8 data={resumeData} />;
            case 9: return <Template9 data={resumeData} />;
            case 10: return <Template10 data={resumeData} />;
            default: return <ModernTemplate data={resumeData} />;
        }
    };

    return (
        <div id="resume-document" className={pageStyle}>
            {renderTemplate()}
        </div>
    );
};

export default TemplateEngine;

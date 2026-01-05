import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import TemplateEngine from '../Templates/TemplateEngine';
import { useResume } from '../../hooks/useResume';

const ResumePreview = () => {
    const componentRef = useRef();
    const { resumeData } = useResume();

    // Fix the useReactToPrint hook - it returns a function directly
    const handlePrint = useReactToPrint({
        contentRef: componentRef,  // Changed from content to contentRef
        documentTitle: `${resumeData.personalInfo.fullName || 'Resume'}`,
    });

    return (
        <div className="flex flex-col gap-4 items-center w-full">
            <div className="w-full flex justify-end gap-2 mb-4 bg-white dark:bg-gray-800 p-2 rounded shadow-sm sticky top-0 z-10 transition-colors">
                <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center mr-auto px-2">
                    ID: {resumeData.selectedTemplate}
                </div>
                <button className="Download-button" onClick={handlePrint}>
                    <svg
                        viewBox="0 0 640 512"
                        width="20"
                        height="16"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fill="white"
                            d="M144 480C64.5 480 0 415.5 0 336c0-62.8 40.2-116.2 96.2-135.9c-.1-2.7-.2-5.4-.2-8.1c0-88.4 71.6-160 160-160c59.3 0 111 32.2 138.7 80.2C409.9 102 428.3 96 448 96c53 0 96 43 96 96c0 12.2-2.3 23.8-6.4 34.6C596 238.4 640 290.1 640 352c0 70.7-57.3 128-128 128H144zm79-167l80 80c9.4 9.4 24.6 9.4 33.9 0l80-80c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-39 39V184c0-13.3-10.7-24-24-24s-24 10.7-24 24V318.1l-39-39c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9z"
                        ></path>
                    </svg>
                    <span>Download</span>
                </button>
            </div>

            <div className="border border-gray-200 dark:border-gray-700 bg-white" ref={componentRef}>
                {/* The Template Engine manages exact dimensions for printing if needed, 
            but usually the A4 sizing is handled by CSS @media print */}
                <TemplateEngine />
            </div>

            <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
        </div>
    );
};

export default ResumePreview;

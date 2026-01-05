import React from 'react';

export const PlaceholderTemplate = ({ id, data }) => {
    return (
        <div className="p-10 flex flex-col items-center justify-center h-[297mm] bg-gray-50 border-8 border-dashed border-gray-200 text-center">
            <h2 className="text-4xl font-bold text-gray-400 mb-4">Template {id}</h2>
            <p className="text-xl text-gray-500 mb-8">This template design works similarly to others but with a different layout structure.</p>

            <div className="bg-white p-6 rounded shadow-sm max-w-md w-full text-left">
                <h3 className="font-bold text-lg border-b pb-2 mb-2">{data.personalInfo.fullName}</h3>
                <p className="text-gray-600">{data.personalInfo.email}</p>
                <p className="mt-4 text-sm text-gray-400 italic">Content will appear here in the final design.</p>
            </div>
        </div>
    );
};

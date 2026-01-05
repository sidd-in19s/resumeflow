import React from 'react';
import SplitScreen from './components/Layout/SplitScreen';
import FormEditor from './components/Editor/FormEditor';
import ResumePreview from './components/Preview/ResumePreview';
import { ResumeProvider } from './hooks/useResume';

function App() {
  return (
    <ResumeProvider>
      <div className="min-h-screen font-sans text-gray-900">
        <SplitScreen
          left={<FormEditor />}
          right={<ResumePreview />}
        />
      </div>
    </ResumeProvider>
  );
}

export default App;

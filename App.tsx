
import React, { useState, useCallback } from 'react';
import { DeviceData } from './types';
import { analyzeDeviceData } from './services/geminiService';
import Header from './components/Header';
import DeviceDataForm from './components/DeviceDataForm';
import AnalysisResult from './components/AnalysisResult';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleAnalyze = useCallback(async (deviceData: DeviceData) => {
    setIsLoading(true);
    setError('');
    setAnalysisResult('');

    try {
      const result = await analyzeDeviceData(deviceData);
      setAnalysisResult(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Analysis failed: ${errorMessage}. Ensure your API key is configured correctly.`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="bg-gray-800 shadow-2xl rounded-lg p-6 md:p-8 border border-gray-700">
            <p className="text-center text-gray-400 mb-6">
              Enter your device's diagnostic information below. The AI will analyze the data for potential issues and provide recommendations.
            </p>
            <DeviceDataForm onSubmit={handleAnalyze} isLoading={isLoading} />
          </div>
          
          {isLoading && <Loader />}
          
          {error && (
            <div className="mt-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {analysisResult && <AnalysisResult result={analysisResult} />}
        </main>
      </div>
      <footer className="w-full max-w-4xl mx-auto text-center py-6 mt-8 text-gray-500 text-sm">
        <p>AI Scanner &copy; 2024. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;

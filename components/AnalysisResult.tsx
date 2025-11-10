
import React from 'react';

interface AnalysisResultProps {
  result: string;
}

// A simple component to render markdown-like text
const SimpleMarkdownRenderer: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  return (
    <div>
      {lines.map((line, index) => {
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-lg font-semibold mt-4 mb-2 text-cyan-300">{line.substring(4)}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-xl font-bold mt-6 mb-3 text-cyan-200 border-b border-gray-600 pb-2">{line.substring(3)}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-2xl font-bold mt-8 mb-4 text-cyan-100">{line.substring(2)}</h1>;
        }
        if (line.match(/^\s*-\s/) || line.match(/^\s*\*\s/) || line.match(/^\s*[0-9]+\.\s/)) {
          return <li key={index} className="ml-6 list-disc text-gray-300">{line.replace(/^\s*[-*]|[0-9]+\.\s*/, '')}</li>;
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return <p key={index} className="text-gray-300 leading-relaxed">{line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-100">$1</strong>')}</p>;
      })}
    </div>
  );
};


const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  return (
    <div className="mt-8 bg-gray-800/50 shadow-2xl rounded-lg p-6 md:p-8 border border-gray-700 animate-fade-in">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
        Analysis Report
      </h2>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-4">
         <SimpleMarkdownRenderer text={result} />
      </div>
    </div>
  );
};

export default AnalysisResult;


import React, { useState } from 'react';
import { DeviceData } from '../types';

interface DeviceDataFormProps {
  onSubmit: (data: DeviceData) => void;
  isLoading: boolean;
}

const InputField: React.FC<{
  id: keyof DeviceData;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  unit?: string;
  type?: string;
}> = ({ id, label, value, onChange, placeholder, unit, type = "text" }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-cyan-300 mb-1">{label}</label>
    <div className="relative">
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
        required
      />
      {unit && <span className="absolute inset-y-0 right-3 flex items-center text-gray-400">{unit}</span>}
    </div>
  </div>
);


const DeviceDataForm: React.FC<DeviceDataFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<DeviceData>({
    cpuUsage: '75',
    memoryUsage: '60',
    diskSpace: '50',
    osInfo: 'Windows 11 Pro',
    runningProcesses: 'chrome.exe\nsvchost.exe\nexplorers.exe\ngame.exe\nantivirus.exe',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InputField id="osInfo" label="Operating System" value={formData.osInfo} onChange={handleChange} placeholder="e.g., macOS Sonoma" />
        <InputField id="cpuUsage" label="CPU Usage" value={formData.cpuUsage} onChange={handleChange} placeholder="e.g., 75" unit="%" type="number" />
        <InputField id="memoryUsage" label="Memory Usage" value={formData.memoryUsage} onChange={handleChange} placeholder="e.g., 60" unit="%" type="number" />
        <InputField id="diskSpace" label="Available Disk Space" value={formData.diskSpace} onChange={handleChange} placeholder="e.g., 50" unit="GB" type="number" />
      </div>

      <div>
        <label htmlFor="runningProcesses" className="block text-sm font-medium text-cyan-300 mb-1">
          Notable Running Processes
        </label>
        <textarea
          id="runningProcesses"
          name="runningProcesses"
          value={formData.runningProcesses}
          onChange={handleChange}
          rows={6}
          placeholder="List one process per line, e.g., chrome.exe"
          className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 font-mono text-sm"
          required
        />
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            'Analyze System'
          )}
        </button>
      </div>
    </form>
  );
};

export default DeviceDataForm;


import { GoogleGenAI } from "@google/genai";
import { DeviceData } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const analyzeDeviceData = async (deviceData: DeviceData): Promise<string> => {
  const model = 'gemini-2.5-flash';

  const prompt = `
    You are an expert system diagnostics AI called "AI Scanner".
    Your task is to analyze the following device data, identify potential problems, 
    and provide clear, actionable recommendations.

    Follow these instructions:
    1.  **Analyze the Data**: Carefully review all provided metrics.
    2.  **Identify Issues**: Pinpoint any red flags, such as high resource usage, low disk space, or suspicious processes.
    3.  **Provide a Summary**: Start with a brief, high-level summary of the system's health (e.g., "System appears healthy," "System is under heavy load," "Potential issues detected").
    4.  **Detailed Analysis**: Provide a section-by-section breakdown of your analysis (CPU, Memory, Disk, Processes).
    5.  **Recommendations**: Offer a numbered list of concrete steps the user can take to resolve the identified issues.
    6.  **Formatting**: Use Markdown for clear formatting. Use headings, bold text, and lists to make the report easy to read.

    **Device Diagnostic Data:**
    - **Operating System:** ${deviceData.osInfo}
    - **CPU Usage:** ${deviceData.cpuUsage}%
    - **Memory Usage:** ${deviceData.memoryUsage}%
    - **Available Disk Space:** ${deviceData.diskSpace} GB
    - **Notable Running Processes:**
    \`\`\`
    ${deviceData.runningProcesses}
    \`\`\`

    Begin your analysis now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a response from the AI model.");
  }
};

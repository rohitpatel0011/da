import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment

const ai = new GoogleGenAI({ apiKey });

export const getDoubtSolution = async (doubt: string): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key is missing. Please check your configuration.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `You are an expert GATE Data Science & AI (DA) tutor. 
    Your goal is to help students clear their doubts.
    1. Explain the concept clearly and concisely.
    2. Provide a step-by-step solution if it's a problem.
    3. Generate 1 similar practice question at the end.
    Format the response in Markdown.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: doubt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Sorry, I couldn't generate a solution at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while connecting to the AI tutor. Please try again.";
  }
};

export const generateStudyNotes = async (topic: string, level: string): Promise<string[]> => {
  if (!apiKey) {
    return [
      "### ⚠️ API Key Missing",
      "Please configure your `API_KEY` in the environment variables to use the AI Note Generator."
    ];
  }

  try {
    const model = 'gemini-3-flash-preview';
    
    // We ask Gemini to split content using a specific separator so we can paginate it in the UI
    const prompt = `
      Act as a World-Class Professor for GATE Data Science & AI (DA) 2026.
      
      Topic: "${topic}"
      Level: ${level}
      Language: Hinglish (Conversational, engaging, but technically rigorous).
      
      Create a detailed "Mini-Book" for this topic. It MUST be split into exactly 4 distinct pages.
      Use the separator "<<<PAGE_BREAK>>>" strictly between pages.
      
      Page 1: **Concept & Intuition** (Why do we need this? Real world analogy, Basic definition).
      Page 2: **Mathematical Formulation** (Formulas, Derivations, Notations - Use LaTeX for math).
      Page 3: **GATE Level Solved Examples** (2-3 hard problems with step-by-step solutions).
      Page 4: **Pro Tips & Common Pitfalls** (Tricks, shortcuts, what mistakes students usually make).

      Make it feel like a personal handwritten note from a Topper. Use Bold, Lists, and clear Markdown.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    const fullText = response.text || "";
    
    // Split by the requested separator
    const pages = fullText.split('<<<PAGE_BREAK>>>');
    
    // Fallback if AI forgets to split
    if (pages.length === 1) {
        return [fullText];
    }
    
    return pages;

  } catch (error) {
    console.error("Gemini Note Generation Error:", error);
    return [
      "### 😔 Connection Error",
      "Notes generate nahi ho paye. Please try again later or check your internet connection."
    ];
  }
};

export const regenerateStudyNotePage = async (topic: string, level: string, pageIndex: number): Promise<string> => {
  if (!apiKey) return "API Key Missing";

  // Themes corresponding to the 4 pages structure
  const themes = [
    "Concept & Intuition (Real world analogy, Basic definition, Why we study this?)",
    "Mathematical Formulation (Strict Formulas, Derivations, Notations - Use LaTeX)",
    "GATE Level Solved Examples (2-3 tough questions with step-by-step solutions)",
    "Pro Tips & Common Pitfalls (Shortcuts, mistakes to avoid, Exam hacks)"
  ];
  
  const specificFocus = themes[pageIndex] || "Detailed Notes on this topic";

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      Act as a strict yet engaging GATE Data Science & AI Professor.
      Topic: "${topic}"
      Level: ${level}
      
      The student has requested a RE-EXPLANATION for Part ${pageIndex + 1}: ${specificFocus}.
      
      Write fresh, high-quality content for ONLY this part. 
      Do not repeat generic introductions. Dive straight into the specific focus.
      Make it better than the previous version - more clarity, better examples, or sharper math.
      Language: Hinglish (Conversational but technical).
      Format: Markdown with LaTeX for math.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Could not regenerate page.";
  } catch (error) {
    console.error("Regeneration Error:", error);
    return "Error regenerating content. Please try again.";
  }
};

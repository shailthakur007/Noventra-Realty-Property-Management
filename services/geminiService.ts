import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

// For models requiring key selection (gemini-3-pro-image-preview)
// Declare the expected AIStudio interface globally to ensure window.aistudio matches existing types
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  interface Window {
    // FIX: Removed the `readonly` modifier to resolve the error "All declarations of 'aistudio' must have identical modifiers".
    aistudio: AIStudio;
  }
}

export const analyzeRental = async (propertyData: { address: string; beds: number; baths: number; type: string }) => {
  // Always initialize GoogleGenAI with named parameter apiKey
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Analyze this property for rental market value in a professional tone:
    Address: ${propertyData.address}
    Bedrooms: ${propertyData.beds}
    Bathrooms: ${propertyData.baths}
    Property Type: ${propertyData.type}

    Provide a realistic estimated rent range, top 3 selling points for tenants, and a brief market outlook. 
    Format as JSON with keys: estimatedRent, sellingPoints (array), and marketOutlook.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          estimatedRent: { type: Type.STRING },
          sellingPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
          marketOutlook: { type: Type.STRING },
        },
        propertyOrdering: ["estimatedRent", "sellingPoints", "marketOutlook"]
      }
    }
  });

  // Extract text property directly from the response
  return JSON.parse(response.text || '{}');
};

export const generatePropertyImage = async (prompt: string, size: '1K' | '2K' | '4K' = '1K') => {
  // Check for key selection first for Pro models
  const hasKey = await window.aistudio.hasSelectedApiKey();
  if (!hasKey) {
    await window.aistudio.openSelectKey();
    // Proceed assuming success as per instructions to handle race conditions
  }

  // Create a new GoogleGenAI instance right before the call to use the latest API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: `${prompt}` }] // Removed hardcoded 'modern' to allow UI-driven styling
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: size
        }
      }
    });

    // Iterate through response parts to find the generated image data
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error: any) {
    // If request fails with specific error message, reset the key selection state and prompt the user to select a key again via openSelectKey()
    if (error?.message?.includes("Requested entity was not found")) {
      await window.aistudio.openSelectKey();
    }
    throw error;
  }
  return null;
};

export const editPropertyImage = async (base64Image: string, editPrompt: string) => {
  // Create a new GoogleGenAI instance right before the call
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image.split(',')[1],
            mimeType: 'image/png'
          }
        },
        { text: `Modify this property image according to this request: ${editPrompt}. Maintain a high-end residential real estate aesthetic.` }
      ]
    }
  });

  // Iterate through response parts to find the edited image data
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
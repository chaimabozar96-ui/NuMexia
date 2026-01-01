
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

interface ImageGenerationParams {
  prompt: string;
  negativePrompt?: string;
  aspectRatio?: string;
  model?: string;
  style?: string;
  seed?: number;
}

export const generateImage = async (params: ImageGenerationParams): Promise<string> => {
  const ai = getAIClient();
  const { 
    prompt, 
    negativePrompt, 
    aspectRatio = "1:1", 
    model = "gemini-2.5-flash-image",
    style,
    seed 
  } = params;

  // Construct an augmented prompt based on style and negative prompt
  let finalPrompt = prompt;
  if (style && style !== 'none') {
    finalPrompt = `[Style: ${style}] ${finalPrompt}`;
  }
  if (negativePrompt) {
    finalPrompt += ` | Avoid: ${negativePrompt}`;
  }
  if (seed !== undefined) {
    finalPrompt += ` | Seed: ${seed}`;
  }

  const config: any = {
    imageConfig: {
      aspectRatio: aspectRatio as any,
    }
  };

  // If using Pro model, we can specify higher quality/size if needed
  if (model === 'gemini-3-pro-image-preview') {
    config.imageConfig.imageSize = "1K"; // Default to 1K for standard, can be 2K/4K
  }

  const response = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [{ text: finalPrompt }],
    },
    config
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("Failed to extract image from response");
};

export const generateVideo = async (
  prompt: string, 
  imageBase64?: string,
  aspectRatio: "16:9" | "9:16" = "16:9"
): Promise<string> => {
  const ai = getAIClient();
  const model = 'veo-3.1-fast-generate-preview';
  let operation;
  
  if (imageBase64) {
    const base64Data = imageBase64.split(',')[1] || imageBase64;
    operation = await ai.models.generateVideos({
      model,
      prompt,
      image: {
        imageBytes: base64Data,
        mimeType: 'image/png',
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    });
  } else {
    operation = await ai.models.generateVideos({
      model,
      prompt,
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: aspectRatio
      }
    });
  }

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    operation = await ai.operations.getVideosOperation({ operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) throw new Error("Video generation failed");

  const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};

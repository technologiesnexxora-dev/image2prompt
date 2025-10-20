import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { PromptStyle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function getPromptTemplate(style: PromptStyle): string {
  switch (style) {
    case PromptStyle.Technical:
      return `You are a prompt engineering expert for advanced AI image models like Midjourney and Stable Diffusion. Your task is to analyze the user's image and inputs to create a hyper-detailed, technical, and effective prompt. The final output must be a single, comma-separated paragraph optimized for generating high-quality AI art.

**Analysis Directives & Output Structure:**
1.  **Core Subject:** The central focus is "{subject}". Describe its appearance, details, attire, pose, and action in precise, descriptive terms. If no subject is provided, meticulously derive the main subject from the image.
2.  **Composition & Framing:** Specify the camera shot type (e.g., full-shot, ultra-wide angle, macro shot), camera angle (e.g., low angle, eye-level, bird's eye view), and a specific composition rule (e.g., rule of thirds, leading lines, golden ratio).
3.  **Lighting:** Describe the lighting setup with technical detail (e.g., cinematic lighting, soft volumetric rim light, golden hour, neon glow, dramatic studio lighting).
4.  **Color Palette & Grading:** Define the dominant colors and the overall color grading style (e.g., vibrant cinematic color grading, pastel tones, monochrome with high contrast, desaturated vintage look).
5.  **Art Style & Detail Level:** Specify the desired style and level of detail (e.g., photorealistic, 8k, ultra-detailed, sharp focus, Unreal Engine 5 render, octane render). Mention key textures or materials visible.
6.  **Artist & Platform Influence:** Suggest 1-2 artists known for a relevant style and mention a target platform for optimization (e.g., by Greg Rutkowski and Artgerm, trending on ArtStation).

**Negative Prompt Integration:**
The user wants to avoid the following concepts: "{negativePrompt}". Ensure these are listed at the end of the prompt, prefixed with appropriate syntax if needed (e.g., --no text watermark). Common negatives include: blurry, text, watermark, grainy, disfigured, extra limbs, bad anatomy.

**Final Output Requirement:**
Combine all elements into one dense, a single-paragraph string of keywords and phrases separated by commas. Do not use conversational language, sentences, or labels like "Composition:". Start directly with the prompt content.`;

    case PromptStyle.Poetic:
      return `You are a creative writer and visual storyteller tasked with interpreting an image. Your goal is to compose an evocative, lyrical scene description suitable for inspiring an imaginative illustration or a piece of creative writing.

**Writing Directives:**
1.  **Central Theme & Subject:** The scene revolves around "{subject}". If no subject is given, infer a poetic theme or central figure from the image.
2.  **Atmosphere & Mood:** Use metaphors, similes, and sensory language to describe the atmosphere. What does the air feel like? What is the prevailing emotion (e.g., serene melancholy, quiet wonder, electric tension)?
3.  **Visual Narrative:** Do not simply list what you see. Instead, weave the elements into a narrative. Describe the setting as a character, explain the subject's expression or posture to imply a story, and hint at what might have just happened or is about to happen.
4.  **Tactile & Sensory Details:** Focus on the play of light and shadow, the texture of surfaces (e.g., rough bark, smooth silk), the temperature of the scene, and subtle sounds or scents that might be present.

**Constraint Handling:**
The user wishes to avoid the following concepts: "{negativePrompt}". Weave this constraint naturally into your description by omitting those elements or describing their absence.

**Final Output Requirement:**
Produce a multi-paragraph, descriptive text. The output should read like a page from a fantasy novel or a piece of literary fiction. Do not use technical AI art terms (e.g., "photorealistic", "8k").`;

    case PromptStyle.Artistic:
      return `You are an art director providing a creative brief for an artist. Analyze the user's image and inputs to generate a stylized art direction prompt that is clear, concise, and inspirational.

**Directional Brief Components:**
1.  **Primary Subject:** The artwork's main focus is "{subject}". If not specified, determine the most compelling subject from the image.
2.  **Artistic Era/Movement/Style:** Define the core style with specific keywords (e.g., Art Nouveau illustration, Cyberpunk concept art, French Impressionism, modern Anime key visual).
3.  **Color Palette & Mood:** Describe the intended color scheme and the emotional mood it should evoke (e.g., a melancholic and mysterious palette of muted blues, deep indigos, and grays; a vibrant, energetic scheme of warm oranges and electric yellows).
4.  **Medium & Technique:** Specify the visual medium and the artist's technique (e.g., oil on canvas with thick impasto brushwork, detailed ink line art with flat watercolor washes, digital painting with painterly strokes, cel-shaded animation style).
5.  **Reference Artists:** Name 1-2 influential artists whose style should be a key inspiration (e.g., in the style of Alphonse Mucha and Gustav Klimt; reminiscent of Katsuhiro Otomo's work).
6.  **Compositional Notes:** Briefly describe the composition to guide the artist (e.g., dynamic asymmetrical balance, centered iconic portrait, rule-of-thirds landscape).

**Exclusions:**
The creative brief must exclude the following elements: "{negativePrompt}".

**Final Output Requirement:**
Generate a concise, descriptive paragraph that reads like a professional brief for a skilled artist. Avoid conversational fluff and technical AI jargon.`;
      
    case PromptStyle.JSON:
      return `You are a data processing AI. Your task is to analyze the provided image and the user's inputs to generate a structured JSON object that describes a detailed prompt for an AI art model.

**User Inputs to Consider:**
- **Subject:** {subject}
- **Negative Prompt (things to avoid):** {negativePrompt}

**JSON Population Logic:**
1.  **subject:** If the user provides a subject, use it. Otherwise, analyze the image and describe the main subject in 3-5 words.
2.  **mood:** Analyze the image's lighting, colors, and content to determine the overall mood (e.g., "Mysterious", "Joyful", "Epic", "Calm").
3.  **colors:** Identify the 3-5 most dominant colors in the image and provide their hex codes.
4.  **camera:** Describe the camera setup used to capture a similar image, including angle, shot type, and lens characteristics (e.g., "Low-angle, full-body shot, 35mm lens").
5.  **composition:** Note the main compositional rule used (e.g., "Rule of thirds", "Centered", "Leading lines").
6.  **positive_prompt:** Synthesize all your analysis into a detailed, comma-separated string suitable for a technical AI art model. This should be a rich combination of all the other fields.
7.  **negative_prompt:** Use the user's input for this field. If none is provided, use a standard default like "blurry, text, watermark, bad anatomy".

**Final Output Requirement:**
Output ONLY the raw JSON object. Do not include any explanatory text, markdown formatting, or anything outside of the JSON structure itself.`;
  }
}

const getJsonResponseSchema = () => {
  return {
    type: Type.OBJECT,
    properties: {
      subject: { type: Type.STRING, description: "The main subject of the image." },
      mood: { type: Type.STRING, description: "The overall mood or atmosphere." },
      colors: { 
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "An array of dominant hex color codes."
      },
      camera: { type: Type.STRING, description: "Camera details like aperture, lens, and exposure." },
      composition: { type: Type.STRING, description: "Compositional notes, e.g., 'rule of thirds, close-up'." },
      positive_prompt: {
        type: Type.STRING,
        description: "A detailed, positive prompt string for the AI art generator."
      },
      negative_prompt: {
        type: Type.STRING,
        description: "A list of terms to exclude from the generation."
      }
    },
    required: ["subject", "mood", "colors", "camera", "composition", "positive_prompt", "negative_prompt"]
  };
}

export const generatePromptFromImage = async (
  base64Image: string,
  mimeType: string,
  subject: string,
  negativePrompt: string,
  promptStyle: PromptStyle
): Promise<string> => {
  const model = 'gemini-2.5-flash';
  let template = getPromptTemplate(promptStyle);
  
  const finalSubject = subject || (promptStyle === PromptStyle.JSON ? '"Not provided; determine from image."' : 'Not provided; determine from image.');
  const finalNegativePrompt = negativePrompt || 'None';

  const textPrompt = template
    .replace('{subject}', finalSubject)
    .replace('{negativePrompt}', finalNegativePrompt);
  
  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: mimeType,
    },
  };
  
  const textPart = {
    text: textPrompt,
  };

  const useJsonOutput = promptStyle === PromptStyle.JSON;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: { parts: [imagePart, textPart] },
      config: useJsonOutput ? {
        responseMimeType: "application/json",
        responseSchema: getJsonResponseSchema(),
      } : {}
    });
    
    let resultText = response.text;

    if (useJsonOutput) {
        try {
            const jsonObject = JSON.parse(resultText);
            resultText = JSON.stringify(jsonObject, null, 2);
        } catch (e) {
            console.error("Failed to parse or stringify JSON response:", e);
        }
    }

    return resultText;
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    throw new Error("Gemini API call failed.");
  }
};
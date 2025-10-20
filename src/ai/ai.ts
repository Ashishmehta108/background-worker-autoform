import { GoogleGenAI } from "@google/genai";
import { convertJsontoYaml, convertYamltoJson } from "../utils/utility";
import { Persona } from "../utils/types";

const genai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

/**
 * Sanitizes persona data to remove sensitive or irrelevant fields before sending to the LLM.
 */
function sanitizePersona(persona: Persona) {
  return {
    personaDescription: persona.personaDescription || "",
    skills: persona.skills || [],
    interests: persona.interests || [],
    hobbies: persona.hobbies || [],
    education: persona.education?.map((e) => ({
      degree: e.degree,
      fieldOfStudy: e.fieldOfStudy,
      institution: e.institution,
    })),
    workExperience: persona.workExperience?.map((w) => ({
      company: w.company,
      position: w.position,
      startDate: w.startDate,
      endDate: w.endDate,
      highlights: w.highlights || [],
    })),
    projects: persona.projects || [],
    personauserdetailsummary: "",
    personauserdetaildocs: "",
  };
}

/**
 * Sends sanitized persona + new text to Gemini for YAML conversion.
 */
async function convertToYamlPersona(text: string, personaYaml: string) {
  try {
    const res = await genai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "model",
          parts: [
            {
              text: `You are a YAML persona generator.
 - Always return clean YAML (no markdown formatting, no code blocks).
 - Use the provided old persona data as the base schema.
 - Do NOT modify or overwrite any existing data that is already filled.
 - Only add or fill fields that are currently empty, missing, or incomplete.
 - If information is not found in the new text, leave the existing value unchanged.
 - Preserve indentation, order, and list formatting.`,
            },
          ],
        },
        {
          role: "user",
          parts: [
            {
              text: `
 Given the old persona data and a new input text, update the persona only with missing or new information found in the text.

 The goal is to enrich the persona — not to overwrite valid existing data.

 Text to extract information from:
 ${text}

 Old persona data:
 ${personaYaml}

 Example:
 If the old persona already has:
 skills:
   - javascript
 Then do NOT replace it.
 But if the text mentions "Python" and it's missing, add it like:
 skills:
   - javascript
   - python

 Also, if the text gives meaningful summary or details, fill these fields:
 - personauserdetailsummary
 - personauserdetaildocs

 Return only the updated YAML persona, in plain YAML format without markdown.`,
            },
          ],
        },
      ],
    });

    if (!res?.text) {
      console.error("Full AI response:", res);
      throw new Error(
        "AI model returned no text. Check the full response above.",
      );
    }

    console.log(" AI YAML persona generated successfully.");
    return res.text;
  } catch (err) {
    console.error("❌ Error converting text to YAML persona:", err);
    throw err;
  }
}

/**
 * Main function to sanitize persona, send to AI, and get updated persona JSON.
 */
export default async function callAi(text: string, persona: Persona) {
  console.log("Processing text:", text);

  const sanitizedPersona = sanitizePersona(persona);
  const personaYml = convertJsontoYaml(sanitizedPersona);

  const yamlData = await convertToYamlPersona(text, personaYml);
  const updatedPersona = convertYamltoJson(yamlData);

  console.log("Updated Persona (JSON):", updatedPersona);
  return updatedPersona;
}

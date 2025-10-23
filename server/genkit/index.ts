// genkit/monsterStudio.ts
import "dotenv/config";
import { googleAI } from "@genkit-ai/google-genai";
import { genkit, z } from "genkit";

// ✅ Ensure API key is set
if (!process.env.GEMINI_API_KEY) {
  throw new Error("❌ Missing GEMINI_API_KEY in .env file");
}

// ✅ Initialize Genkit with Gemini
const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GEMINI_API_KEY,
    }),
  ],
  model: googleAI.model("gemini-2.5-flash", {
    temperature: 0.8,
  }),
});

// ✅ Input: What the user wants to design
const DesignInputSchema = z.object({
  concept: z
    .string()
    .describe(
      "Describe what you want to design (e.g. 'retro dragon art', 'minimalist sunset hoodie')"
    ),
  productType: z
    .enum(["tshirt", "hoodie", "sticker", "cup"])
    .describe("Type of product for the design"),
  style: z
    .string()
    .optional()
    .describe("Design style, e.g. vintage, minimalist, anime, graffiti"),
});

// ✅ Output: Design metadata + generated image
const DesignOutputSchema = z.object({
  title: z.string(),
  description: z.string(),
  productType: z.string(),
  style: z.string().optional(),
  imageUrl: z.string().describe("URL of the generated design image"),
  printReady: z.boolean().default(true),
});

// ✅ Flow: Monster Studio Design Generator
export const monsterDesignFlow = ai.defineFlow(
  {
    name: "Monster Studio Design Flow",
    inputSchema: DesignInputSchema,
    outputSchema: DesignOutputSchema,
  },
  async (input) => {
    // Prompt for Gemini
    const prompt = `
    Create a printable design idea for Monster Studio:
    - Concept: ${input.concept}
    - Product type: ${input.productType}
    - Style: ${input.style || "any"}
    
    Return a creative title, a short description, and generate an image URL that represents the design.
    `;

    // ✨ Generate structured output
    const { output } = await ai.generate({
      prompt,
      output: { schema: DesignOutputSchema },
    });

    if (!output) throw new Error("❌ Failed to generate design");
    return output;
  }
);

// ✅ Example local run
async function main() {
  const design = await monsterDesignFlow({
    concept: "neon cyberpunk skull with headphones",
    productType: "tshirt",
    style: "futuristic neon",
  });

  console.log("🎨 Your Monster Studio Design:");
  console.log(design);
}

main().catch(console.error);

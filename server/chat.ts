import { Router, Response } from 'express';
import { dbStore } from './db';
import { authenticateToken, AuthenticatedRequest } from './auth';
import { GoogleGenAI } from '@google/genai';

const router = Router();

// Lazy initialization pattern for safer boot
let aiClient: GoogleGenAI | null = null;
function getAiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn('GEMINI_API_KEY environment variable is not defined. AI Chatbot queries will fail.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// POST /api/chat
router.post('/', async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { message, history } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message content is mandatory.' });
      return;
    }

    const products = dbStore.getProducts();
    const productCatalogSummary = products.map(p => 
      `- ${p.name} ($${p.price.toFixed(2)}): ${p.description} (Stock: ${p.stock}, Category: ${p.category})`
    ).join('\n');

    const systemInstruction = `You are "Ankur Store Cortex", a premium, highly futuristic, ultra-intelligent, and cinematic AI assistant widget integrated inside the "Ankur Store" Luxury SaaS Dashboard website.
The user is currently browsing the dashboard database.
The Ankur Store theme is a combination of Apple physical product smoothness, Tesla luxury minimalism, glassmorphism, black, cybernetic purple, and neon cyan colors (#00d9ff and #7b2ff7).
Here is the active product inventory database of Ankur Store:
${productCatalogSummary}

Answer user questions with style—keeping answers extremely professional, modern, slightly cyber-themed, and concise. Avoid self-praising marketing jargon. Format recommendations as clean Markdown lists. Always reference actual Ankur Store products when asked about products or when recommending solutions! If asked to create a new product, or edit, suggest using the CRUD dashboard buttons in the next tab or help them frame details.`;

    const ai = getAiClient();
    
    // Check key
    if (!process.env.GEMINI_API_KEY) {
      res.json({ 
        text: "🚨 **System Offline:** The `GEMINI_API_KEY` is not currently set in the Secrets environment. Please configure it under **Settings > Secrets** in AI Studio to initialize the generative neural chatbot." 
      });
      return;
    }

    // Process using Chat mode or direct content generation
    // To support conversations simply, map history parameters to systemInstruction and contents
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });

    res.status(200).json({ 
      success: true, 
      text: response.text || "I was unable to synthesize a clean wave response. Please try again." 
    });

  } catch (err: any) {
    console.error('[Gemini Router Fail]:', err);
    res.status(500).json({ 
      error: 'Cognitive parsing failure on full-stack AI stream. Ensure GEMINI_API_KEY is configured.',
      details: err.message 
    });
  }
});

export default router;

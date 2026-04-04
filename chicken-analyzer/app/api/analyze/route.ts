import { NextRequest, NextResponse } from 'next/server';

type WizardAnswers = {
  ageRange?: string;
  breed?: string;
  crowing?: string;
  matingTarget?: string;
  flockDominance?: string;
  eggsLaid?: string;
  broodiness?: string;
};

function buildContextBlock(answers?: WizardAnswers): string {
  if (!answers) return '';

  const lines: string[] = [];

  if (answers.ageRange && answers.ageRange !== 'Unknown') {
    lines.push(`- Owner-reported age: ${answers.ageRange}`);
  }
  if (answers.breed && answers.breed.trim() && answers.breed !== 'Not provided') {
    lines.push(`- Owner-reported breed: ${answers.breed}`);
  }
  if (answers.crowing && answers.crowing !== 'Unknown') {
    lines.push(`- Does it crow? ${answers.crowing}`);
  }
  if (answers.matingTarget && answers.matingTarget !== 'Unknown') {
    lines.push(`- Mating behavior in flock: ${answers.matingTarget}`);
  }
  if (answers.eggsLaid && answers.eggsLaid !== 'Unknown') {
    lines.push(`- Has it laid eggs? ${answers.eggsLaid}`);
  }
  if (answers.broodiness && answers.broodiness !== 'Unknown') {
    lines.push(`- Has it gone broody (sat on eggs)? ${answers.broodiness}`);
  }

  if (lines.length === 0) return '';

  return `\n\nOWNER-PROVIDED CONTEXT (treat as high-confidence ground truth for sex/age determination):\n${lines.join('\n')}\n\nIMPORTANT: When the owner-provided context contains definitive indicators (e.g. "lays eggs" → Female, "crows" → Male, "roosters mount it" → Female), you MUST align your sex determination with these facts. Adjust your visual reasoning accordingly — do not contradict clear behavioral ground truth with visual guesses alone.\n`;
}

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, mimeType, wizardAnswers } = await request.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const contextBlock = buildContextBlock(wizardAnswers);

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY || ''}`,
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `You are an expert poultry analyst and veterinarian. Analyze this chicken image thoroughly and return ONLY a JSON object (no markdown, no extra text) with the following structure:

{
  "isChicken": true/false,
  "sex": {
    "value": "Male" | "Female" | "Unknown",
    "confidence": 0-100,
    "reasoning": "brief explanation"
  },
  "breed": {
    "value": "Breed name or Unknown",
    "confidence": 0-100,
    "alternativeBreeds": ["breed1", "breed2"],
    "reasoning": "brief explanation"
  },
  "age": {
    "value": "e.g. 6-8 months / 1-2 years / Chick (0-4 weeks) / Juvenile (1-3 months) / Adult (6+ months)",
    "stage": "Chick" | "Juvenile" | "Young Adult" | "Adult" | "Senior",
    "confidence": 0-100,
    "reasoning": "brief explanation"
  },
  "healthStatus": {
    "overall": "Excellent" | "Good" | "Fair" | "Poor" | "Critical",
    "score": 0-100,
    "indicators": {
      "plumage": { "status": "Healthy" | "Moderate" | "Poor", "note": "brief note" },
      "eyes": { "status": "Healthy" | "Moderate" | "Poor", "note": "brief note" },
      "comb": { "status": "Healthy" | "Moderate" | "Poor", "note": "brief note" },
      "bodyCondition": { "status": "Healthy" | "Moderate" | "Poor", "note": "brief note" }
    },
    "concerns": ["concern1", "concern2"],
    "recommendations": ["rec1", "rec2"]
  },
  "physicalTraits": {
    "estimatedWeight": "e.g. 2-3 kg",
    "combType": "e.g. Single / Rose / Pea / Walnut",
    "featherColor": "description",
    "distinctiveFeatures": ["feature1", "feature2"]
  },
  "summary": "2-3 sentence professional summary of the chicken"
}

Be precise, clinically accurate, and base all assessments strictly on what is visible in the image.${contextBlock}`,
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mimeType || 'image/jpeg'};base64,${imageBase64}`,
                },
              },
            ],
          },
        ],
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Groq API error:', error);
      return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '';

    // Parse the JSON response
    let analysis;
    try {
      // Strip any potential markdown fences
      const clean = content.replace(/```json\n?|\n?```/g, '').trim();
      analysis = JSON.parse(clean);
    } catch {
      console.error('Failed to parse JSON:', content);
      return NextResponse.json({ error: 'Failed to parse analysis' }, { status: 500 });
    }

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error('Route error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

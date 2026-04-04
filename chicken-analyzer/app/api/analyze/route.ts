import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, mimeType } = await request.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mimeType || 'image/jpeg',
                  data: imageBase64,
                },
              },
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

Be precise, clinically accurate, and base all assessments strictly on what is visible in the image.`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Anthropic API error:', error);
      return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
    }

    const data = await response.json();
    const content = data.content[0]?.text || '';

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

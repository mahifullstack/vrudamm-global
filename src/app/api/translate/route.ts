import { NextRequest, NextResponse } from 'next/server';

interface TranslateRequestBody {
  texts?: string[];
  target?: string;
  source?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TranslateRequestBody;
    const { texts, target, source = 'en' } = body;

    if (!Array.isArray(texts) || texts.length === 0 || !target) {
      return NextResponse.json(
        { error: 'Invalid request: texts (non-empty array) and target language are required.' },
        { status: 400 }
      );
    }

    if (target === source) {
      return NextResponse.json({ translations: texts });
    }

    const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          fallback: true,
          error: 'GOOGLE_TRANSLATE_API_KEY is not configured in environment variables.',
        },
        { status: 503 }
      );
    }

    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          q: texts,
          source,
          target,
          format: 'text',
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: 'Google Translate API request failed.', details: errText },
        { status: response.status }
      );
    }

    const data = (await response.json()) as {
      data?: { translations?: Array<{ translatedText: string }> };
    };

    const translations =
      data.data?.translations?.map((item) => item.translatedText) ?? texts;

    return NextResponse.json({ translations });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Failed to process translation request.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

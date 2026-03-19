import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { essay, topic } = await req.json();

    if (!essay || typeof essay !== "string") {
      return NextResponse.json({ error: "Essay text is required." }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: `You are a friendly English writing tutor for elementary school students (ages 9-12).

Review the following essay and provide feedback in JSON format. The student's topic is: "${topic ?? ""}".

Essay:
"""
${essay}
"""

Return ONLY valid JSON with this exact structure (no markdown, no code blocks):
{
  "grammarFixes": [
    {
      "original": "the original incorrect text",
      "corrected": "the corrected text",
      "explanation": "short explanation in English",
      "explanationKo": "short explanation in Korean"
    }
  ],
  "betterExpressions": [
    {
      "original": "the original phrase",
      "suggestion": "a better way to say it",
      "reason": "why this is better in English",
      "reasonKo": "why this is better in Korean"
    }
  ],
  "overallFeedback": "1-2 sentences of encouraging feedback in English",
  "overallFeedbackKo": "1-2 sentences of encouraging feedback in Korean",
  "score": 85
}

Rules:
- Find ALL grammar mistakes (spelling, punctuation, capitalization, subject-verb agreement, tense errors, article usage, etc.)
- Suggest 2-4 better expressions that would make the writing more vivid or natural
- The score should be 0-100 based on grammar, vocabulary, and organization
- Keep explanations simple and encouraging — this is for young learners
- If the essay is already good, still suggest at least 1 better expression
- Always respond with valid JSON only`,
        },
      ],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";

    const parsed = JSON.parse(text);

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("Review API error:", err);
    return NextResponse.json(
      { error: "Failed to review essay. Please try again." },
      { status: 500 }
    );
  }
}
